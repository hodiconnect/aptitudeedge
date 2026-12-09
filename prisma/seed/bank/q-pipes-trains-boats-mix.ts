import { type Topic, mcq, choice, pick, int, fmt, unit, rupees, gcd, lcm } from "./core";

const hours = unit("hours"), secs = unit("seconds"), metres = unit("m"), kmh = unit("km/h"), ms = unit("m/s"), litres = unit("litres");
export const ratioStr = (a: number, b: number) => { const g = gcd(a, b); return `${a / g} : ${b / g}`; };
const ratioFiller = () => ratioStr(int(1, 9), int(1, 9));

/** Pairs (a, b) where ab/(a+b) is a whole number. */
const SUM_PAIRS = [[10, 15], [12, 24], [20, 30], [6, 12], [12, 36], [15, 30], [8, 24], [20, 60], [18, 36], [10, 40], [4, 12], [6, 30], [12, 60], [30, 60], [24, 40]];
/** Pairs (a, b), a < b, where ab/(b−a) is a whole number. */
const DIFF_PAIRS = [[12, 20], [10, 15], [6, 8], [8, 12], [12, 18], [20, 30], [15, 20], [6, 10], [9, 12], [12, 15], [20, 24], [5, 6], [10, 12], [18, 24], [4, 6]];

export const pipes: Topic = {
  slug: "pipes-and-cisterns",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const [a, b] = pick(SUM_PAIRS), T = (a * b) / (a + b);
        return mcq("pipe.two_in", T, [(a + b) / 2, a + b, b - a], hours, `Pipe A can fill a tank in ${a} hours and pipe B can fill it in ${b} hours. If both are opened together, how long will they take to fill the tank?`, `Capacity = LCM(${a}, ${b}) = ${lcm(a, b)} units. A fills ${lcm(a, b) / a}, B fills ${lcm(a, b) / b} units/hour. Time = ${lcm(a, b)} / ${lcm(a, b) / a + lcm(a, b) / b} = ${fmt(T)} hours.`, ["Two inlets"], "Together = ab/(a + b)."); },
      () => { const [a, b] = pick(DIFF_PAIRS), T = (a * b) / (b - a);
        return mcq("pipe.in_out", T, [(a * b) / (a + b), b - a, a + b], hours, `A pipe can fill a tank in ${a} hours and an outlet can empty the full tank in ${b} hours. If both are opened together on an empty tank, how long will it take to fill?`, `Capacity = ${lcm(a, b)} units. Net = ${lcm(a, b) / a} − ${lcm(a, b) / b} = ${lcm(a, b) / a - lcm(a, b) / b} units/hour. Time = ${fmt(T)} hours.`, ["Inlet and outlet"], "Time = ab/(b − a)."); },
    ],
    INTERMEDIATE: [
      () => { const [a, t] = pick(DIFF_PAIRS), L = (a * t) / (t - a);
        return mcq("pipe.leak", L, [t - a, a + t, (a * t) / (a + t)], hours, `A pipe can fill a tank in ${a} hours. Because of a leak at the bottom, it takes ${t} hours to fill. How long will the leak take to empty the full tank?`, `Leak rate = 1/${a} − 1/${t} = ${fmt(t - a)}/${a * t}. Time = ${a * t}/${t - a} = ${fmt(L)} hours.`, ["Leaks"]); },
      () => { const [a, b, c] = pick([[10, 12, 15], [6, 12, 12], [12, 15, 20], [4, 6, 12], [6, 10, 15], [20, 30, 60], [8, 12, 24], [15, 20, 30], [3, 6, 6], [12, 24, 24]]); const T = 1 / (1 / a + 1 / b + 1 / c);
        return mcq("pipe.three", T, [(a + b + c) / 3, T + 2, c - T], hours, `Three pipes A, B and C can fill a tank in ${a}, ${b} and ${c} hours respectively. If all three are opened together, how long will it take to fill the tank?`, `Capacity = ${lcm(lcm(a, b), c)} units. Rates ${[a, b, c].map((x) => lcm(lcm(a, b), c) / x).join(" + ")} = ${lcm(lcm(a, b), c) / T} units/hour. Time = ${fmt(T)} hours.`, ["Three pipes"]); },
      () => { const [a, b, c] = pick([[10, 15, 12], [12, 15, 20], [6, 8, 12], [10, 12, 15], [8, 12, 16], [12, 18, 24], [5, 10, 6], [20, 30, 24]]); const net = 1 / a + 1 / b - 1 / c; const T = 1 / net;
        if (!Number.isInteger(Math.round(T * 100) / 100 * 4)) return pipes.gens.INTERMEDIATE[1]();
        return mcq("pipe.two_in_one_out", T, [1 / (1 / a + 1 / b + 1 / c), (a * b) / (a + b), T + 4], hours, `Pipes A and B can fill a tank in ${a} and ${b} hours, while pipe C can empty the full tank in ${c} hours. If all three are opened together on an empty tank, how long will it take to fill?`, `Capacity = ${lcm(lcm(a, b), c)}. Net rate = ${lcm(lcm(a, b), c) / a} + ${lcm(lcm(a, b), c) / b} − ${lcm(lcm(a, b), c) / c} = ${fmt(lcm(lcm(a, b), c) * net)} units/hour. Time = ${fmt(T)} hours.`, ["Inlet and outlet"]); },
      () => { const [T, a] = pick(DIFF_PAIRS), b = (T * a) / (a - T);
        return mcq("pipe.find_b", b, [a - T, a + T, (T * a) / (a + T)], hours, `Pipes A and B together can fill a tank in ${T} hours. Pipe A alone can fill it in ${a} hours. How long will pipe B alone take to fill it?`, `B's rate = 1/${T} − 1/${a} = ${a - T}/${T * a}. B alone = ${fmt(b)} hours.`, ["Finding one pipe"]); },
    ],
    HARD: [
      () => { const [a, b] = pick([[20, 30], [12, 18], [10, 15], [15, 30], [12, 24], [20, 60], [24, 36], [18, 27]]); const C = lcm(a, b), ra = C / a, rb = C / b; const k = int(1, Math.floor(C / (ra + rb)) - 1); const rest = (C - k * (ra + rb)) / rb;
        if (!Number.isInteger(rest * 4)) return pipes.gens.HARD[0]();
        return mcq("pipe.close_after", rest, [b - k, rest + k, (C - k * ra) / rb], hours, `Pipes A and B can fill a tank in ${a} and ${b} hours respectively. Both are opened together, and A is closed after ${k} hours. How much longer will B take to fill the tank?`, `Capacity = ${C} units; A = ${ra}, B = ${rb} units/hour. In ${k} hours: ${k * (ra + rb)} units. Remaining ${C - k * (ra + rb)} units at ${rb}/hour = ${fmt(rest)} hours.`, ["Pipes closed part-way"]); },
      () => { const [a, b] = pick(DIFF_PAIRS), part = pick([2, 3, 4]); const T = ((a * b) / (b - a)) * (1 - 1 / part);
        if (!Number.isInteger(T * 4)) return pipes.gens.HARD[0]();
        return mcq("pipe.partial", T, [(a * b) / (b - a), (a * b) / (b - a) / part, T + a], hours, `A tank is 1/${part} full. An inlet that can fill the empty tank in ${a} hours and an outlet that can empty the full tank in ${b} hours are both opened. How long will it take to fill the tank completely?`, `Net rate = 1/${a} − 1/${b} = 1/${fmt((a * b) / (b - a))} per hour. Remaining ${part - 1}/${part} of the tank takes ${fmt(T)} hours.`, ["Partly full tank"]); },
    ],
  },
};

