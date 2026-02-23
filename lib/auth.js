import jwt from "jsonwebtoken";

const SESSION_COOKIE = "session";

function getJwtSecret() {
  return process.env.JWT_SECRET || "dev-secret-change-me";
}

export function signSessionToken(payload) {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: "7d" });
}

export function verifySessionToken(token) {
  try {
    return jwt.verify(token, getJwtSecret());
  } catch {
    return null;
  }
}

export function getSessionCookieName() {
  return SESSION_COOKIE;
}
