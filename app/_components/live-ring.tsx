"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The hero: one Clique, three people, three cities, one clock.
 *
 * The Fitrybe mark is a ring of three arcs. Here each arc is one runner's five
 * kilometres, so the session draws the logo, and the ring only closes once
 * everybody is home.
 */

const TARGET_KM = 5;
/** Sample seconds that pass for each real one. */
const SPEED = 20;
const START_AT = 14 * 60;

const RUNNERS = [
  { name: "Asha", city: "Pune", secPerKm: 308 },
  { name: "Marcus", city: "Leeds", secPerKm: 341 },
  { name: "Lena", city: "Berlin", secPerKm: 372 },
];

const FINISH_AT = Math.max(...RUNNERS.map((r) => r.secPerKm)) * TARGET_KM;

const R = 34;
const CIRCUMFERENCE = 2 * Math.PI * R;
const ARC = 55.2;
const STEP = CIRCUMFERENCE / 3;

const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const kmAt = (secPerKm: number, s: number) => Math.min(s / secPerKm, TARGET_KM);

export default function LiveRing() {
  const [seconds, setSeconds] = useState(START_AT);
  const [run, setRun] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = 0;
    let elapsed = run === 0 ? START_AT : 0;

    const tick = (now: number) => {
      // Capped, so returning to a background tab resumes rather than leaps.
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      elapsed = Math.min(elapsed + dt * SPEED, FINISH_AT);
      setSeconds(elapsed);
      if (elapsed < FINISH_AT) frame = requestAnimationFrame(tick);
    };

    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting && elapsed < FINISH_AT) frame = requestAnimationFrame(tick);
    });
    visible.observe(el);

    return () => {
      visible.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [run]);

  const done = seconds >= FINISH_AT;

  return (
    <div className="live" ref={root}>
      <div className="live-ring">
        <svg
          viewBox="0 0 100 100"
          role="img"
          aria-label="Example of a live session: Asha in Pune, Marcus in Leeds and Lena in Berlin each run five kilometres at the same time. Each runner fills one arc of the Fitrybe ring."
        >
          {RUNNERS.map((r, i) => {
            const progress = kmAt(r.secPerKm, seconds) / TARGET_KM;
            const rotation = -90 + (i * STEP * 360) / CIRCUMFERENCE;
            return (
              <g key={r.name} transform={`rotate(${rotation.toFixed(3)} 50 50)`}>
                <circle className="arc-track" cx="50" cy="50" r={R} strokeDasharray={`${ARC} 400`} />
                <circle
                  className="arc-run"
                  cx="50"
                  cy="50"
                  r={R}
                  strokeDasharray={`${(ARC * progress).toFixed(2)} 400`}
                />
              </g>
            );
          })}
        </svg>
        <div className="live-clock" aria-hidden="true">
          <span className="live-time">{clock(seconds)}</span>
          <span className="live-state">{done ? "Everyone’s home" : "since they started"}</span>
        </div>
      </div>

      <ul className="live-people" aria-hidden="true">
        {RUNNERS.map((r) => {
          const km = kmAt(r.secPerKm, seconds);
          return (
            <li key={r.name}>
              <span className="live-name">{r.name}</span>
              <span className="live-city">{r.city}</span>
              <span className="live-km">
                {km.toFixed(2)} <small>km</small>
              </span>
            </li>
          );
        })}
      </ul>

      <p className="live-note">
        An example 5 km session, sped up.{" "}
        <button type="button" onClick={() => setRun((n) => n + 1)} hidden={!done}>
          Run it again
        </button>
      </p>
    </div>
  );
}
