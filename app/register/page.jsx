"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [brukernavn, setBrukernavn] = useState("");
  const [passord, setPassord] = useState("");

  async function handleRegister() {
    const headers = {
      "Content-Type": "application/json"
    };

    if (process.env.NEXT_PUBLIC_API_KEY) {
      headers["X-API-Key"] = process.env.NEXT_PUBLIC_API_KEY;
    }

    const res = await fetch("/api/register", {
      method: "POST",
      headers,
      body: JSON.stringify({ brukernavn, passord })
    });

    const data = await res.json();

    if (data.success) {
      alert("Bruker opprettet!");
      return;
    }

    alert(data.melding || "Noe gikk galt");
  }

  return (
    <main>
      <h1>Registrer</h1>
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
      <button onClick={handleRegister}>Registrer</button>
    </main>
  );
}
