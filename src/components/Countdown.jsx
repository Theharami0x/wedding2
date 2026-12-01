import React, { useEffect, useState } from "react";
import { wedding } from "../content";
import "./Countdown.css";

export default function Countdown() {
  const target = Date.parse(
    wedding.date + "T" + wedding.localTime + ":00+05:30",
  );
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const total = Math.max(0, Math.floor((target - now) / 1000));
  const values = [
    Math.floor(total / 86400),
    Math.floor(total / 3600) % 24,
    Math.floor(total / 60) % 60,
    total % 60,
  ];
  return (
    <section className="countdown" aria-label="Wedding countdown">
      <h2>{total ? "Counting down to the pheras" : "Our wedding day has arrived"}</h2>
      <div role="timer">
        {["Days", "Hours", "Minutes", "Seconds"].map((unit, index) => (
          <span key={unit}>
            <strong>{String(values[index]).padStart(2, "0")}</strong>
            <small>{unit}</small>
          </span>
        ))}
      </div>
    </section>
  );
}
