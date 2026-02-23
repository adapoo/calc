import { NextResponse } from "next/server";
import { getDb } from "../../../../lib/db";
import { validateApiKey } from "../../../../lib/api-key";

export async function GET(request, { params }) {
  const unauthorizedResponse = validateApiKey(request);
  if (unauthorizedResponse) {
    return unauthorizedResponse;
  }

  try {
    const { brukernavn } = params;
    const db = getDb();
    const [rows] = await db.execute("SELECT id, brukernavn FROM brukere WHERE brukernavn = ?", [brukernavn]);

    const user = rows[0];
    if (!user) {
      return NextResponse.json({ melding: "Bruker ikke funnet" }, { status: 404 });
    }

    return NextResponse.json({ id: user.id, brukernavn: user.brukernavn });
  } catch {
    return NextResponse.json({ melding: "Kunne ikke hente bruker" }, { status: 500 });
  }
}