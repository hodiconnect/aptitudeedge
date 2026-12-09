import { type Topic, mcq, choice, pick, int, fmt, unit, pct, gcd, shuffle } from "./core";

const plain = fmt;
const deg = (n: number) => `${fmt(n)}°`;
const sq = (u: string) => unit(`${u}²`), cu = (u: string) => unit(`${u}³`);
const PI = 22 / 7;

export const simplification: Topic = {
  slug: "simplification-and-approximation",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const c = int(2, 6), b = int(2, 9), a = b * int(2, 12), d = int(1, 30), e = int(1, 20); const v = (a / b) * c + d - e;
        return mcq("simp.expr", v, [(a / b) * c + d + e, (a / b) * (c + d) - e, v + 10], plain, `Simplify: ${a} ÷ ${b} × ${c} + ${d} − ${e}`, `Left to right: ${a} ÷ ${b} = ${a / b}; × ${c} = ${(a / b) * c}; + ${d} − ${e} = ${v}.`, ["BODMAS"], undefined, true); },
      () => { const x = pick([5, 10, 12.5, 15, 20, 25, 30, 40, 45, 60, 75]), y = 40 * int(2, 30), v = (x * y) / 100;
        return mcq("simp.pct_of", v, [v * 2, v + x, (y / x) || v + 1], plain, `Find the value of ${fmt(x)}% of ${y}.`, `${fmt(x)}/100 × ${y} = ${fmt(v)}.`, ["Percent of"]); },
      () => { const k = int(1, 9), base = pick([100, 1000, 50]), v = (base - k) * (base + k);
        return mcq("simp.expr", v, [base * base, v + 2 * k * k, base * base + k * k], plain, `Simplify: ${base - k} × ${base + k}`, `(${base} − ${k})(${base} + ${k}) = ${base}² − ${k}² = ${fmt(v)}.`, ["Identities"], "a² − b²."); },
    ],
    INTERMEDIATE: [
      () => { const x = pick([10, 20, 25, 40, 50, 75]), y = 40 * int(3, 25), [p, q] = pick([[1, 2], [3, 4], [2, 5], [3, 5], [1, 4], [2, 3], [5, 8]]), z = q * int(4, 30); const v = (x * y) / 100 + (p * z) / q;
        return mcq("simp.pct_frac", v, [v + 10, (x * y) / 100 + z, v - (p * z) / q / 2], plain, `Find the value of ${x}% of ${y} + ${p}/${q} of ${z}.`, `${x}% of ${y} = ${fmt((x * y) / 100)}; ${p}/${q} of ${z} = ${fmt((p * z) / q)}; total ${fmt(v)}.`, ["Percent and fractions"]); },
      () => { const n = pick([...Array.from({ length: 15 }, (_, i) => 101 + i), ...Array.from({ length: 14 }, (_, i) => 86 + i), 25, 35, 45, 55, 65, 75, 85, 95]);
        return mcq("simp.expr", n * n, [n * n + 100, n * n - 10, n * 2 * 100], plain, `Simplify: ${n} × ${n}`, `${n}² = ${fmt(n * n)} (use (100 ± a)² or the "ends in 5" rule).`, ["Squares"]); },
      () => { const a = int(2, 9), b = int(10, 40), c = int(2, 6), d = int(1, 9); const v = a * (b - c * d) + c;
        return mcq("simp.expr", v, [a * b - c * d + c, (a * (b - c)) * d + c, v + a], plain, `Simplify: ${a} × (${b} − ${c} × ${d}) + ${c}`, `Bracket first: ${c} × ${d} = ${c * d}, ${b} − ${c * d} = ${b - c * d}. Then ${a} × ${b - c * d} + ${c} = ${v}.`, ["BODMAS"], undefined, true); },
    ],
    HARD: [
      () => { const A = int(20, 90), B = int(11, 40), C = int(5, 30) * int(10, 20), D = pick([5, 10, 12, 15, 20, 25]); const Cr = C - (C % D); const ans = A * B + Cr / D; const jit = () => (int(-30, 30) / 100);
        const [a, b, c, d] = [A + jit(), B + jit(), Cr + jit(), D + jit()]; const exact = a * b + c / d; if (Math.abs(exact - ans) / ans > 0.02) return simplification.gens.HARD[1]();
        return mcq("simp.approx", ans, [Math.round(ans * 1.25), Math.round(ans * 0.8), Math.round(ans * 1.5)], plain, `Find the approximate value: ${fmt(a)} × ${fmt(b)} + ${fmt(c)} ÷ ${fmt(d)} ≈ ?`, `Round to ${A} × ${B} + ${Cr} ÷ ${D} = ${A * B} + ${Cr / D} = ${fmt(ans)}.`, ["Approximation"], "Round each number to the nearest convenient whole number."); },
      () => { const a = int(4, 30), b = int(4, 30), c = int(2, 9); const v = a + b * c;
        return mcq("simp.sqrt", v, [(a + b) * c, a * c + b, v + c], plain, `Simplify: √${a * a} + √${b * b} × ${c}`, `√${a * a} = ${a}, √${b * b} = ${b}. ${a} + ${b} × ${c} = ${v}.`, ["Square roots"]); },
      () => { const n = pick([...Array.from({ length: 12 }, (_, i) => 1001 + i), ...Array.from({ length: 12 }, (_, i) => 988 + i)]); const k = n - 1000;
        return mcq("simp.expr", n * n, [1000000 + 2000 * k, n * n + 1000, 1000000 + k * k], plain, `Simplify: ${n} × ${n}`, `(1000 ${k < 0 ? "−" : "+"} ${Math.abs(k)})² = 10,00,000 ${k < 0 ? "−" : "+"} ${fmt(2000 * Math.abs(k))} + ${k * k} = ${fmt(n * n)}.`, ["Squares"]); },
    ],
  },
};

