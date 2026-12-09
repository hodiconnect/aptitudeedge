import { nums, fmt, unit, pct, gcd } from "../core";

// Independent solvers: own expression parser, unit-cell counting and brute force, reading only the question text.
type S = (t: string) => string;
const n = nums;
const deg = (x: number) => `${fmt(x)}°`;

/** Recursive-descent evaluator for + − × ÷ ( ) √ with standard precedence. */
function evaluate(src: string): number {
  const s = src.replace(/,(?=\d)/g, "").replace(/−/g, "-").replace(/×/g, "*").replace(/÷/g, "/").replace(/\s+/g, "");
  let i = 0;
  const num = (): number => { const m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (!m) throw new Error(`bad expr at ${i}: ${s}`); i += m[0].length; return Number(m[0]); };
  const atom = (): number => { if (s[i] === "(") { i++; const v = expr(); i++; return v; } if (s[i] === "√") { i++; return Math.sqrt(atom()); } return num(); };
  const term = (): number => { let v = atom(); while (s[i] === "*" || s[i] === "/") { const op = s[i++]; const r = atom(); v = op === "*" ? v * r : v / r; } return v; };
  const expr = (): number => { let v = term(); while (s[i] === "+" || s[i] === "-") { const op = s[i++]; const r = term(); v = op === "+" ? v + r : v - r; } return v; };
  return expr();
}
const after = (t: string, key: string) => t.split(key)[1].replace(/≈.*$/, "").trim();
const pairs = (t: string) => [...t.matchAll(/(\d{4}): (\d+(?:\.\d+)?)/g)].map((m) => [Number(m[1]), Number(m[2])]);
/** count unit cells of an l×b grid (at 0.1 resolution if needed) */
const cells2 = (l: number, b: number) => { let c = 0; for (let x = 0; x < l * 10; x++) for (let y = 0; y < b * 10; y++) c++; return c / 100; };
const triples = (a: number, b: number) => { for (let c = 1; c < 1000; c++) if (c * c === a * a + b * b) return c; return NaN; };

