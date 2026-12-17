'use client';
import { useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';

/* Live Leaflet maps. Permits and transit routes load from the City of Calgary open data portal (Socrata). */
const CALGARY = [51.0447, -114.0719];
const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_{l}/MapServer/tile/{z}/{y}/{x}';
const ATTR = 'Tiles &copy; <a href="https://www.esri.com">Esri</a>, HERE, Garmin, &copy; OpenStreetMap contributors';
const PERMITS = 'https://data.calgary.ca/resource/c2es-76ed.json';
const ROUTES = 'https://data.calgary.ca/resource/hpnd-riq4.geojson?$limit=1000';
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const CLASS_COLORS = { New: '#6cb8ff', Improvement: '#ff8a73', Demolition: '#ffd166' };
const LIMIT = 5000;

async function base(el, zoom = 11) {
  const L = (await import('leaflet')).default;
  const map = L.map(el, { scrollWheelZoom: false, attributionControl: true }).setView(CALGARY, zoom);
  L.tileLayer(ESRI.replace('{l}', 'Base'), { attribution: ATTR, maxZoom: 16 }).addTo(map);
  L.tileLayer(ESRI.replace('{l}', 'Reference'), { maxZoom: 16, pane: 'shadowPane' }).addTo(map);
  return { L, map };
}

async function permits(el, setInfo, days) {
  const { L, map } = await base(el);
  window.L = L; await import('leaflet.markercluster');
  const since = new Date(); since.setDate(since.getDate() - days);
  const q = new URLSearchParams({
    $select: 'issueddate,workclassgroup,contractorname,communityname,originaladdress,latitude,longitude',
    $where: `issueddate >= '${ymd(since)}T00:00:00' AND latitude IS NOT NULL`,
    $order: 'issueddate DESC', $limit: String(LIMIT),
  });
  const rows = await fetch(`${PERMITS}?${q}`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const group = L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 50,
    iconCreateFunction: c => { const n = c.getChildCount(), s = n < 20 ? 34 : n < 100 ? 42 : 52;
      return L.divIcon({ html: `<span>${n}</span>`, className: 'pcluster', iconSize: [s, s] }); } });
  const counts = {};
  for (const p of rows) {
    const lat = +p.latitude, lng = +p.longitude; if (!lat || !lng) continue;
    const cls = p.workclassgroup || 'Other'; counts[cls] = (counts[cls] || 0) + 1;
    L.circleMarker([lat, lng], { radius: 6, weight: 1.5, color: '#0b141b', fillColor: CLASS_COLORS[cls] || '#a3b4c0', fillOpacity: .95 })
      .bindPopup(`<b>${esc(p.originaladdress)}</b><br>${esc(p.communityname)}<br>${esc(cls)}<br>Issued ${esc((p.issueddate || '').slice(0, 10))}${p.contractorname ? `<br>${esc(p.contractorname)}` : ''}`)
      .addTo(group);
  }
  map.addLayer(group);
  setInfo({ n: rows.length, capped: rows.length >= LIMIT, counts, since: ymd(since) });
  return map;
}

async function transit(el, setInfo) {
  const { L, map } = await base(el);
  const gj = await fetch(ROUTES).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const pal = ['#6cb8ff', '#ff8a73', '#ffd166', '#7fd1b9', '#b39dff', '#f4a6c8'];
  const name = p => p.route_short_name || p.route || p.route_no || p.route_id || '';
  const long = p => p.route_long_name || p.route_name || p.description || '';
  const layer = L.geoJSON(gj, {
    style: f => { const n = parseInt(name(f.properties), 10) || 0; return { color: pal[n % pal.length], weight: /^(201|202)$/.test(name(f.properties)) ? 5 : 2.2, opacity: .85 }; },
    onEachFeature: (f, l) => l.bindTooltip(`Route ${esc(name(f.properties))}${long(f.properties) ? ': ' + esc(long(f.properties)) : ''}`, { sticky: true }),
  }).addTo(map);
  try { map.fitBounds(layer.getBounds(), { padding: [10, 10] }); } catch { }
  setInfo({ n: gj.features?.length || 0 });
  return map;
}