export const mensuration: Topic = {
  slug: "mensuration",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const l = int(5, 60), b = int(3, l);
        return mcq("men.rect_area", l * b, [2 * (l + b), l * b + l, (l + b) * 2 + l * b], sq("m"), `Find the area of a rectangle ${l} m long and ${b} m wide.`, `Area = ${l} × ${b} = ${l * b} m².`, ["Rectangle"]); },
      () => { const r = 7 * int(1, 6), a = PI * r * r;
        return mcq("men.circle_area", a, [2 * PI * r, PI * r * r * 2, PI * (2 * r) ** 2], sq("cm"), `Find the area of a circle of radius ${r} cm. (Take π = 22/7.)`, `πr² = 22/7 × ${r} × ${r} = ${fmt(a)} cm².`, ["Circle"]); },
      () => { const a = int(3, 60);
        return mcq("men.square_perim", 4 * a, [a * a, 2 * a, 4 * a + 4], unit("cm"), `Find the perimeter of a square of side ${a} cm.`, `4 × ${a} = ${4 * a} cm.`, ["Square"]); },
    ],
    INTERMEDIATE: [
      () => { const r = 7 * int(1, 4), h = int(3, 30), v = PI * r * r * h;
        return mcq("men.cyl_vol", v, [2 * PI * r * h, (PI * r * r * h) / 3, PI * r * h], cu("cm"), `Find the volume of a cylinder of radius ${r} cm and height ${h} cm. (Take π = 22/7.)`, `πr²h = 22/7 × ${r}² × ${h} = ${fmt(v)} cm³.`, ["Cylinder"]); },
      () => { const a = int(2, 25);
        return mcq("men.cube_surface", 6 * a * a, [a ** 3, 4 * a * a, 12 * a], sq("cm"), `Find the total surface area of a cube of edge ${a} cm.`, `6a² = 6 × ${a * a} = ${6 * a * a} cm².`, ["Cube"]); },
      () => { const b = int(4, 40), h = int(4, 40);
        return mcq("men.tri_area", (b * h) / 2, [b * h, b + h, (b * h) / 4], sq("cm"), `Find the area of a triangle with base ${b} cm and height ${h} cm.`, `½ × ${b} × ${h} = ${fmt((b * h) / 2)} cm².`, ["Triangle"]); },
      () => { const l = int(4, 20), b = int(3, 15), h = int(2, 12);
        return mcq("men.cuboid_vol", l * b * h, [2 * (l * b + b * h + h * l), l * b * h + l, l * b + h], cu("cm"), `Find the volume of a cuboid ${l} cm × ${b} cm × ${h} cm.`, `${l} × ${b} × ${h} = ${l * b * h} cm³.`, ["Cuboid"]); },
    ],
    HARD: [
      () => { const x = pick([5, 10, 15, 20, 25, 30, 40, 50]), y = pick([5, 10, 15, 20, 25, 30, 40, 50]), v = ((100 + x) * (100 + y)) / 100 - 100;
        return mcq("men.pct_area", v, [x + y, v + 5, x * y / 100], pct, `The length of a rectangle is increased by ${x}% and its breadth by ${y}%. By what percentage does its area increase?`, `(1 + ${x / 100})(1 + ${y / 100}) − 1 = ${fmt(v / 100)} → ${fmt(v)}%.`, ["Percentage change in area"], "x + y + xy/100."); },
      () => { const [l, b, h] = [pick([1, 1.5, 2, 2.5, 3, 4]), pick([0.5, 1, 1.2, 1.5, 2]), pick([0.5, 0.8, 1, 1.2, 1.5, 2])], v = l * b * h * 1000;
        return mcq("men.tank_litres", v, [l * b * h * 100, l * b * h, v * 10], unit("litres"), `A cuboid tank measures ${fmt(l)} m × ${fmt(b)} m × ${fmt(h)} m. How many litres of water can it hold? (1 m³ = 1,000 litres.)`, `Volume = ${fmt(l * b * h)} m³ = ${fmt(v)} litres.`, ["Units"]); },
      () => { const r = 7 * int(1, 3), v = (4 / 3) * PI * r ** 3;
        return mcq("men.sphere_vol", v, [4 * PI * r * r, PI * r ** 3, (2 / 3) * PI * r ** 3], cu("cm"), `Find the volume of a sphere of radius ${r} cm. (Take π = 22/7.)`, `(4/3)πr³ = 4/3 × 22/7 × ${r ** 3} = ${fmt(v)} cm³.`, ["Sphere"]); },
      () => { const k = pick([2, 3, 4]), what = pick(["area", "volume"] as const), shape = what === "area" ? "circle" : "sphere", m = what === "area" ? k * k : k ** 3;
        return mcq("men.scale", m, [k, what === "area" ? k ** 3 : k * k, 2 * k], (n) => `${fmt(n)} times`, `If the radius of a ${shape} is multiplied by ${k}, how many times does its ${what} become?`, `${what === "area" ? "Area ∝ r²" : "Volume ∝ r³"}: ${k}^${what === "area" ? 2 : 3} = ${m}.`, ["Scaling"]); },
    ],
  },
};

