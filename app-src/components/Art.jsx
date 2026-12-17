/* Small SVG illustrations: project thumbnails and workflow steps. Diagrams, not real data. */
const grid = (w, h, s, o = '0d') => {
  const a = [];
  for (let x = 0; x <= w; x += s) a.push(<path key={'x' + x} d={`M${x} 0V${h}`} stroke={`#ffffff${o}`} />);
  for (let y = 0; y <= h; y += s) a.push(<path key={'y' + y} d={`M0 ${y}H${w}`} stroke={`#ffffff${o}`} />);
  return a;
};
const T = {
  transit: () => <>
    {grid(600, 380, 40)}
    <path d="M-10 250 C100 220 160 300 280 270 S470 170 610 200" stroke="#2a78c0" strokeOpacity=".5" strokeWidth="18" fill="none" strokeLinecap="round" />
    {[['#6cb8ff', 'M40 60 L160 120 L300 150 L430 240 L560 300'], ['#ff8a73', 'M60 330 L180 260 L300 150 L420 90 L560 60'], ['#ffd166', 'M20 190 L150 200 L300 150 L470 160 L590 130']].map(([c, d]) =>
      <path key={c} d={d} stroke={c} strokeWidth="5" fill="none" strokeLinejoin="round" strokeLinecap="round" />)}
    {[[40, 60], [160, 120], [430, 240], [560, 300], [60, 330], [180, 260], [420, 90], [560, 60], [20, 190], [150, 200], [470, 160], [590, 130]].map(([x, y]) =>
      <circle key={x + '-' + y} cx={x} cy={y} r="7" fill="#0b141b" stroke="#fff" strokeWidth="3" />)}
    <circle cx="300" cy="150" r="13" fill="#fff" /><circle cx="300" cy="150" r="6" fill="#0b141b" />
  </>,
  permits: () => <>
    {grid(400, 180, 36, '12')}
    <path d="M-10 130 C80 110 150 160 240 140 S360 90 410 100" stroke="#2a78c0" strokeOpacity=".55" strokeWidth="12" fill="none" />
    {[[70, 50, 24, '42'], [170, 95, 17, '18'], [285, 55, 20, '27'], [330, 135, 13, '9'], [120, 150, 11, '6'], [225, 35, 9, '4']].map(([x, y, r, t]) =>
      <g key={t}><circle cx={x} cy={y} r={r + 6} fill="#ff8a73" opacity=".25" /><circle cx={x} cy={y} r={r} fill="#ff8a73" />
        <text x={x} y={y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0b141b">{t}</text></g>)}
  </>,
  simplify: () => {
    const a = [[10, 150], [35, 118], [52, 132], [74, 92], [96, 108], [118, 66], [138, 88], [164, 48], [190, 100], [210, 76], [236, 126], [262, 88], [284, 104], [310, 58], [336, 80], [360, 40], [390, 64]], b = [a[0], a[3], a[7], a[10], a[15], a[16]];
    return <>
      {grid(400, 180, 40)}
      <polyline points={a.join(' ')} fill="none" stroke="#6cb8ff" strokeWidth="2.5" />
      {a.map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#6cb8ff" />)}
      <polyline points={b.join(' ')} fill="none" stroke="#ff8a73" strokeWidth="4" strokeLinejoin="round" />
      {b.map(([x, y]) => <circle key={'b' + x} cx={x} cy={y} r="5" fill="#ff8a73" />)}
      <text x="14" y="24" fontSize="13" fontWeight="600" fill="#a3b4c0">17 vertices → 6 after Turf.js simplify</text>
    </>;
  },
  books: () => <>
    {['#6cb8ff', '#ff8a73', '#ffd166', '#2f5b7c', '#a3b4c0', '#6cb8ff', '#ff8a73'].map((k, i) => {
      const h = 90 + (i * 37 % 40), w = 30 + (i * 13 % 14);
      return <rect key={i} x={60 + i * 42} y={150 - h} width={w} height={h} rx="3" fill={k} />;
    })}
    <path d="M40 150H360" stroke="#fff" strokeOpacity=".4" strokeWidth="3" />
  </>,
};
export function Thumb({ k, wide }) {
  const vb = k === 'transit' ? '0 0 600 380' : '0 0 400 180';
  return <svg viewBox={vb} preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="w-full h-full block">{T[k]()}</svg>;
}

const F = [
  <><rect x="18" y="18" width="70" height="56" rx="4" fill="#2f5b7c" /><path d="M18 60 40 40l14 12 12-10 22 18v14H18z" fill="#6cb8ff" opacity=".7" /><rect x="58" y="38" width="74" height="56" rx="4" fill="#15232e" stroke="#6cb8ff" /><path d="M66 50h58M66 62h58M66 74h40M66 86h50" stroke="#a3b4c0" strokeWidth="3" /></>,
  <><rect x="30" y="16" width="90" height="78" rx="4" fill="#15232e" stroke="#2f5b7c" strokeWidth="2" /><path d="M40 80 62 44l18 22 14-14 18 28z" fill="#2f5b7c" />{[[30, 16], [120, 16], [30, 94], [120, 94]].map(([x, y]) => <path key={x + '' + y} d={`M${x - 9} ${y}h18M${x} ${y - 9}v18`} stroke="#ff8a73" strokeWidth="2.5" />)}</>,
  <><ellipse cx="75" cy="26" rx="44" ry="12" fill="#2f5b7c" /><path d="M31 26v58c0 7 20 12 44 12s44-5 44-12V26" fill="#15232e" stroke="#2f5b7c" strokeWidth="2" /><path d="M31 46c0 7 20 12 44 12s44-5 44-12M31 66c0 7 20 12 44 12s44-5 44-12" fill="none" stroke="#2f5b7c" strokeWidth="2" /><circle cx="62" cy="80" r="16" fill="none" stroke="#ff8a73" strokeWidth="2" strokeDasharray="4 3" /><circle cx="62" cy="80" r="4" fill="#ff8a73" /></>,
  <><rect x="20" y="30" width="110" height="50" rx="8" fill="#15232e" stroke="#2f5b7c" strokeWidth="2" /><text x="75" y="52" textAnchor="middle" fontSize="14" fontWeight="700" fill="#6cb8ff">GET /features</text><text x="75" y="70" textAnchor="middle" fontSize="12" fill="#a3b4c0">application/geo+json</text><path d="M75 80v18M60 92l15 10 15-10" stroke="#6cb8ff" strokeWidth="2.5" fill="none" /></>,
  <><rect x="18" y="12" width="114" height="86" rx="8" fill="#16324a" /><path d="M18 70c26-14 44 10 70-4s30-18 44-12" stroke="#2a78c0" strokeWidth="7" fill="none" /><path d="M30 30l30 20 30-8 30 22" stroke="#ffd166" strokeWidth="3" fill="none" /><path d="M90 48c0-8 6-14 13-14s13 6 13 14c0 10-13 22-13 22S90 58 90 48z" fill="#ff8a73" /><circle cx="103" cy="47" r="4" fill="#16324a" /><rect x="24" y="80" width="30" height="5" fill="#fff" /><rect x="24" y="80" width="15" height="5" fill="#0b141b" /></>,
];
export function FlowArt({ i }) {
  return <svg viewBox="0 0 150 110" aria-hidden="true" className="w-full max-w-[150px] h-[110px] block mx-auto mb-3.5">{F[i]}</svg>;
}
