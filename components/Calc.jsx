export default function Calc({ fraver, setFravert, timer, setTimer }) {
  return (
    <>
      <input
        className="fraver-inp"
        type="number"
        value={fraver}
        onChange={(event) => setFravert(event.target.value)}
        placeholder="Timer borte"
      />
      <br />
      <input
        className="fraver-inp"
        type="number"
        value={timer}
        onChange={(event) => setTimer(event.target.value)}
        placeholder="Timer i faget"
      />
    </>
  );
}