const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
const triple = () => { const [a, b, c] = pick(TRIPLES), k = pick([1, 2, 3, 4, 5]); return [a * k, b * k, c * k]; };
export const geometry: Topic = {
  slug: "geometry",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const a = int(20, 100), b = int(20, 150 - a), c = 180 - a - b;
        return mcq("geo.third", c, [180 - a, 90 - (a + b) / 2 > 0 ? 90 : c + 10, c + 20], deg, `Two angles of a triangle are ${a}° and ${b}°. Find the third angle.`, `180 − ${a} − ${b} = ${c}°.`, ["Triangles"]); },
      () => { const a = int(10, 170), sup = pick([true, false]); if (!sup && a >= 90) return geometry.gens.EASY[0]();
        return mcq(sup ? "geo.supplement" : "geo.complement", (sup ? 180 : 90) - a, [(sup ? 90 : 180) - a, a, (sup ? 180 : 90) - a + 10], deg, `Find the ${sup ? "supplement" : "complement"} of an angle of ${a}°.`, `${sup ? 180 : 90} − ${a} = ${(sup ? 180 : 90) - a}°.`, ["Angles"]); },
    ],
    INTERMEDIATE: [
      () => { const [a, b, c] = triple();
        return mcq("geo.hyp", c, [a + b, c + 1, Math.round(Math.sqrt(a * b) * 2)], plain, `The two shorter sides of a right-angled triangle are ${a} cm and ${b} cm. Find the hypotenuse (in cm).`, `√(${a * a} + ${b * b}) = √${c * c} = ${c}.`, ["Pythagoras"]); },
      () => { const [a, b, c] = triple();
        return mcq("geo.leg", b, [c - a, a, b + 2], plain, `The hypotenuse of a right-angled triangle is ${c} cm and one side is ${a} cm. Find the third side (in cm).`, `√(${c * c} − ${a * a}) = √${b * b} = ${b}.`, ["Pythagoras"]); },
      () => { const n = int(5, 20);
        return mcq("geo.interior_sum", (n - 2) * 180, [n * 180, (n - 1) * 180, 360], deg, `Find the sum of the interior angles of a polygon with ${n} sides.`, `(${n} − 2) × 180 = ${(n - 2) * 180}°.`, ["Polygons"]); },
      () => { const n = pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
        return mcq("geo.exterior", 360 / n, [180 - 360 / n, 180 / n, 360 / n + 10], deg, `Find each exterior angle of a regular polygon with ${n} sides.`, `360/${n} = ${fmt(360 / n)}°.`, ["Polygons"]); },
    ],
    HARD: [
      () => { const n = pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), e = 360 / n, d = (n * (n - 3)) / 2;
        return mcq("geo.diag_from_ext", d, [n, (n * (n - 1)) / 2, d + n], plain, `Each exterior angle of a regular polygon is ${fmt(e)}°. How many diagonals does the polygon have?`, `n = 360/${fmt(e)} = ${n}. Diagonals = ${n}(${n} − 3)/2 = ${d}.`, ["Polygons"]); },
      () => { const n = pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), i = 180 - 360 / n;
        return mcq("geo.sides_from_int", n, [n + 2, n - 1, 360 / n], plain, `Each interior angle of a regular polygon is ${fmt(i)}°. How many sides does it have?`, `Exterior = 180 − ${fmt(i)} = ${fmt(360 / n)}°. n = 360/${fmt(360 / n)} = ${n}.`, ["Polygons"]); },
      () => { const r = shuffle([int(1, 4), int(2, 6), int(3, 9)]); const s = r[0] + r[1] + r[2]; if (180 % s) return geometry.gens.HARD[0](); const k = 180 / s, big = Math.max(...r) * k;
        return mcq("geo.ratio_angles", big, [Math.min(...r) * k, 180 / 3, big + k], deg, `The angles of a triangle are in the ratio ${r.join(" : ")}. Find the largest angle.`, `Sum of parts = ${s}; one part = 180/${s} = ${k}°. Largest = ${Math.max(...r)} × ${k} = ${big}°.`, ["Triangles"]); },
    ],
  },
};

