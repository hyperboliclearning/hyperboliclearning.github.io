// Reflect a regular {7,3} heptagon across the geodesics of the unit disk.
(() => {
  const disk = document.getElementById('poincare-tiling');
  if (!disk) return;
  const half = Math.PI / 7;
  const third = Math.PI / 3;
  const radius = Math.sqrt(Math.cos(half + third) / Math.cos(half - third));
  const central = Array.from({length: 7}, (_, i) => {
    const angle = 2 * i * half - Math.PI / 2;
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  });

  // Circles orthogonal to the boundary satisfy |center|² - radius² = 1.
  function side([x, y], [u, v]) {
    const d = 2 * (x * v - y * u);
    const a = 1 + x*x + y*y;
    const b = 1 + u*u + v*v;
    // A diameter is its own straight geodesic, including the radial edges.
    if (Math.abs(d) < 1e-8) {
      return {
        arc: 'L' + 100*u + ' ' + 100*v,
        reflect([px, py]) {
          const scale = 2*(x*px + y*py)/(x*x + y*y);
          return [scale*x - px, scale*y - py];
        }
      };
    }
    const cx = (a*v - b*y) / d;
    const cy = (b*x - a*u) / d;
    const r2 = cx*cx + cy*cy - 1;
    return {
      arc: 'A' + 100*Math.sqrt(r2) + ' ' + 100*Math.sqrt(r2) + ' 0 0 ' +
        (d < 0 ? '1 ' : '0 ') + 100*u + ' ' + 100*v,
      reflect([px, py]) {
        const k = r2 / ((px - cx)**2 + (py - cy)**2);
        return [cx + (px - cx)*k, cy + (py - cy)*k];
      }
    };
  }

  const seen = new Set();
  const tiles = [{tile: central, depth: 0}];
  const palette = ['#fff1c3', '#ffe09d', '#ffd582', '#ffeabb', '#ffca78', '#fff0be', '#fbbb6c'];
  for (const {tile, depth} of tiles) {
    const [x,y] = tile.reduce(([a,b],[u,v]) => [a+u/7,b+v/7], [0,0]);
    const distance = Math.hypot(x,y);
    if (!Number.isFinite(distance) || distance > .982) continue;
    const key = Math.round(1e4*x) + ',' + Math.round(1e4*y);
    if (seen.has(key) || (distance < .01 && seen.size)) continue;
    seen.add(key);
    const sides = tile.map((p, i) => side(p, tile[(i+1)%7]));
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M' + 100*tile[0][0] + ' ' + 100*tile[0][1] +
      sides.map(s => s.arc).join('') + 'Z');
    const tint = Math.floor(Math.abs(Math.sin(14*x + y*17)) * palette.length);
    let fill = palette[tint % palette.length];
    if (distance < .1) fill = '#fff5cc';
    else if (distance < .6) fill = ['#ffd586','#ffe9a9','#ffd289','#ffc677','#ffe3a2','#ffbe70','#ffdc91'][seen.size-2];
    path.setAttribute('fill', fill);
    path.setAttribute('stroke-width', Math.max(.23, 1.15 * (1-distance*distance)));
    disk.appendChild(path);
    if (depth < 6) {
      for (const edge of sides) tiles.push({tile: tile.map(edge.reflect), depth: depth + 1});
    }
  }
})();
