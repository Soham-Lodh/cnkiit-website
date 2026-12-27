import { Asterisk } from "lucide-react";

const words = ["Build", "Design", "Compete", "Ship", "Repeat"];

// Two equal rows scroll in a loop so the strip never jumps. Decorative only.
function Row() {
  return (
    <div className="tickerRow">
      {words.map((word) => (
        <span key={word}>
          {word}
          <Asterisk aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="tickerTrack">
        <Row />
        <Row />
      </div>
    </div>
  );
}