const S18 = [36, 45, 54, 63, 72, 81, 90, 108];
export const trains: Topic = {
  slug: "trains",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const v = pick(S18), msv = (v * 5) / 18, t = int(6, 20);
        return mcq("train.pole", t, [(t * msv) / v, t + 4, t * 2], secs, `A train ${fmt(msv * t)} m long is running at ${v} km/h. How long will it take to pass a telegraph pole?`, `${v} km/h = ${v} × 5/18 = ${fmt(msv)} m/s. Time = ${fmt(msv * t)} / ${fmt(msv)} = ${t} seconds.`, ["Crossing a pole"], "×5/18 converts km/h to m/s."); },
      () => { const v = pick([...S18, 18, 27, 126, 144]);
        return mcq("train.convert", (v * 5) / 18, [(v * 18) / 5, v / 3.6 + 5, v / 2], ms, `Express a speed of ${v} km/h in metres per second.`, `${v} × 5/18 = ${fmt((v * 5) / 18)} m/s.`, ["Unit conversion"]); },
    ],
    INTERMEDIATE: [
      () => { const v = pick(S18), msv = (v * 5) / 18, L = 10 * int(10, 30), t = int(Math.ceil(L / msv) + 5, Math.ceil(L / msv) + 30); const P = msv * t - L;
        return mcq("train.platform", P, [msv * t, P + L / 2, msv * t + L], metres, `A train ${L} m long running at ${v} km/h crosses a platform in ${t} seconds. Find the length of the platform.`, `Speed = ${fmt(msv)} m/s. Distance = ${fmt(msv)} × ${t} = ${fmt(msv * t)} m. Platform = ${fmt(msv * t)} − ${L} = ${fmt(P)} m.`, ["Crossing a platform"]); },
      () => { const v1 = 5 * int(6, 14), v2 = 5 * int(6, 14); const rel = ((v1 + v2) * 5) / 18; const t = int(6, 20); const tot = rel * t; if (!Number.isInteger(tot)) return trains.gens.INTERMEDIATE[0](); const L1 = 10 * int(5, Math.max(6, Math.floor(tot / 10) - 5)); const L2 = tot - L1; if (L2 <= 30) return trains.gens.INTERMEDIATE[0]();
        return mcq("train.opposite", t, [tot / ((Math.abs(v1 - v2) || 5) * 5 / 18), t + 3, t * 2], secs, `Two trains ${L1} m and ${fmt(L2)} m long are running on parallel tracks in opposite directions at ${v1} km/h and ${v2} km/h. How long will they take to cross each other completely?`, `Relative speed = ${v1 + v2} km/h = ${fmt(rel)} m/s. Distance = ${fmt(tot)} m. Time = ${t} seconds.`, ["Two trains"], "Opposite directions: add speeds."); },
      () => { const v2 = 6 * int(5, 12), d = 18 * int(1, 2), v1 = v2 + d; const rel = (d * 5) / 18; const t = int(10, 40); const tot = rel * t; const L1 = 10 * int(5, Math.max(6, Math.floor(tot / 10) - 5)); const L2 = tot - L1; if (L2 <= 30) return trains.gens.INTERMEDIATE[1]();
        return mcq("train.same", t, [tot / (((v1 + v2) * 5) / 18), t + 5, t / 2], secs, `Two trains ${L1} m and ${fmt(L2)} m long are running in the same direction at ${v1} km/h and ${v2} km/h. How long will the faster train take to pass the slower one completely?`, `Relative speed = ${v1} − ${v2} = ${d} km/h = ${fmt(rel)} m/s. Distance = ${fmt(tot)} m. Time = ${t} seconds.`, ["Two trains"], "Same direction: subtract speeds."); },
    ],
    HARD: [
      () => { const msv = pick([10, 12, 15, 18, 20, 25]), t1 = int(8, 20), dt = int(8, 25); const L = msv * t1, P = msv * dt;
        return mcq("train.pole_platform", L, [P, msv * (t1 + dt), L + P], metres, `A train passes a pole in ${t1} seconds and a ${P} m long platform in ${t1 + dt} seconds. Find the length of the train.`, `The extra ${dt} seconds cover the platform: speed = ${P}/${dt} = ${msv} m/s. Length = ${msv} × ${t1} = ${L} m.`, ["Pole and platform"]); },
      () => { const man = pick([3, 4, 5, 6, 9]), rel = pick([36, 45, 54, 63, 72]), v = rel + man, t = int(8, 20), L = ((rel * 5) / 18) * t;
        return mcq("train.passes_man", v, [rel, rel - man, v + man], kmh, `A train ${fmt(L)} m long passes a man walking at ${man} km/h in the same direction in ${t} seconds. Find the speed of the train.`, `Relative speed = ${fmt(L)}/${t} = ${fmt((rel * 5) / 18)} m/s = ${rel} km/h. Train = ${rel} + ${man} = ${v} km/h.`, ["Train and person"]); },
    ],
  },
};

