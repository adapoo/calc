"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [brukernavn, setBrukernavn] = useState("");
  const [passord, setPassord] = useState("");

  async function handleLogin() {
    const headers = {
      "Content-Type": "application/json"
    };

    if (process.env.NEXT_PUBLIC_API_KEY) {
      headers["X-API-Key"] = process.env.NEXT_PUBLIC_API_KEY;
    }

    const res = await fetch("/api/login", {
      method: "POST",
      headers,
      body: JSON.stringify({ brukernavn, passord })
    });

    const data = await res.json();

    if (data.success) {
      router.push("/minside");
      router.refresh();
      return;
    }

    alert("Feil brukernavn eller passord");
  }

  return (
    <main>
      <h1>Login</h1>
      <input
        type="text"
        placeholder="Brukernavn"
        value={brukernavn}
        onChange={(event) => setBrukernavn(event.target.value)}
      />
      <input
        type="password"
        placeholder="Passord"
        value={passord}
        onChange={(event) => setPassord(event.target.value)}
      />
      <button onClick={handleLogin}>Logg inn</button>
      <p>
        Har du ikke en konto? <Link href="/register">Registrer deg</Link>
      </p>
    </main>
  );
}
