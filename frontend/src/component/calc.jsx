export default function Calc({ fraver, setFravert, timer, setTimer }) {
    return (
        <>
            <input
                className="fraver-inp"
                type="number"
                value={fraver}
                onChange={(e) => setFravert(e.target.value)}
                placeholder="Timer borte"
            />
            <br />
            <input
                className="fraver-inp"
                type="number"
                value={timer}
                onChange={(e) => setTimer(e.target.value)}
                placeholder="Timer i faget"
            />
        </>
    );
}