export const boats: Topic = {
  slug: "boats-and-streams",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const b = int(8, 25), s = int(1, Math.min(6, b - 2)), up = pick([true, false]);
        return mcq(up ? "boat.up" : "boat.down", up ? b - s : b + s, [up ? b + s : b - s, b, s], kmh, `A boat's speed in still water is ${b} km/h and the speed of the stream is ${s} km/h. Find the boat's ${up ? "upstream" : "downstream"} speed.`, `${up ? "Upstream = b − s" : "Downstream = b + s"} = ${up ? b - s : b + s} km/h.`, ["Basics"]); },
      () => { const b = int(8, 25), s = int(1, Math.min(7, b - 2)), D = b + s, U = b - s, askB = pick([true, false]);
        return mcq(askB ? "boat.find_b" : "boat.find_s", askB ? b : s, askB ? [s, D - U, D] : [b, D - U, U], kmh, `A boat's downstream speed is ${D} km/h and its upstream speed is ${U} km/h. Find the speed of ${askB ? "the boat in still water" : "the stream"}.`, `${askB ? `b = (${D} + ${U})/2 = ${b}` : `s = (${D} − ${U})/2 = ${s}`} km/h.`, ["Basics"], "Boat = half-sum, stream = half-difference."); },
    ],
    INTERMEDIATE: [
      () => { const b = int(8, 20), s = int(1, Math.min(6, b - 2)), t1 = int(2, 5), t2 = int(2, 5);
        return mcq("boat.stream_from_dist", s, [b, (b + s) - (b - s), s + 1], kmh, `A boat goes ${(b + s) * t1} km downstream in ${t1} hours and ${(b - s) * t2} km upstream in ${t2} hours. Find the speed of the stream.`, `Downstream = ${b + s} km/h, upstream = ${b - s} km/h. Stream = (${b + s} − ${b - s})/2 = ${s} km/h.`, ["Distance and time"]); },
      () => { const b = int(6, 15), s = int(1, Math.min(5, b - 2)), t = int(2, 6), d = (b - s) * t;
        return mcq("boat.time_up", t, [d / (b + s), d / b, t + 1], hours, `A man can row at ${b} km/h in still water. If the river flows at ${s} km/h, how long will he take to row ${d} km upstream?`, `Upstream speed = ${b} − ${s} = ${b - s} km/h. Time = ${d}/${b - s} = ${t} hours.`, ["Distance and time"]); },
    ],
    HARD: [
      () => { const [b, s, d] = pick([[12, 4, 32], [10, 2, 24], [15, 5, 40], [9, 3, 24], [14, 4, 45], [8, 2, 15], [11, 1, 30], [18, 6, 48], [10, 5, 30], [16, 4, 60], [7, 3, 20], [13, 3, 40]]); const T = d / (b + s) + d / (b - s);
        return mcq("boat.round_trip", s, [s + 1, s + 2, s - 1 || s + 3], kmh, `A boat whose speed in still water is ${b} km/h goes ${d} km downstream and comes back in a total of ${fmt(T)} hours. Find the speed of the stream.`, `${d}/(${b} + s) + ${d}/(${b} − s) = ${fmt(T)}. Trying s = ${s}: ${fmt(d / (b + s))} + ${fmt(d / (b - s))} = ${fmt(T)} hours.`, ["Round trip"]); },
      () => { const k = pick([2, 3]), s = int(1, 6), b = (s * (k + 1)) / (k - 1);
        return mcq("boat.time_ratio", b, [s * k, b + s, b * 2], kmh, `A man takes ${k === 2 ? "twice" : "three times"} as long to row a distance upstream as to row the same distance downstream. If the stream flows at ${s} km/h, find his speed in still water.`, `b + s = ${k}(b − s) ⇒ b = s(${k} + 1)/(${k} − 1) = ${fmt(b)} km/h.`, ["Time ratio"]); },
      () => { const b = int(6, 18), sp = int(1, Math.min(6, b - 2)), D = b + sp, U = b - sp, d0 = lcm(D, U) * int(1, 2), d = d0 === D ? 2 * d0 : d0;
        return mcq("boat.b_from_times", b, [sp, (D + U), b + 1], kmh, `A boat covers ${d} km upstream in ${fmt(d / U)} hours and the same distance downstream in ${fmt(d / D)} hours. Find the speed of the boat in still water.`, `Upstream = ${d}/${fmt(d / U)} = ${U} km/h, downstream = ${d}/${fmt(d / D)} = ${D} km/h. Boat = (${D} + ${U})/2 = ${b} km/h.`, ["Distance and time"]); },
    ],
  },
};

