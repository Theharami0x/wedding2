import React from "react";
import { wedding, formatDate } from "../content";
import "./Venue.css";

export default function Venue() {
  const directions =
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(wedding.mapQuery);
  return (
    <section className="venue" id="venue" aria-labelledby="venue-name">
      <figure>
        <img
          src="/photos/lantern-lawn.jpg"
          loading="lazy"
          alt="A flower-lined garden entrance and reception lawn lit with lanterns"
        />
        <figcaption>Garden setting shown for illustration</figcaption>
      </figure>
      <div>
        <p className="kicker">The wedding venue</p>
        <h2 id="venue-name">{wedding.venue}</h2>
        <p>{wedding.address}</p>
        <time dateTime={wedding.date}>{formatDate(wedding.date)}</time>
        <a href={directions} target="_blank" rel="noreferrer">
          Get Directions
        </a>
      </div>
    </section>
  );
}
