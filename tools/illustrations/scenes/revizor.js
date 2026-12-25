// Revizor: an independent reviewer for Czech legal documents.
// One object: a round seal, the way the mark of the app is drawn, with a glowing paragraph sign pressed into it.
import { ACCENTS } from '../engine.js';

const R = 1.02;

// The paragraph sign: two S strokes that overlap in the middle.
const SIGN = [
  [[0.25, 0.4, 0], [0.13, 0.53, 0], [-0.07, 0.54, 0], [-0.21, 0.42, 0], [-0.19, 0.25, 0], [0, 0.13, 0], [0.2, 0.02, 0], [0.27, -0.12, 0], [0.18, -0.25, 0]],
  [[-0.25, -0.4, 0], [-0.13, -0.53, 0], [0.07, -0.54, 0], [0.21, -0.42, 0], [0.19, -0.25, 0], [0, -0.13, 0], [-0.2, -0.02, 0], [-0.27, 0.12, 0], [-0.18, 0.25, 0]],
];

export default {
  slug: 'revizor',
  title: 'Revizor',
  tagline: 'Independent AI reviewer for Czech legal documents',
  accent: ACCENTS.coral,
  bloom: 0.16,
  build({ THREE, mat, geo, mesh, group }) {
    // the wax: a thick disc with an uneven, scalloped edge
    const s = new THREE.Shape();
    const N = 180;
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2;
      const r = R + 0.045 * Math.cos(a * 16) + 0.02 * Math.sin(a * 3 + 1);
      s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    const wax = mesh(geo.extrude(s, 0.3, { bevel: 0.06 }), mat.charcoal({ color: '#30303a' }));
    const plate = mesh(geo.cylinder(0.84, 0.84, 0.1), mat.charcoal({ color: '#17171d' }), { p: [0, 0, 0.17], r: [90, 0, 0] });
    const rim = mesh(geo.torus(0.84, 0.045), mat.offwhite({ color: '#b0b0b8' }), { p: [0, 0, 0.23] });
    const sign = SIGN.map((pts) => mesh(geo.tube(pts, 0.058), mat.glow(ACCENTS.coral, { intensity: 1.5 }), { p: [0, 0, 0.29] }));
    return group([wax, plate, rim, ...sign], { r: [0, 21, 0] });
  },
};
