import { useState } from "react"

export default function Register() {
  const [brukernavn, setBrukernavn] = useState("")
  const [passord, setPassord] = useState("")

  async function handleRegister() {
    const res = await fetch("http://localhost:5000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": import.meta.env.VITE_API_KEY
      },
      body: JSON.stringify({ brukernavn, passord })
    })

    const data = await res.json()

    if (data.success) {
      alert("Bruker opprettet!")
    } else {
      alert(data.melding)
    }
  }

  return (
    <div>
      <h1>Registrer</h1>
      <input
        type="text"
        placeholder="Brukernavn"
        value={brukernavn}
        onChange={(e) => setBrukernavn(e.target.value)}
      />
      <input
        type="password"
        placeholder="Passord"
        value={passord}
        onChange={(e) => setPassord(e.target.value)}
      />
      <button onClick={handleRegister}>Registrer</button>
    </div>
  )
}