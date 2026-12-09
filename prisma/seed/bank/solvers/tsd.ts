// Independent solvers: read only the question text, solve by a different route (simulation,
// unit-by-unit reasoning, quadratic formula), return the expected option text.
import { nums, unit } from "../core";
import { clock } from "../q-tsd";

type S = (t: string) => string;
const n = nums;

export const tsdSolvers: Record<string, S> = {
  // 1 km = 1000 m, 1 h = 3600 s
  "tsd.kmh2ms": (t) => unit("m/s")((n(t)[0] * 1000) / 3600),
  "tsd.ms2kmh": (t) => unit("km/h")((n(t)[0] * 3600) / 1000),
  // simulate hour by hour
  "tsd.dist": (t) => { const [s, h] = n(t); let d = 0; for (let i = 0; i < h; i++) d += s; return unit("km")(d); },
  "tsd.speed_min": (t) => { const [d, m] = n(t); return unit("km/h")(d / (m / 60)); },
  "tsd.time": (t) => { const [s, d] = n(t); return unit("hours")(d / s); },
  "tsd.metres_in_sec": (t) => { const [x, sec] = n(t); return unit("m")((x * 1000 * sec) / 3600); },
  // total distance / total time with an arbitrary one-way distance of 360 km
  "tsd.avg_round": (t) => { const [a, b] = n(t); const D = 360; return unit("km/h")((2 * D) / (D / a + D / b)); },
  // step the gap down minute by minute
  "tsd.meet": (t) => { const [gap, a, b] = n(t); let g = gap, min = 0; while (g > 1e-6) { g -= (a + b) / 60; min++; } return unit("hours")(min / 60); },
  // let usual time T: distance = v*T = (a/b)v*(T+late)  =>  T = a*late/(b-a)
  "tsd.usual_time": (t) => { const [a, b, late] = n(t); return unit("minutes")((a * late) / (b - a)); },
  "tsd.catch_time": (t) => { const [vt, vp, gap] = n(t); return unit("minutes")((gap / (vp - vt)) * 60); },
  "tsd.avg_two_legs": (t) => { const [d1, s1, d2, s2] = n(t); return unit("km/h")((d1 + d2) / (d1 / s1 + d2 / s2)); },
  "tsd.new_time": (t) => { const [d, t1, k] = n(t); return unit("hours")(d / (d / t1 + k)); },
  // two equations: D/s1 = T + late, D/s2 = T - early
  "tsd.late_early": (t) => { const [s1, late, s2, early] = n(t); const D = ((late + early) / 60) / (1 / s1 - 1 / s2); return unit("km")(D); },
  // simulate: A covers x before meeting, B covers y; x = sA*T, y = sB*T, y = sA*ta, x = sB*tb  => sB^2 * tb = sA^2 * ta
  "tsd.after_meet": (t) => { const [ta, tb, sa] = n(t); return unit("km/h")(sa * Math.sqrt(ta / tb)); },
  "tsd.thief_dist": (t) => { const [gap, vt, vp] = n(t); const time = (gap / 1000) / (vp - vt); return unit("m")(vt * time * 1000); },
  // solve D/s - D/(s+k) = m/60  =>  s^2 + k s - 60kD/m = 0
  "tsd.orig_speed": (t) => { const [m, D, k] = n(t); const c = (60 * k * D) / m; return unit("km/h")((-k + Math.sqrt(k * k + 4 * c)) / 2); },
  // simulate minute by minute from 7:00
  "tsd.meet_clock": (t) => {
    const v = n(t); const D = v[0], a = v[3], b = v[6];
    let pa = 0, pb = 0, m = 0;
    while (pa + pb < D - 1e-6) { m++; pa += a / 60; if (m > 60) pb += b / 60; }
    return clock(m);
  },
};
