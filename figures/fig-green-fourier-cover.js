/**
 * A periodic Green function assembled from Fourier coordinates.
 *
 * On the circle of length 2 pi, the solution of
 *
 *   (a^2 - D^2) G = delta_0
 *
 * has Fourier series
 *
 *   G(x) = (1 / 2 pi) SUM_n exp(i n x) / (n^2 + a^2).
 *
 * The exact curve is a periodic cosh profile with a corner at every point
 * source. The boot/print state shows selected finite Fourier sums piling
 * onto it; the live loop rebuilds them in order.
 */

import { panel } from "toolkit/panel.js";
import { theme } from "toolkit/theme.js";
import { clock } from "toolkit/clock.js";

const DESIGN = [800, 320];
const VIEW_X = [-2.45 * Math.PI, 2.45 * Math.PI];
const VIEW_Y = [-0.2, 1.26];
const A = 1.12;
const ORDERS = [0, 1, 2, 3, 4, 6, 9, 13, 19, 28];
const NMAX = ORDERS.at(-1);
const SAMPLES = 900;

// Normalize so the point-source value of the exact Green function is 1.
const RAW_PEAK = Math.cosh(A * Math.PI) / (2 * A * Math.sinh(A * Math.PI));
const SCALE = 1 / RAW_PEAK;

const HOLD = 3.0;
const FADE = 0.8;
const STEP = 0.42;
const SETTLE = 1.1;
const CYCLE = HOLD + FADE + ORDERS.length * STEP + SETTLE;

const clamp01 = (u) => Math.max(0, Math.min(1, u));
const ease = (u) => u * u * (3 - 2 * u);

function circleDistance(x) {
  const y = ((x + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  return Math.abs(y);
}

function exact(x) {
  const d = circleDistance(x);
  return SCALE * Math.cosh(A * (Math.PI - d)) / (2 * A * Math.sinh(A * Math.PI));
}

function partial(N, x) {
  let sum = 1 / (A * A);
  for (let n = 1; n <= N; n++) sum += (2 * Math.cos(n * x)) / (n * n + A * A);
  return (SCALE * sum) / (2 * Math.PI);
}

function alphas(t) {
  const full = ORDERS.map((N, i) => 0.12 + 0.38 * (i / (ORDERS.length - 1)));
  t = ((t % CYCLE) + CYCLE) % CYCLE;
  if (t < HOLD) return full;
  t -= HOLD;
  if (t < FADE) {
    const u = ease(t / FADE);
    return full.map((a, i) => (i === 0 ? a : a * (1 - u)));
  }
  t -= FADE;
  return full.map((a, i) => (i === 0 ? a : a * ease(clamp01((t - (i - 1) * STEP) / STEP))));
}

function drawCurve(p, fn, attrs) {
  const points = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const x = VIEW_X[0] + ((VIEW_X[1] - VIEW_X[0]) * i) / SAMPLES;
    points.push(`${p.X(x).toFixed(1)},${p.Y(fn(x)).toFixed(1)}`);
  }
  p.el("polyline", { points: points.join(" "), fill: "none", ...attrs });
}

function draw(p, t) {
  const c = theme(p.svg);
  const a = alphas(t);

  p.el("line", {
    x1: p.X(VIEW_X[0]), y1: p.Y(0), x2: p.X(VIEW_X[1]), y2: p.Y(0),
    stroke: c.axis, "stroke-width": 1,
  });

  for (let i = 0; i < ORDERS.length; i++) {
    if (a[i] < 0.004) continue;
    const N = ORDERS[i];
    drawCurve(p, (x) => partial(N, x), {
      stroke: c.blue, "stroke-width": 1,
      "stroke-opacity": a[i], "stroke-linejoin": "round",
    });
  }

  drawCurve(p, exact, {
    stroke: c.ink, "stroke-width": 2.15,
    "stroke-linejoin": "round", "stroke-linecap": "round",
  });

  // Point sources on the universal-cover picture of the circle.
  for (const x of [-2 * Math.PI, 0, 2 * Math.PI])
    p.el("circle", { cx: p.X(x), cy: p.Y(1), r: 3.8, fill: c.gold });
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
