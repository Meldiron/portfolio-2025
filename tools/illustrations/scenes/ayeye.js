// Ayeye: checks a text against guardrails written in plain words.
// One object: an eye, whose iris is the result ring of the app and whose pupil carries the glowing tick of a passed check.
import { ACCENTS } from '../engine.js';

const W = 2.7, H = 1.66; // the outer lids
const IRIS = 0.56;

// An almond: two arcs that meet in points at the corners of the eye.
function almond(THREE, w, h) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0);
  s.bezierCurveTo(-w * 0.25, h * 0.66, w * 0.25, h * 0.66, w / 2, 0);
  s.bezierCurveTo(w * 0.25, -h * 0.66, -w * 0.25, -h * 0.66, -w / 2, 0);
  return s;
}

export default {
  slug: 'ayeye',
  title: 'Ayeye',
  tagline: 'Checks any text against rules in plain words',
  accent: ACCENTS.emerald,
  bloom: 0.16, // at the usual bloom the halo of the ring fills the dark iris
  build({ THREE, mat, geo, mesh, group }) {
    // the lids: a thick charcoal frame around the white of the eye
    const frame = almond(THREE, W, H);
    frame.holes.push(almond(THREE, W * 0.8, H * 0.76));
    const lids = mesh(geo.extrude(frame, 0.42, { bevel: 0.05 }), mat.charcoal({ color: '#30303a' }));
    const white = mesh(geo.extrude(almond(THREE, W * 0.84, H * 0.8), 0.16, { bevel: 0.03 }), mat.offwhite({ color: '#b0b0b8' }), { p: [0, 0, -0.02] });

    // the iris: a dark puck with the closed result ring around it
    const iris = mesh(geo.cylinder(IRIS, IRIS, 0.2), mat.charcoal({ color: '#17171d' }), { p: [0, 0, 0.1], r: [90, 0, 0] });
    const ring = mesh(geo.torus(IRIS - 0.035, 0.05), mat.glow(ACCENTS.emerald, { intensity: 0.8 }), { p: [0, 0, 0.2] });
    const tick = mesh(geo.tube([[-0.21, 0.0, 0], [-0.2, -0.01, 0], [-0.06, -0.155, 0], [-0.05, -0.155, 0], [0.22, 0.15, 0], [0.23, 0.16, 0]], 0.062), mat.glow(ACCENTS.emerald, { intensity: 1.6 }), { p: [0, 0, 0.25] });
    return group([lids, white, iris, ring, tick], { r: [0, 21, 0] });
  },
};
