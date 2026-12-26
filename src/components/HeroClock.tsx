"use client";
import { useEffect, useState } from "react";

const KARACHI_OFFSET = 5 * 60; // UTC+5, no daylight saving

const describeGap = (minutes: number) => {
  if (minutes === 0) return "Same time as Karachi";
  const total = Math.abs(minutes);
  const hours = Math.floor(total / 60);
  const rest = total % 60;
  const parts = [hours && `${hours}h`, rest && `${rest}m`].filter(Boolean);
  return `${parts.join(" ")} ${minutes > 0 ? "ahead of" : "behind"} Karachi`;
};

/** Karachi time. Clicking it turns the hands to the visitor's own time. */
const HeroClock = () => {
  const [now, setNow] = useState<number | null>(null);
  const [showLocal, setShowLocal] = useState(false);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  // The visitor's time is only known in the browser.
  if (now === null) return null;

  const localOffset = -new Date(now).getTimezoneOffset();
  const offset = showLocal ? localOffset : KARACHI_OFFSET;
  const minutes = Math.floor(now / 60000) + offset;
  const seconds = Math.floor(now / 1000);
  const time = new Date(minutes * 60000).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  });
  const karachiHour = new Date(now + KARACHI_OFFSET * 60000).getUTCHours();

  let note = "Karachi, Pakistan";
  if (showLocal) note = describeGap(localOffset - KARACHI_OFFSET);
  else if (karachiHour >= 1 && karachiHour < 7)
    note = "Karachi. Probably asleep, but email works.";

  const hand = (angle: number) => ({
    transform: `rotate(${angle}deg)`,
    transformOrigin: "100px 100px",
  });
  const sweep =
    "transition-transform duration-1000 ease-in-out motion-reduce:transition-none";

  return (
    <button
      type="button"
      onClick={() => setShowLocal((value) => !value)}
      aria-label={`${showLocal ? "Your time" : "Karachi time"}: ${time}. Switch to ${
        showLocal ? "Karachi time" : "your time"
      }.`}
      className="absolute right-12 top-1/2 z-20 hidden w-64 -translate-y-1/2 rounded-2xl text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-blue-400 lg:block xl:right-24"
    >
      <svg viewBox="0 0 200 200" className="w-full" aria-hidden="true">
        <circle cx="100" cy="100" r="98" fill="none" stroke="#334155" />
        {Array.from({ length: 60 }, (_, i) => (
          <line
            key={i}
            x1="100"
            x2="100"
            y1="8"
            y2={i % 5 === 0 ? 18 : 11}
            stroke={i % 5 === 0 ? "#cbd5e1" : "#475569"}
            strokeWidth={i % 5 === 0 ? 1.5 : 1}
            transform={`rotate(${i * 6} 100 100)`}
          />
        ))}
        <g strokeLinecap="round">
          <line
            x1="100" y1="106" x2="100" y2="54"
            stroke="#fff" strokeWidth="4"
            className={sweep}
            style={hand(minutes * 0.5)}
          />
          <line
            x1="100" y1="108" x2="100" y2="28"
            stroke="#fff" strokeWidth="2.5"
            className={sweep}
            style={hand(minutes * 6)}
          />
          <line
            x1="100" y1="114" x2="100" y2="24"
            stroke="#60a5fa"
            style={hand(seconds * 6)}
          />
        </g>
        <circle cx="100" cy="100" r="3.5" fill="#60a5fa" />
      </svg>
      <span className="mt-6 block text-lg font-semibold tabular-nums text-white">
        {time}
      </span>
      <span className="mt-1 block text-sm text-gray-400">{note}</span>
    </button>
  );
};

export default HeroClock;
