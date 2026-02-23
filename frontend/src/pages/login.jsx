import { useState } from "react"
import { Link } from "react-router-dom"

export default function Login({ setLoggedIn }) {
  const [brukernavn, setBrukernavn] = useState("")
  const [passord, setPassord] = useState("")

  async function handleLogin() {
    const res = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": import.meta.env.VITE_API_KEY
      },
      body: JSON.stringify({ brukernavn, passord })
    })
    const data = await res.json()
    if (data.success) {
      setLoggedIn(true)
    } else {
      alert("Feil brukernavn eller passord")
    }
  }

  return (
    <div>
      <h1>Login</h1>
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
      <button onClick={handleLogin}>Logg inn</button>
      <p>Har du ikke en konto? <Link to="/register">Registrer deg</Link></p>
    </div>
  )
}