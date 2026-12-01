import React, { useCallback, useEffect, useRef, useState } from "react";
import { formatDate } from "../content";
import "./HangingAlbum.css";

// Position each suspension point on the same quadratic curve as the rope.
function suspensionStyle(i, selected, count) {
  const depth = Math.abs(i - selected);
  const front = 25 + 50 * selected / Math.max(1, count - 1);
  const remaining = i < selected ? selected : count - 1 - selected;
  const reach = i < selected ? 8 - front : 92 - front;
  const x = depth ? front + reach * Math.pow(depth / remaining, .76) : front;
  const t = x / 100;
  const ropeY = 4 + 32 * t - 12 * t * t;
  return {
    left: x + "%",
    top: ropeY + "%",
    width: (depth ? Math.max(18, 38 - depth * 4) : 47) + "%",
    height: (depth ? Math.max(38, 66 - depth * 6) : 73) + "%",
    "--turn": (depth ? Math.sign(i - selected) * Math.min(24, 9 + depth * 4) : 0) + "deg",
    zIndex: count - depth,
  };
}

export default function HangingAlbum({ collection, id }) {
  const { cards, title, introduction } = collection;
  const rig = useRef(null);
  const start = useRef(null);
  const selected = useRef(0);
  const [index, setIndex] = useState(0);
  const step = useCallback(
    (delta) => {
      const next = selected.current + delta;
      if (next < 0 || next >= cards.length) return false;
      selected.current = next;
      setIndex(next);
      return true;
    },
    [cards.length],
  );

  useEffect(() => {
    const surface = rig.current;
    let lastInput = -Infinity;
    let lastDirection = 0;
    let consumed = false;
    let distance = 0;
    function wheel(event) {
      if (event.ctrlKey) return;
      const movement =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      if (!movement) return;
      const now = performance.now();
      const direction = Math.sign(movement);
      if (now - lastInput > 160 || direction !== lastDirection) {
        consumed = false;
        distance = 0;
      }
      lastInput = now;
      lastDirection = direction;
      if (
        !consumed &&
        (selected.current + direction < 0 ||
          selected.current + direction >= cards.length)
      )
        return;
      event.preventDefault();
      distance +=
        Math.abs(movement) *
        (event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? surface.clientHeight
            : 1);
      if (!consumed && distance >= 12) consumed = step(direction);
    }
    surface.addEventListener("wheel", wheel, { passive: false });
    return () => surface.removeEventListener("wheel", wheel);
  }, [cards.length, step]);

  function endDrag(event) {
    if (!start.current) return;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  }
  const current = cards[index];
  return (
    <section id={id} className="album" aria-labelledby={id + "-title"}>
      <div className="album-stage">
        <header className="album-intro">
          <h2 id={id + "-title"}>{title}</h2>
          <p>{introduction}</p>
        </header>
        <div
          className="rig"
          ref={rig}
          tabIndex={0}
          role="region"
          aria-label={title + " photo album"}
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            start.current = { x: event.clientX, y: event.clientY };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerUp={endDrag}
          onPointerCancel={() => {
            start.current = null;
          }}
          onKeyDown={(event) => {
            if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
              event.preventDefault();
              step(event.key === "ArrowRight" ? 1 : -1);
            }
          }}
        >
          <svg className="rail" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 4 Q50 20 100 24" fill="none" stroke="#987447" strokeWidth="4" vectorEffect="non-scaling-stroke" />
            <path d="M0 4 Q50 20 100 24" fill="none" stroke="#dec39a" strokeWidth="2" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
          </svg>
          {cards.map((card, i) => (
            <figure
              key={card.image}
              className="hanging-print"
              data-selected={i === index}
              style={suspensionStyle(i, index, cards.length)}
            >
              <div className="strings" aria-hidden="true" />
              <div className="paper">
                <img
                  draggable={false}
                  src={"/photos/" + card.image + ".jpg"}
                  alt={card.alt}
                />
              </div>
            </figure>
          ))}
        </div>
        <div className="album-note">
          <div key={current.image} className="caption" aria-live="polite">
            <h3>{current.title}</h3>
            {current.date && (
              <time dateTime={current.date}>
                {formatDate(current.date)} · {current.time}
              </time>
            )}
            <p>{current.text}</p>
          </div>
          <nav aria-label={title + " controls"}>
            <button
              aria-label="Previous photo"
              disabled={index === 0}
              onClick={() => step(-1)}
            >
              ←
            </button>
            <span>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(cards.length).padStart(2, "0")}
            </span>
            <button
              aria-label="Next photo"
              disabled={index === cards.length - 1}
              onClick={() => step(1)}
            >
              →
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
}
