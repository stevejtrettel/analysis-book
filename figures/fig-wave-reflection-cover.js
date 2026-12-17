/**
 * A classical wave packet reflecting from a fixed wall.
 *
 * Put q = WALL - x, the distance from the wall. If F is a localized
 * oscillatory profile, then
 *
 *   u(q,tau) = F(q + tau) - F(tau - q)
 *
 * solves the one-dimensional wave equation and vanishes at q = 0. The
 * first term is the packet travelling toward the wall; the second is its
 * odd reflected image. During their overlap they form a standing-wave
 * fringe with a permanent node at the wall.
 *
 * The boot/print state is deliberately the moment of richest overlap.
 * The live loop then backs up, sends the packet into the wall, and lets the
 * inverted reflection leave.
 */

import { panel } from "toolkit/panel.js";
import { theme } from "toolkit/theme.js";
import { clock } from "toolkit/clock.js";

const DESIGN = [800, 320];
const VIEW_X = [-7.2, 4.5];
const VIEW_Y = [-1.85, 1.85];
const WALL = 3.65;
const SIGMA = 1.18;
const K = 9.2;
const SAMPLES = 900;

const HOLD = 2.5;
const TRAVEL = 9.0;
const REST = 1.2;
const CYCLE = HOLD + TRAVEL + REST;
const TAU_POSTER = -Math.PI / (2 * K);

const clamp01 = (u) => Math.max(0, Math.min(1, u));
const ease = (u) => u * u * (3 - 2 * u);

function profile(z) {
  return Math.exp(-(z * z) / (2 * SIGMA * SIGMA)) * Math.cos(K * z);
}

function state(t) {
  t = ((t % CYCLE) + CYCLE) % CYCLE;
  if (t < HOLD) return { tau: TAU_POSTER, ghosts: 0.34 };
  if (t < HOLD + TRAVEL) {
    const u = ease(clamp01((t - HOLD) / TRAVEL));
    return { tau: -4.5 + 9.0 * u, ghosts: 0.22 };
  }
  return { tau: 4.5, ghosts: 0.22 };
}

function drawCurve(p, fn, attrs) {
  const points = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const x = VIEW_X[0] + ((WALL - VIEW_X[0]) * i) / SAMPLES;
    points.push(`${p.X(x).toFixed(1)},${p.Y(fn(x)).toFixed(1)}`);
  }
  p.el("polyline", { points: points.join(" "), fill: "none", ...attrs });
}

function draw(p, t) {
  const c = theme(p.svg);
  const { tau, ghosts } = state(t);

  const incident = (x) => profile(WALL - x + tau);
  const image = (x) => -profile(tau - (WALL - x));
  const solution = (x) => incident(x) + image(x);

  p.el("line", {
    x1: p.X(VIEW_X[0]), y1: p.Y(0), x2: p.X(WALL), y2: p.Y(0),
    stroke: c.axis, "stroke-width": 1,
  });

  // The two full-line waves reveal the method of images without labels.
  drawCurve(p, incident, {
    stroke: c.blue, "stroke-width": 1.15, "stroke-opacity": ghosts,
    "stroke-dasharray": "4 4", "stroke-linejoin": "round",
  });
  drawCurve(p, image, {
    stroke: c.blue, "stroke-width": 1.15, "stroke-opacity": ghosts,
    "stroke-dasharray": "4 4", "stroke-linejoin": "round",
  });

  drawCurve(p, solution, {
    stroke: c.ink, "stroke-width": 2.15, "stroke-linejoin": "round",
    "stroke-linecap": "round",
  });

  p.el("line", {
    x1: p.X(WALL), y1: p.Y(VIEW_Y[0] + 0.12),
    x2: p.X(WALL), y2: p.Y(VIEW_Y[1] - 0.12),
    stroke: c.gold, "stroke-width": 3.2, "stroke-linecap": "round",
  });
  p.el("circle", { cx: p.X(WALL), cy: p.Y(0), r: 4.2, fill: c.gold });
}

export default function (container) {
  let t = 0;
  const p = panel(container, {
    width: DESIGN[0], height: DESIGN[1], x: VIEW_X, y: VIEW_Y,
    draw: (p) => draw(p, t),
  });
  const clk = clock((dt, elapsed) => { t = elapsed; p.render(); });
  clk.start();
  return {
    ready: Promise.resolve(),
    pause: () => clk.stop(),
    resume: () => clk.start(),
    dispose: () => { clk.stop(); p.dispose(); },
  };
}
