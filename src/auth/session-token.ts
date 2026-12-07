import { randomBytes } from "crypto";

export function generateSessionToken(_userId: string): string {
  return randomBytes(32).toString("base64url");
}
