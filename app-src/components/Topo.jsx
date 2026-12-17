'use client';
import { useEffect, useRef } from 'react';
/* Decorative contour lines (made-up terrain) behind dark sections. */
export default function Topo() {
  const ref = useRef(null);
  useEffect(() => {
    const svg = ref.current;
    const draw = () => {
      const W = svg.clientWidth || 1200, H = svg.clientHeight || 700;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const hills = [[.12, .2, .5], [.55, .9, .4], [.95, .35, .45], [.35, .5, .25]];
      let out = '';
      for (const [hx, hy, sz] of hills) {
        const cx = hx * W, cy = hy * H, M = Math.max(W, H) * sz;
        for (let i = 1; i <= 16; i++) {
          const r = i * M / 16; let d = '';
          for (let a = 0; a <= 72; a++) {
            const t = a / 72 * 6.2832, k = r * (1 + .12 * Math.sin(3 * t + i * .35 + hx * 9) + .06 * Math.cos(5 * t - hy * 7));
            d += (a ? 'L' : 'M') + (cx + k * Math.cos(t)).toFixed(0) + ' ' + (cy + k * .75 * Math.sin(t)).toFixed(0);
          }
          out += `<path class="${i % 4 ? '' : 'k'}" d="${d}Z"/>`;
        }
      }
      svg.innerHTML = out;
    };
    const ro = new ResizeObserver(draw); ro.observe(svg);
    return () => ro.disconnect();
  }, []);
  return <svg ref={ref} className="topo-bg" aria-hidden="true" />;
}
