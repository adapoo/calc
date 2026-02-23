import Calc from "../component/calc";
import { useState } from "react"

export default function Home() {
    const [fraver, setFravert] = useState("");
    const [timer, setTimer] = useState("");
    
    return (
        <div className="hjem-side">
          <h1 className="hejm-h1">Fraværlator</h1>
          <p>Den mest avanserte fraværskalkulatoren du finner</p>
          <Calc fraver={fraver} setFravert={setFravert} timer={timer} setTimer={setTimer} />
          {fraver !== "" && timer !== "" && timer != 0 && (
            <p>Fravær: {parseFloat(fraver / timer * 100).toFixed(1)}%</p>
          )}
        </div>
      );
}