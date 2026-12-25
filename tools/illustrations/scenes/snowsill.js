// Snowsill: snow that falls over the desktop and settles on the windows.
// One object: a Mac window with a cap of snow on its sill, and warm light behind its panes like in a cabin.
import { ACCENTS } from '../engine.js';

const W = 2.2, H = 1.8, D = 0.26;

function rounded(THREE, w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

export default {
  slug: 'snowsill',
  title: 'Snowsill',
  tagline: 'Snow that settles on your windows',
  accent: ACCENTS.orange,
  bloom: 0.16,
  build({ THREE, mat, geo, mesh, group }) {
    const body = mesh(geo.extrude(rounded(THREE, W, H, 0.17), D, { bevel: 0.04 }), mat.charcoal({ color: '#30303a' }));
    const bar = mesh(geo.extrude(rounded(THREE, W - 0.1, 0.34, 0.1), 0.05, { bevel: 0.01 }), mat.charcoal({ color: '#4a4a56' }), { p: [0, H / 2 - 0.23, D / 2 + 0.03] });
    const pw = (W - 0.42) / 2, ph = (H - 0.78) / 2;
    const panes = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, y]) => mesh(geo.extrude(rounded(THREE, pw, ph, 0.05), 0.04, { bevel: 0.01 }), mat.glow('#ff8a1e', { intensity: 0.38 }), { p: [x * (pw / 2 + 0.055), y * (ph / 2 + 0.055) - 0.2, D / 2 + 0.04] }));
    const dots = [0, 1, 2].map((i) => mesh(geo.sphere(0.06), mat.offwhite(), { p: [-W / 2 + 0.24 + i * 0.19, H / 2 - 0.25, D / 2 + 0.08] }));

    // the snow: a soft drift that hangs a little over the front edge
    const cap = new THREE.Shape();
    const top = [[-1.12, 0.0], [-1.08, 0.13], [-0.8, 0.22], [-0.45, 0.2], [-0.1, 0.29], [0.3, 0.36], [0.68, 0.25], [0.95, 0.19], [1.09, 0.1], [1.12, 0.0]];
    const under = [[1.06, -0.09], [0.9, -0.03], [0.5, -0.03], [0.1, -0.02], [-0.4, -0.03], [-0.85, -0.02], [-1.06, -0.08]];
    cap.moveTo(...top[0]);
    cap.splineThru([...top.slice(1), ...under, top[0]].map(([x, y]) => new THREE.Vector2(x, y)));
    const snow = mesh(geo.extrude(cap, D + 0.12, { bevel: 0.07 }), mat.offwhite({ rough: 0.8, clearcoat: 0 }), { p: [0, H / 2 + 0.03, 0] });
    return group([body, bar, ...panes, ...dots, snow], { r: [0, 21, 0], p: [0, -0.1, 0] });
  },
};
