import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { getDb } from "../../../lib/db";
import { getSessionCookieName, signSessionToken } from "../../../lib/auth";
import { validateApiKey } from "../../../lib/api-key";

export async function POST(request) {
  const unauthorizedResponse = validateApiKey(request);
  if (unauthorizedResponse) {
    return unauthorizedResponse;
  }

  try {
    const data = await request.json();
    const brukernavn = String(data?.brukernavn || "").trim();
    const passord = String(data?.passord || "");

    const db = getDb();
    const [rows] = await db.execute("SELECT id, brukernavn, passord FROM brukere WHERE brukernavn = ?", [brukernavn]);

    const bruker = rows[0];
    if (!bruker) {
      return NextResponse.json({ melding: "Feil brukernavn eller passord", success: false }, { status: 401 });
    }

    const passwordMatches = await bcrypt.compare(passord, bruker.passord);
    if (!passwordMatches) {
      return NextResponse.json({ melding: "Feil brukernavn eller passord", success: false }, { status: 401 });
    }

    const token = signSessionToken({ id: bruker.id, brukernavn: bruker.brukernavn });
    const response = NextResponse.json({ melding: "Logget inn!", success: true });

    response.cookies.set({
      name: getSessionCookieName(),
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7
    });

    return response;
  } catch {
    return NextResponse.json({ melding: "Innlogging feilet", success: false }, { status: 500 });
  }
}
