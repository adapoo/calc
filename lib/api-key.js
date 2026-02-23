import { NextResponse } from "next/server";

export function validateApiKey(request) {
  if (!process.env.API_KEY) {
    return null;
  }

  if (request.headers.get("x-api-key") !== process.env.API_KEY) {
    return NextResponse.json({ melding: "Ikke autorisert" }, { status: 401 });
  }

  return null;
}
