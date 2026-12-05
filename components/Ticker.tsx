"use client";
import { useState } from "react";

/** Scrolling topic strip with a pause button. It also pauses on hover or keyboard focus, and is still when motion is reduced. */
export default function Ticker({ topics }: { topics: string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`ticker${paused ? " paused" : ""}`}>
      <div className="ticker_track" aria-hidden="true">
        <div>{topics.map((t) => <span key={t}>{t}</span>)}</div>
        <div>{topics.map((t) => <span key={t}>{t}</span>)}</div>
      </div>
      <p className="sr">Topics: {topics.join(", ")}.</p>
      <button className="ticker_btn" type="button" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>{paused ? "Play" : "Pause"}<span className="sr"> scrolling topics</span></button>
    </div>
  );
}
