import { type Topic, mcq, pick, int, fmt, unit, gcd } from "./core";

const clock = (m: number) => { const h = 7 + Math.floor(m / 60), mm = m % 60; return `${h > 12 ? h - 12 : h}:${String(mm).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`; };
export { clock };

export const tsd: Topic = {
  slug: "time-speed-and-distance",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const x = 18 * int(1, 8), c = (x * 5) / 18;
        return mcq("tsd.kmh2ms", c, [(x * 18) / 5, c + 5, x / 3], unit("m/s"), `Convert ${x} km/h into metres per second.`, `Multiply by 5/18: ${x} × 5/18 = ${fmt(c)} m/s.`, ["Unit conversion"], "Every 18 km/h = 5 m/s."); },
      () => { const s = 5 * int(2, 10), c = (s * 18) / 5;
        return mcq("tsd.ms2kmh", c, [(s * 5) / 18, c - 18, c + 18], unit("km/h"), `A sprinter runs at ${s} m/s. Express this speed in km/h.`, `Multiply by 18/5: ${s} × 18/5 = ${fmt(c)} km/h.`, ["Unit conversion"]); },
      () => { const s = pick([30, 40, 45, 50, 60, 72, 80]), t = int(2, 6), c = s * t;
        return mcq("tsd.dist", c, [s + t, c + s, c - s], unit("km"), `A car moves at ${s} km/h for ${t} hours. What distance does it cover?`, `Distance = Speed × Time = ${s} × ${t} = ${c} km.`, ["Basic DST"]); },
      () => { const m = pick([20, 30, 40, 45, 50, 90]), s = pick([12, 15, 20, 24, 30, 36, 40, 45, 48, 60].filter((v) => Number.isInteger((v * m) / 6))), d = (s * m) / 60; // d always has at most one decimal, so the text is exact
        return mcq("tsd.speed_min", s, [s * 1.5, s / 2, (d * 60) / (m + 10), s + 6], unit("km/h"), `A cyclist covers ${fmt(d)} km in ${m} minutes. Find the speed in km/h.`, `Time = ${m}/60 h. Speed = ${fmt(d)} ÷ (${m}/60) = ${s} km/h.`, ["Basic DST"]); },
      () => { const s = pick([40, 50, 60, 75, 80]), t = pick([1.5, 2.5, 3, 3.5, 4]), d = s * t;
        return mcq("tsd.time", t, [t + 0.5, t - 0.5, d / (s + 10)], unit("hours"), `How long will a bus moving at ${s} km/h take to cover ${fmt(d)} km?`, `Time = Distance ÷ Speed = ${fmt(d)} ÷ ${s} = ${fmt(t)} hours.`, ["Basic DST"]); },
      () => { const x = 18 * int(2, 6), t = int(10, 40), c = ((x * 5) / 18) * t;
        return mcq("tsd.metres_in_sec", c, [x * t, c * 2, c / 2], unit("m"), `A scooter travels at ${x} km/h. How many metres does it cover in ${t} seconds?`, `${x} km/h = ${fmt((x * 5) / 18)} m/s. Distance = ${fmt((x * 5) / 18)} × ${t} = ${fmt(c)} m.`, ["Unit conversion", "Basic DST"]); },
    ],
    INTERMEDIATE: [
      () => { const [a, b] = pick([[40, 60], [30, 60], [20, 30], [60, 90], [36, 45], [12, 24], [10, 15], [45, 90], [30, 45], [40, 120], [24, 40], [60, 84]]); const c = (2 * a * b) / (a + b);
        return mcq("tsd.avg_round", c, [(a + b) / 2, c + 2, c - 3], unit("km/h"), `A man travels from A to B at ${a} km/h and returns at ${b} km/h. Find his average speed for the round trip.`, `Equal distances: average = 2ab/(a + b) = 2 × ${a} × ${b} / ${a + b} = ${fmt(c)} km/h.`, ["Average speed"], "Never take the simple average for equal distances."); },
      () => { const s1 = pick([35, 40, 45, 50, 55, 60]), s2 = pick([45, 50, 60, 65, 70, 75]), t = int(2, 5), gap = (s1 + s2) * t;
        return mcq("tsd.meet", t, [gap / Math.abs(s2 - s1 || 1), t + 1, gap / s2], unit("hours"), `Two cars start at the same time from towns ${gap} km apart and drive towards each other at ${s1} km/h and ${s2} km/h. After how many hours do they meet?`, `Opposite directions: relative speed = ${s1} + ${s2} = ${s1 + s2} km/h. Time = ${gap} ÷ ${s1 + s2} = ${t} h.`, ["Relative speed"]); },
      () => { const b = int(3, 7), a = b - 1, late = pick([10, 12, 15, 20, 24, 30]), c = late * a;
        return mcq("tsd.usual_time", c, [late * b, late * 2, c + late], unit("minutes"), `Walking at ${a}/${b} of his usual speed, a man reaches his office ${late} minutes late. Find his usual time.`, `Time becomes ${b}/${a} of usual, so the extra time is T/${a} = ${late}. T = ${c} min.`, ["Speed–time ratio"], "Usual time = late × a/(b − a)."); },
      () => { const vt = pick([6, 8, 10, 12]), diff = pick([2, 3, 4]), gapKm = pick([1, 1.5, 2, 3]), t = (gapKm / diff) * 60;
        return mcq("tsd.catch_time", t, [(gapKm / (vt * 2 + diff)) * 60, t / 2, t + 15], unit("minutes"), `A thief running at ${vt} km/h is chased by a policeman running at ${vt + diff} km/h. The thief has a ${fmt(gapKm)} km head start. In how many minutes is he caught?`, `Same direction: relative speed = ${diff} km/h. Time = ${fmt(gapKm)} ÷ ${diff} h = ${fmt(t)} minutes.`, ["Relative speed"]); },
      () => { const d1 = pick([60, 90, 120]), s1 = pick([30, 45, 60]), d2 = pick([80, 100, 150]), s2 = pick([40, 50]), T = d1 / s1 + d2 / s2, c = (d1 + d2) / T;
        return mcq("tsd.avg_two_legs", c, [(s1 + s2) / 2, (2 * s1 * s2) / (s1 + s2) + 3, c + 5], unit("km/h"), `A bus covers ${d1} km at ${s1} km/h and the next ${d2} km at ${s2} km/h. Find its average speed for the whole journey.`, `Total time = ${d1}/${s1} + ${d2}/${s2} = ${fmt(T)} h. Average = ${d1 + d2} ÷ ${fmt(T)} = ${fmt(c)} km/h.`, ["Average speed"]); },
      () => { const [s1, k] = pick([[40, 5], [40, 10], [50, 25], [60, 15], [45, 15], [30, 10], [60, 20], [48, 12]]); const s2 = s1 + k, d = (s1 * s2) / gcd(s1, s2), t1 = d / s1, t2 = d / s2;
        return mcq("tsd.new_time", t2, [t1, t1 - 1, (t1 * s2) / s1], unit("hours"), `A train covers ${d} km in ${fmt(t1)} hours. If its speed is increased by ${k} km/h, how long will the same journey take?`, `Original speed = ${d}/${fmt(t1)} = ${s1} km/h. New speed = ${s2} km/h. Time = ${d}/${s2} = ${fmt(t2)} h.`, ["Speed–time ratio"]); },
    ],
    HARD: [
      () => { const [s1, s2] = pick([[4, 5], [5, 6], [3, 4], [6, 8], [10, 12], [12, 15], [30, 40], [40, 50]]); const k = (s1 * s2) / (s2 - s1), tot = pick([6, 10, 12, 15, 20, 30]), late = int(2, tot - 2), early = tot - late, d = (k * tot) / 60;
        return mcq("tsd.late_early", d, [(k * Math.abs(late - early)) / 60, d * 2, d + 1], unit("km"), `Travelling at ${s1} km/h, a student reaches college ${late} minutes late. At ${s2} km/h he reaches ${early} minutes early. How far is the college?`, `Arrival times differ by ${late} + ${early} = ${tot} min. D/${s1} − D/${s2} = ${tot}/60 ⇒ D = ${fmt(k)} × ${tot}/60 = ${fmt(d)} km.`, ["Late and early"], "D = S₁S₂/(S₂ − S₁) × (late + early)."); },
      () => { const [ta, tb] = pick([[1, 4], [4, 9], [9, 16], [4, 25], [9, 25], [16, 25], [16, 9], [25, 4]]); const ra = Math.sqrt(tb), rb = Math.sqrt(ta), sa = ra * pick([6, 9, 12, 18]), sb = (sa * rb) / ra;
        return mcq("tsd.after_meet", sb, [(sa * ta) / tb, (sa * ra) / rb, sb + 6], unit("km/h"), `A and B start at the same time from P and Q towards each other. After meeting, A takes ${ta} h to reach Q and B takes ${tb} h to reach P. If A's speed is ${fmt(sa)} km/h, find B's speed.`, `S_A : S_B = √${tb} : √${ta} = ${ra} : ${rb}. S_B = ${fmt(sa)} × ${rb}/${ra} = ${fmt(sb)} km/h.`, ["Meeting problems"], "Speed ratio = square root of the inverse ratio of times after meeting."); },
      () => { const gap = pick([100, 150, 200, 250, 300]), vt = pick([8, 9, 10, 12]), diff = pick([1, 2, 3]), c = (gap * vt) / diff;
        return mcq("tsd.thief_dist", c, [(gap * (vt + diff)) / diff, gap * vt, c / 2], unit("m"), `A thief is spotted by a policeman ${gap} m away. The thief runs at ${vt} km/h and the policeman at ${vt + diff} km/h. How far will the thief have run when he is caught?`, `The policeman gains ${diff} km/h while the thief runs ${vt} km/h, so the thief covers ${vt}/${diff} × ${gap} = ${fmt(c)} m.`, ["Relative speed"]); },
      () => { const [s, k, D] = pick([[40, 10, 200], [50, 10, 300], [60, 20, 240], [30, 10, 120], [45, 15, 180], [40, 20, 240], [50, 25, 300], [60, 15, 300]]); const diffMin = (D / s - D / (s + k)) * 60;
        return mcq("tsd.orig_speed", s, [s + k, s - 5, s + 2 * k], unit("km/h"), `A car would take ${fmt(diffMin)} minutes less to cover ${D} km if its speed were ${k} km/h more. Find its original speed.`, `Check s = ${s}: ${D}/${s} = ${fmt(D / s)} h and ${D}/${s + k} = ${fmt(D / (s + k))} h, a difference of ${fmt(diffMin)} min.`, ["Speed–time ratio"], "Substitute the options into D/s − D/(s + k) rather than solving the quadratic."); },
      () => { const [a, b, D] = pick([[40, 60, 340], [50, 70, 410], [45, 75, 405], [60, 60, 360], [40, 50, 400], [50, 60, 380], [60, 75, 330], [45, 45, 315]]); const t = (D - a) / (a + b), minutes = Math.round((1 + t) * 60);
        const opts = [minutes, minutes + 30, minutes - 30, Math.round((D / (a + b)) * 60)].filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 4); while (opts.length < 4) opts.push(opts[opts.length - 1] + 15);
        const shuffled = opts.map((m) => ({ m, r: int(0, 1000) })).sort((x, y) => x.r - y.r).map((x) => x.m);
        return { kind: "tsd.meet_clock", text: `Towns P and Q are ${D} km apart. A leaves P at 7:00 AM at ${a} km/h towards Q. B leaves Q at 8:00 AM at ${b} km/h towards P. At what time do they meet?`, options: shuffled.map(clock), correctIndex: shuffled.indexOf(minutes),
          explanation: `By 8:00 AM A has covered ${a} km, leaving ${D - a} km. Relative speed = ${a + b} km/h, so they meet ${fmt(t)} h after 8:00 AM, at ${clock(minutes)}.`, tags: ["Meeting problems", "Relative speed"] }; },
    ],
  },
};
