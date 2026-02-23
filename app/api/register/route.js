import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { getDb } from "../../../lib/db";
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

    if (!brukernavn || !passord) {
      return NextResponse.json({ melding: "Brukernavn og passord er påkrevd", success: false }, { status: 400 });
    }

    const db = getDb();
    const [rows] = await db.execute("SELECT id FROM brukere WHERE brukernavn = ?", [brukernavn]);

    if (rows.length > 0) {
      return NextResponse.json({ melding: "Brukernavn er tatt", success: false }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(passord, 10);
    await db.execute("INSERT INTO brukere (brukernavn, passord) VALUES (?, ?)", [brukernavn, hashedPassword]);

    return NextResponse.json({ melding: "Bruker opprettet!", success: true });
  } catch {
    return NextResponse.json({ melding: "Kunne ikke registrere bruker", success: false }, { status: 500 });
  }
}
