import React, { useState } from "react";
import { Analytics } from "@vercel/analytics/next"
import CurtainHero from "./components/CurtainHero";
import Countdown from "./components/Countdown";
import HangingAlbum from "./components/HangingAlbum";
import Venue from "./components/Venue";
import MusicToggle from "./components/MusicToggle";
import { story, festivities } from "./content";
import "./App.css";

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <main>
      <CurtainHero onReveal={() => setOpen(true)} />
      {open && (
        <>
          <MusicToggle />
          <Countdown />
          <HangingAlbum collection={story} id="story" />
          <HangingAlbum collection={festivities} id="festivities" />
          <Venue />
          <Analytics/>
        </>
      )}
    </main>
  );
}