export const simpMenGeoDiSolvers: Record<string, S> = {
  "simp.expr": (t) => fmt(evaluate(after(t, "Simplify:"))),
  "simp.sqrt": (t) => fmt(evaluate(after(t, "Simplify:"))),
  "simp.approx": (t) => fmt(evaluate(after(t, "value:").replace(/\d+(\.\d+)?/g, (m) => String(Math.round(Number(m)))))),
  "simp.pct_of": (t) => { const [x, y] = n(t); return fmt(evaluate(`${x}*${y}/100`)); },
  "simp.pct_frac": (t) => { const [x, y, p, q, z] = n(t); return fmt(evaluate(`${x}/100*${y}+${p}/${q}*${z}`)); },

  "men.rect_area": (t) => { const [l, b] = n(t); return unit("m²")(cells2(l, b)); },
  "men.square_perim": (t) => { const [a] = n(t); return unit("cm")(a + a + a + a); },
  "men.circle_area": (t) => { const [r] = n(t); const circ = 2 * (22 / 7) * r; return unit("cm²")((circ * r) / 2); },
  "men.cyl_vol": (t) => { const [r, h] = n(t); let v = 0; for (let k = 0; k < h; k++) v += ((2 * (22 / 7) * r) * r) / 2; return unit("cm³")(v); },
  "men.cube_surface": (t) => { const [a] = n(t); let s = 0; for (let f = 0; f < 6; f++) s += cells2(a, a); return unit("cm²")(s); },
  "men.tri_area": (t) => { const [b, h] = n(t); const P = [[0, 0], [b, 0], [b / 3, h]]; const sh = Math.abs(P.reduce((acc, p, i) => { const q = P[(i + 1) % 3]; return acc + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; return unit("cm²")(sh); },
  "men.cuboid_vol": (t) => { const [l, b, h] = n(t); let c = 0; for (let x = 0; x < l; x++) for (let y = 0; y < b; y++) for (let z = 0; z < h; z++) c++; return unit("cm³")(c); },
  "men.pct_area": (t) => { const [x, y] = n(t); const L = 100, B = 100; return pct(((L * (1 + x / 100) * B * (1 + y / 100)) - L * B) / (L * B) * 100); },
  "men.tank_litres": (t) => { const [l, b, h] = n(t); let c = 0; for (let x = 0; x < Math.round(l * 10); x++) for (let y = 0; y < Math.round(b * 10); y++) for (let z = 0; z < Math.round(h * 10); z++) c++; return unit("litres")(c); /* each 10 cm cube = 1 litre */ },
  "men.sphere_vol": (t) => { const [r] = n(t); return unit("cm³")(4 * (22 / 7) * r * r * r / 3); },
  "men.scale": (t) => { const [k] = n(t); const p = /area/.test(t.split("does its")[1]) ? 2 : 3; let m = 1; for (let i = 0; i < p; i++) m *= k; return `${fmt(m)} times`; },

  "geo.third": (t) => { const [a, b] = n(t); for (let c = 1; c < 180; c++) if (a + b + c === 180) return deg(c); return "none"; },
  "geo.supplement": (t) => { const [a] = n(t); for (let c = 1; c < 180; c++) if (a + c === 180) return deg(c); return "none"; },
  "geo.complement": (t) => { const [a] = n(t); for (let c = 1; c < 90; c++) if (a + c === 90) return deg(c); return "none"; },
  "geo.hyp": (t) => { const [a, b] = n(t); return fmt(triples(a, b)); },
  "geo.leg": (t) => { const [c, a] = n(t); for (let b = 1; b < c; b++) if (a * a + b * b === c * c) return fmt(b); return "none"; },
  // triangulate from one vertex: n − 2 triangles
  "geo.interior_sum": (t) => { const [N] = n(t); let tri = 0; for (let v = 2; v < N; v++) tri++; return deg(tri * 180); },
  "geo.exterior": (t) => { const [N] = n(t); return deg(360 / N); },
  "geo.diag_from_ext": (t) => { const [e] = n(t); const N = Math.round(360 / e); let c = 0; for (let i = 0; i < N; i++) for (let j = i + 2; j < N; j++) if (!(i === 0 && j === N - 1)) c++; return fmt(c); },
  "geo.sides_from_int": (t) => { const [a] = n(t); for (let N = 3; N < 400; N++) if (Math.abs(((N - 2) * 180) / N - a) < 0.005) return fmt(N); return "none"; },
  "geo.ratio_angles": (t) => { const [a, b, c] = n(t); for (let k = 0.5; k <= 180; k += 0.5) if (Math.abs(k * (a + b + c) - 180) < 1e-9) return deg(Math.max(a, b, c) * k); return "none"; },

  "di.avg": (t) => { const v = pairs(t).map((p) => p[1]); return fmt(v.reduce((a, b) => a + b, 0) / v.length); },
  "di.total": (t) => fmt(pairs(t).reduce((a, p) => a + p[1], 0)),
  "di.pct_change": (t) => { const m = t.match(/from (\d{4}) to (\d{4})/)!; const map = new Map(pairs(t).map(([y, v]) => [y, v])); const o = map.get(Number(m[1]))!, w = map.get(Number(m[2]))!; return pct(((w - o) / o) * 100); },
  "di.pie_angle": (t) => { const [p] = n(t); return deg((p / 100) * 360); },
  "di.share": (t) => { const yr = Number(t.match(/sold in (\d{4})/)![1]); const ps = pairs(t); const tot = ps.reduce((a, p) => a + p[1], 0); return pct((ps.find((p) => p[0] === yr)![1] / tot) * 100); },
  "di.ratio": (t) => { const [A, B] = t.split("Plant B").map((part) => pairs(part).reduce((a, p) => a + p[1], 0)); const g = gcd(A, B); return `${A / g} : ${B / g}`; },
  "di.max_growth": (t) => { const ps = pairs(t); let best = -Infinity, yr = 0, ties = 0; for (let i = 1; i < ps.length; i++) { const g = (ps[i][1] - ps[i - 1][1]) / ps[i - 1][1]; if (g > best + 1e-12) { best = g; yr = ps[i][0]; ties = 0; } else if (Math.abs(g - best) < 1e-12) ties++; } return ties ? "tie" : String(yr); },
  "di.avg_diff": (t) => { const [X, Y] = t.split("Product Y").map((part) => { const v = pairs(part); return v.reduce((a, p) => a + p[1], 0) / v.length; }); return fmt(Math.abs(X - Y)); },
};
