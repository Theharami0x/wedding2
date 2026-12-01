import React, { useState } from "react";
import { wedding, formatDate } from "../content";
import "./CurtainHero.css";

export default function CurtainHero({ onReveal }) {
  const [phase, setPhase] = useState("closed");
  function finish(event) {
    if (event.animationName !== "draw-right") return;
    setPhase("open");
    onReveal();
  }
  return (
    <section
      className="theatre"
      data-phase={phase}
      aria-label="Wedding invitation"
    >
      <img
        className="wedding-photo"
        fetchPriority="high"
        src="/photos/floral-mandap.jpg"
        alt="An empty garden mandap framed by blush roses, with two ivory ceremony chairs and a flower-lined aisle"
      />
      {phase === "open" && (
        <div className="hero-type">
          <p className="kicker">An evening in the garden</p>
          <h1>
            <span>{wedding.first}</span> <i>&amp;</i> <span>{wedding.second}</span>
          </h1>
          <p className="line">
            Join us under the evening sky for seven promises and a lifetime together.
          </p>
          <time dateTime={wedding.date}>{formatDate(wedding.date)} · {wedding.city}</time>
        </div>
      )}
      {phase !== "open" && (
        <button
          className="drapes"
          aria-label="Open invitation"
          onClick={() => setPhase("opening")}
        >
          <span className="fabric left" aria-hidden="true" />
          <span
            className="fabric right"
            aria-hidden="true"
            onAnimationEnd={finish}
          />
          <span className="seal">
            <span aria-hidden="true" className="flower">
              ❦
            </span>
            <span className="seal-title">
              A Garden
              <br />
              <i>Wedding</i>
            </span>
            <span className="open-label">Open invitation</span>
          </span>
        </button>
      )}
    </section>
  );
}