export const mixtures: Topic = {
  slug: "mixtures-and-alligations",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const c = 5 * int(4, 20), d = c + 5 * int(2, 10), m = c + 5 * int(1, (d - c) / 5 - 1); const r = ratioStr(d - m, m - c);
        return choice("mix.ratio", r, [ratioStr(m - c, d - m), ratioStr(c, d), ratioStr(d - c, m - c)], `In what ratio must rice at ₹${c}/kg be mixed with rice at ₹${d}/kg to get a mixture worth ₹${m}/kg?`, `Cheaper : Dearer = (${d} − ${m}) : (${m} − ${c}) = ${r}.`, ["Rule of alligation"], undefined, ratioFiller); },
      () => { const q1 = 5 * int(1, 8), q2 = 5 * int(1, 8), c = 5 * int(4, 20), d = c + 5 * int(1, 10), m = (q1 * c + q2 * d) / (q1 + q2);
        return mcq("mix.mean", m, [(c + d) / 2 === m ? m + 2 : (c + d) / 2, m + 3, m - 3], rupees, `${q1} kg of sugar costing ₹${c}/kg is mixed with ${q2} kg costing ₹${d}/kg. Find the cost price of the mixture per kg.`, `Total cost = ${q1 * c} + ${q2 * d} = ${q1 * c + q2 * d}. Weight = ${q1 + q2} kg. Mean = ₹${fmt(m)}/kg.`, ["Mean price"]); },
    ],
    INTERMEDIATE: [
      () => { const p = 5 * int(6, 16), m = 2 * int(Math.ceil(p / 4), Math.floor(p / 2) - 1) ; if (m >= p || m <= 0) return mixtures.gens.EASY[0](); const r = ratioStr(p - m, m);
        return choice("mix.water", r, [ratioStr(m, p - m), ratioStr(p - m, p), ratioStr(m, p)], `In what ratio must water be mixed with milk costing ₹${p} per litre to get a mixture worth ₹${m} per litre?`, `Water costs ₹0. Water : Milk = (${p} − ${m}) : (${m} − 0) = ${r}.`, ["Water mixed"], undefined, ratioFiller); },
      () => { const c = 5 * int(4, 12), d = c + 5 * int(2, 8), m = c + 5 * int(1, (d - c) / 5 - 1), Q = 5 * int(2, 12); const x = (Q * (d - m)) / (m - c);
        if (!Number.isInteger(x * 2)) return mixtures.gens.INTERMEDIATE[0]();
        return mcq("mix.quantity", x, [(Q * (m - c)) / (d - m), Q, x + 5], unit("kg"), `How many kg of wheat at ₹${c}/kg must be mixed with ${Q} kg of wheat at ₹${d}/kg so that the mixture is worth ₹${m}/kg?`, `Cheaper : Dearer = (${d} − ${m}) : (${m} − ${c}) = ${ratioStr(d - m, m - c)}. Cheaper = ${Q} × ${d - m}/${m - c} = ${fmt(x)} kg.`, ["Rule of alligation"]); },
    ],
    HARD: [
      () => { const [V, x] = pick([[80, 8], [40, 4], [100, 10], [60, 6], [50, 5], [100, 20], [80, 16], [40, 8], [200, 20], [120, 12]]); const n = pick([2, 3]); const left = V * (1 - x / V) ** n;
        return mcq("mix.replace", left, [V - n * x, V * (1 - x / V), left - x], litres, `A vessel contains ${V} litres of milk. ${x} litres are taken out and replaced with water. This operation is performed ${n === 2 ? "twice" : "three times"} in all. How much milk is now in the vessel?`, `Milk left = ${V} × (1 − ${x}/${V})^${n} = ${fmt(left)} litres.`, ["Replacement"], "Pure left = V(1 − x/V)ⁿ."); },
      () => { const g = pick([10, 20, 25, 12.5, 50, 40, 15]); const r = ratioStr(g * 2, 200);
        return choice("mix.profit", r, [ratioStr(200, g * 2), ratioStr(g * 2, 200 + g * 2), ratioStr(100, 100 + g)], `A milkman buys milk at a certain price per litre, mixes it with water (which costs nothing) and sells the mixture at the same cost price per litre, making a profit of ${fmt(g)}%. In what ratio has he mixed water and milk?`, `Profit comes only from the water. Water : Milk = ${fmt(g)} : 100 = ${r}.`, ["Profit from mixing"], undefined, ratioFiller); },
      () => { const V = pick([40, 50, 60, 80, 90, 100, 120, 160, 180, 200]), x = pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20].filter((k) => k < V / 2)); const milk = (V - x) ** 2, water = V * V - milk;
        return mcq("mix.replace_find_x", x, [x * 2, V / 10 === x ? x + 1 : V / 10, x + 2], litres, `A vessel is full of ${V} litres of pure milk. Some milk is taken out and replaced with water, and the same quantity is again taken out and replaced with water. The ratio of milk to water is now ${ratioStr(milk, water)}. How many litres were taken out each time?`, `Milk fraction = (1 − x/${V})² = ${milk}/${V * V} ⇒ 1 − x/${V} = ${V - x}/${V} ⇒ x = ${x} litres.`, ["Replacement"]); },
    ],
  },
};