const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];
const series = (len: number, lo = 80, hi = 300, step = 10) => Array.from({ length: len }, () => step * int(lo / step, hi / step));
const tableText = (label: string, ys: number[], vs: number[]) => `${label}: ${ys.map((y, i) => `${y}: ${vs[i]}`).join(", ")}.`;
export const di: Topic = {
  slug: "data-interpretation",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const k = int(4, 6), ys = YEARS.slice(0, k), vs = series(k); const avg = vs.reduce((a, b) => a + b, 0) / k;
        return mcq("di.avg", avg, [Math.max(...vs) - Math.min(...vs), avg + 10, vs.reduce((a, b) => a + b, 0) / (k - 1)], plain, `${tableText("Sales of a company (₹ lakh)", ys, vs)} What is the average annual sales over these years (₹ lakh)?`, `Total = ${vs.reduce((a, b) => a + b, 0)}; ÷ ${k} = ${fmt(avg)}.`, ["Average"]); },
      () => { const k = int(4, 6), ys = YEARS.slice(0, k), vs = series(k); const tot = vs.reduce((a, b) => a + b, 0);
        return mcq("di.total", tot, [tot - vs[0], tot + 50, tot - 50], plain, `${tableText("Cars produced by a plant (thousands)", ys, vs)} What is the total production over these years (thousands)?`, `${vs.join(" + ")} = ${tot}.`, ["Totals"]); },
    ],
    INTERMEDIATE: [
      () => { const k = 5, ys = YEARS.slice(0, k), i = int(0, k - 2), vs = series(k, 80, 200, 20); const p = pick([-25, -20, -10, 5, 10, 15, 20, 25, 30, 40, 50]); vs[i + 1] = (vs[i] * (100 + p)) / 100; if (!Number.isInteger(vs[i + 1])) return di.gens.INTERMEDIATE[1]();
        return mcq("di.pct_change", p, [-p, (vs[i + 1] - vs[i]) / vs[i + 1] * 100, p + 5], pct, `${tableText("Revenue of a firm (₹ crore)", ys, vs)} What was the percentage change in revenue from ${ys[i]} to ${ys[i + 1]}?`, `(${vs[i + 1]} − ${vs[i]})/${vs[i]} × 100 = ${fmt(p)}%.`, ["Percentage change"], "Divide by the earlier year.", true); },
      () => { const p = pick([5, 10, 12.5, 15, 20, 25, 30, 35, 40, 45]);
        return mcq("di.pie_angle", p * 3.6, [p * 3, p * 4, 360 - p * 3.6], deg, `In a pie chart showing a family's monthly budget, rent accounts for ${fmt(p)}%. What is the central angle of the rent sector?`, `${fmt(p)} × 3.6 = ${fmt(p * 3.6)}°.`, ["Pie charts"]); },
      () => { const vs = shuffle([...series(3, 40, 200, 10)]); const tot0 = vs.reduce((a, b) => a + b, 0); const extra = (100 - (tot0 % 100)) % 100 || 100; vs.push(extra); const tot = tot0 + extra; const ys = YEARS.slice(0, 4); const i = int(0, 3);
        return mcq("di.share", (vs[i] / tot) * 100, [(vs[i] / (tot - vs[i])) * 100, 25, (vs[i] / tot) * 100 + 5], pct, `${tableText("Units sold by a store", ys, vs)} What percentage of the total units over the four years was sold in ${ys[i]}?`, `${vs[i]}/${tot} × 100 = ${fmt((vs[i] / tot) * 100)}%.`, ["Share of total"]); },
    ],
    HARD: [
      () => { const ys = YEARS.slice(0, 3), a = series(3, 100, 400), b = series(3, 100, 400); const A = a.reduce((x, y) => x + y, 0), B = b.reduce((x, y) => x + y, 0), g = gcd(A, B); const r = `${A / g} : ${B / g}`;
        return choice("di.ratio", r, [`${B / g} : ${A / g}`, `${a[0] / gcd(a[0], b[0])} : ${b[0] / gcd(a[0], b[0])}`, `${A / g + 1} : ${B / g}`], `Production (tonnes) of Plant A — ${ys.map((y, i) => `${y}: ${a[i]}`).join(", ")}; Plant B — ${ys.map((y, i) => `${y}: ${b[i]}`).join(", ")}. What is the ratio of Plant A's total production to Plant B's?`, `A = ${A}, B = ${B}. Ratio = ${r}.`, ["Ratios"], undefined, () => { const a = int(1, 20), b = int(1, 20), g = gcd(a, b); return `${a / g} : ${b / g}`; }); },
      () => { const ys = YEARS.slice(0, 5), vs = series(5, 100, 300, 10); const g = vs.slice(1).map((v, i) => (v - vs[i]) / vs[i]); const best = Math.max(...g); if (g.filter((x) => Math.abs(x - best) < 1e-9).length > 1 || best <= 0) return di.gens.HARD[0](); const yr = ys[g.indexOf(best) + 1];
        const absBest = ys[vs.slice(1).map((v, i) => v - vs[i]).indexOf(Math.max(...vs.slice(1).map((v, i) => v - vs[i]))) + 1];
        return choice("di.max_growth", String(yr), [String(absBest), ...ys.slice(1).map(String)], `${tableText("Profit of a company (₹ lakh)", ys, vs)} In which year was the percentage increase in profit over the previous year the highest?`, `Growth rates: ${ys.slice(1).map((y, i) => `${y}: ${fmt(g[i] * 100)}%`).join(", ")}. Highest in ${yr}.`, ["Growth"]); },
      () => { const ys = YEARS.slice(0, 4), a = series(4), b = series(4); const d = Math.abs(a.reduce((x, y) => x + y, 0) - b.reduce((x, y) => x + y, 0)) / 4; if (d === 0) return di.gens.HARD[0]();
        return mcq("di.avg_diff", d, [d * 4, d + 10, d / 2], plain, `Exports (₹ crore) — Product X: ${ys.map((y, i) => `${y}: ${a[i]}`).join(", ")}; Product Y: ${ys.map((y, i) => `${y}: ${b[i]}`).join(", ")}. What is the difference between the average annual exports of X and Y (₹ crore)?`, `Average X = ${fmt(a.reduce((x, y) => x + y, 0) / 4)}, average Y = ${fmt(b.reduce((x, y) => x + y, 0) / 4)}. Difference = ${fmt(d)}.`, ["Averages"]); },
    ],
  },
};
