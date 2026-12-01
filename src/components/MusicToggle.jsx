import React, { useRef, useState } from "react";
import "./MusicToggle.css";

export default function MusicToggle() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  async function toggle() {
    const player = audio.current;
    if (!player.paused) {
      player.pause();
      return;
    }
    setError(false);
    try {
      await player.play();
    } catch {
      setError(true);
    }
  }

  return (
    <div className="music-control">
      <audio
        ref={audio}
        src="/audio/wedding-instrumental.mp3"
        loop
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setError(true);
        }}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label="Background music"
        aria-pressed={playing}
      >
        <span aria-hidden="true">♫</span> Music {playing ? "on" : "off"}
      </button>
      {error && <small role="status">Couldn’t play music. Tap to retry.</small>}
    </div>
  );
}
