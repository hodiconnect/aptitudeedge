import "server-only";
import { randomInt } from "node:crypto";
import { requireUser } from "./auth";

export const requireAdmin = () => requireUser(["SUPER_ADMIN", "PLACEMENT_ADMIN"]);
export const requireSuper = () => requireUser(["SUPER_ADMIN"]);

const ALPH = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
/** Readable temporary password; users must change it on first login. */
export function tempPassword() {
  let s = "";
  for (let i = 0; i < 10; i++) s += ALPH[randomInt(ALPH.length)];
  return s + randomInt(10); // ensure at least one digit
}