async function simplifyDemo(el, state) {
  const { L, map } = await base(el, 13);
  const simplify = (await import('@turf/simplify')).default;
  const { lineString } = await import('@turf/helpers');
  const orig = L.polyline([], { color: '#6cb8ff', weight: 3 }).addTo(map);
  const simp = L.polyline([], { color: '#ff8a73', weight: 5 }).addTo(map);
  const dots = L.layerGroup().addTo(map);
  const seed = [[51.0478, -114.0890], [51.0502, -114.0846], [51.0489, -114.0801], [51.0521, -114.0772], [51.0506, -114.0731], [51.0533, -114.0698], [51.0517, -114.0655], [51.0546, -114.0627], [51.0528, -114.0583], [51.0552, -114.0551], [51.0538, -114.0509], [51.0561, -114.0474]];
  let pts = [...seed];
  const run = () => {
    orig.setLatLngs(pts); dots.clearLayers();
    pts.forEach(p => L.circleMarker(p, { radius: 3, color: '#6cb8ff', fillOpacity: 1 }).addTo(dots));
    if (pts.length < 3) { simp.setLatLngs(pts); state.set({ a: pts.length, b: pts.length }); return; }
    const s = simplify(lineString(pts.map(([a, b]) => [b, a])), { tolerance: state.tol(), highQuality: true });
    const out = s.geometry.coordinates.map(([x, y]) => [y, x]);
    simp.setLatLngs(out); state.set({ a: pts.length, b: out.length });
  };
  map.on('click', e => { pts.push([e.latlng.lat, e.latlng.lng]); run(); });
  state.reset.current = () => { pts = []; run(); };
  state.sample.current = () => { pts = [...seed]; run(); };
  state.rerun.current = run;
  run();
  return map;
}

export default function LiveMap({ kind, days = 60, height = 460 }) {
  const el = useRef(null);
  const [info, setInfo] = useState(null);
  const [err, setErr] = useState('');
  const [tol, setTol] = useState(0.0015);
  const tolRef = useRef(tol); tolRef.current = tol;
  const reset = useRef(), sample = useRef(), rerun = useRef();
  useEffect(() => {
    let map, dead = false;
    const go = kind === 'permits' ? permits(el.current, setInfo, days)
      : kind === 'transit' ? transit(el.current, setInfo)
        : simplifyDemo(el.current, { set: setInfo, tol: () => tolRef.current, reset, sample, rerun });
    go.then(m => { map = m; if (dead) m.remove(); })
      .catch(e => setErr(kind === 'simplify' ? 'The demo could not start.' : 'The City of Calgary data could not be loaded right now. Try reloading the page.'));
    return () => { dead = true; map?.remove(); };
  }, [kind, days]);
  useEffect(() => { rerun.current?.(); }, [tol]);

  return (
    <div className="livemap">
      <div ref={el} className="map" style={{ height }} role="region" aria-label={`Interactive map: ${kind}`} />
      {!info && !err && <div className="map-status">Loading live data…</div>}
      {err && <div className="map-status err">{err}</div>}
      <div className="map-legend">
        {kind === 'permits' && info && <>
          {info.capped ? 'Latest ' : ''}<strong>{info.n.toLocaleString()}</strong> permits issued since {info.since}
          <span className="keys">{Object.entries(info.counts).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) =>
            <span key={k}><i style={{ background: CLASS_COLORS[k] || '#a3b4c0' }} />{k} {v}</span>)}</span>
        </>}
        {kind === 'transit' && info && <><strong>{info.n}</strong> Calgary Transit route shapes. Hover a line for its route.</>}
        {kind === 'simplify' && info && <div className="sim">
          <span><strong>{info.a}</strong> points → <strong className="text-hot">{info.b}</strong> after simplify</span>
          <label htmlFor="tol">Tolerance</label>
          <input id="tol" type="range" min="0.00005" max="0.004" step="0.00005" value={tol} onChange={e => setTol(+e.target.value)} />
          <button type="button" onClick={() => reset.current?.()}>Clear</button>
          <button type="button" onClick={() => sample.current?.()}>Sample line</button>
        </div>}
      </div>
    </div>
  );
}
