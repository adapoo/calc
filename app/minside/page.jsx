import { cookies } from "next/headers";
import { verifySessionToken } from "../../lib/auth";

export default async function MinSidePage() {
  const token = (await cookies()).get("session")?.value;
  const session = token ? verifySessionToken(token) : null;

  return (
    <main>
      <h1>Min side</h1>
      {session ? <p>Innlogget som: {session.brukernavn}</p> : <p>Du er ikke logget inn.</p>}
    </main>
  );
}
