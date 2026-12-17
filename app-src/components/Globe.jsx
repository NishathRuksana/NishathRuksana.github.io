'use client';
import { useEffect, useRef } from 'react';
import { geoOrthographic, geoPath, geoGraticule10, geoDistance, geoInterpolate } from 'd3-geo';
import { feature } from 'topojson-client';
import landTopo from 'world-atlas/land-110m.json';

const places = [['Visakhapatnam', [83.22, 17.69]], ['Jodhpur', [73.02, 26.24]], ['Kolkata', [88.36, 22.57]], ['Hyderabad', [78.49, 17.39]], ['Calgary', [-114.07, 51.04]]];
const labels = [['India: BTech, ISRO, TCS', [80.5, 21.5], [14, 4]], ['Calgary: MEng, today', [-114.07, 51.04], [16, -10]]];

export default function Globe() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d');
    const land = feature(landTopo, landTopo.objects.land);
    const m = geoInterpolate(places[3][1], places[4][1])(0.5);
    let rot = [-m[0], -m[1] + 12], base = rot[0], ph = 0, drag = null, last = 0, idle = 0, raf;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function paint() {
      const w = cv.clientWidth, h = cv.clientHeight, R = Math.min(w, h) / 2 - 22;
      const pr = geoOrthographic().scale(R).translate([w / 2, h / 2 - 6]).rotate(rot).clipAngle(90);
      const pa = geoPath(pr, ctx);
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(w / 2 - R * .35, h / 2 - R * .4, R * .1, w / 2, h / 2, R);
      g.addColorStop(0, '#1d3a52'); g.addColorStop(1, '#0f2233');
      ctx.beginPath(); pa({ type: 'Sphere' }); ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); pa(geoGraticule10()); ctx.strokeStyle = '#ffffff14'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); pa(land); ctx.fillStyle = '#2f5b7c'; ctx.fill(); ctx.strokeStyle = '#5f8fb3'; ctx.lineWidth = .6; ctx.stroke();
      ctx.beginPath(); pa({ type: 'Sphere' }); ctx.strokeStyle = '#6cb8ff55'; ctx.lineWidth = 1.5; ctx.stroke();
      for (let i = 0; i < places.length - 1; i++) {
        const end = i === places.length - 2;
        ctx.beginPath(); pa({ type: 'LineString', coordinates: [places[i][1], places[i + 1][1]] });
        ctx.strokeStyle = end ? '#ff8a73' : '#ffd166'; ctx.lineWidth = end ? 2.6 : 2; ctx.setLineDash(end ? [] : [5, 5]); ctx.stroke(); ctx.setLineDash([]);
      }
      const c = [-rot[0], -rot[1]];
      ctx.font = '600 13px Inter, sans-serif';
      for (const [n, ll] of places) {
        if (geoDistance(ll, c) > 1.5) continue;
        const [x, y] = pr(ll), hot = n === 'Calgary';
        ctx.beginPath(); ctx.arc(x, y, hot ? 6 : 4, 0, 7); ctx.fillStyle = hot ? '#ff8a73' : '#fff'; ctx.fill();
        if (hot) { ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.strokeStyle = '#ff8a7377'; ctx.lineWidth = 2; ctx.stroke(); }
      }
      for (const [t, ll, o] of labels) {
        if (geoDistance(ll, c) > 1.4) continue;
        const [x, y] = pr(ll), tw = ctx.measureText(t).width, ly = y + o[1];
        let lx = x + o[0]; if (lx + tw + 10 > w) lx = x - o[0] - tw; if (lx < 8) lx = 8;
        ctx.fillStyle = '#0b141be6'; ctx.beginPath(); ctx.roundRect(lx - 8, ly - 15, tw + 16, 23, 7); ctx.fill();
        ctx.fillStyle = '#eef3f6'; ctx.fillText(t, lx, ly);
      }
    }
    function size() { const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); ctx.setTransform(d, 0, 0, d, 0, 0); paint(); }
    function tick(t) { const dt = Math.min(50, t - (last || t)); last = t; if (!drag && !still && t > idle) { ph += dt / 9000; rot[0] = base + 22 * Math.sin(ph); paint(); } raf = requestAnimationFrame(tick); }
    const down = e => { drag = [e.clientX, e.clientY, rot[0], rot[1]]; cv.setPointerCapture(e.pointerId); };
    const move = e => { if (!drag) return; rot[0] = drag[2] + (e.clientX - drag[0]) * .35; rot[1] = Math.max(-70, Math.min(70, drag[3] - (e.clientY - drag[1]) * .35)); paint(); };
    const up = () => { drag = null; idle = performance.now() + 2500; base = rot[0]; ph = 0; };
    const key = e => { const k = { ArrowLeft: [8, 0], ArrowRight: [-8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key]; if (!k) return; e.preventDefault(); rot[0] += k[0]; rot[1] = Math.max(-70, Math.min(70, rot[1] + k[1])); idle = performance.now() + 4000; base = rot[0]; ph = 0; paint(); };
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up); cv.addEventListener('keydown', key);
    const ro = new ResizeObserver(size); ro.observe(cv);
    raf = requestAnimationFrame(tick);
    document.fonts?.ready.then(paint);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); cv.removeEventListener('pointerdown', down); cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerup', up); cv.removeEventListener('keydown', key); };
  }, []);
  return (
    <figure className="globe">
      <canvas ref={ref} tabIndex={0} role="img" aria-label="Globe showing her path from Visakhapatnam, Jodhpur, Kolkata and Hyderabad to Calgary. Drag or use arrow keys to rotate." />
      <figcaption>From Andhra Pradesh to Alberta. Drag to rotate.</figcaption>
    </figure>
  );
}
