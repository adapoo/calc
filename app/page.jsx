"use client";

import { useMemo, useState } from "react";
import Calc from "../components/Calc";

export default function HomePage() {
  const [fraver, setFravert] = useState("");
  const [timer, setTimer] = useState("");

  const prosent = useMemo(() => {
    if (fraver === "" || timer === "" || Number(timer) === 0) {
      return null;
    }
    return ((Number(fraver) / Number(timer)) * 100).toFixed(1);
  }, [fraver, timer]);

  return (
    <main className="hjem-side">
      <h1 className="hejm-h1">Fraværlator</h1>
      <p>Den mest avanserte fraværskalkulatoren du finner</p>
      <Calc fraver={fraver} setFravert={setFravert} timer={timer} setTimer={setTimer} />
      {prosent !== null && <p>Fravær: {prosent}%</p>}
    </main>
  );
}
