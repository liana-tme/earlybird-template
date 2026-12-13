"use client";

/*
 * 03 picture: a small calendar card (paper, shadow-glass): the month and a dark "Launch" pill, the weekday letters
 * and three weeks around the launch day; the launch day is a dark circle with a soft pulse growing around it —
 * only while on screen (--motion-launch-pulse). Days of the next or last month are faded.
 * Drawn from the date in content.ts (weeks start on Monday).
 */
import { useRef } from "react";
import { useLive } from "@/lib/live";
import type { StepsContent } from "../content";
import styles from "./scenes.module.css";

const weekdays = ["M", "T", "W", "T", "F", "S", "S"];

export function LaunchScene({ content }: { content: StepsContent["launch"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref);
  const [y, m, d] = content.date.split("-").map(Number);
  const launch = new Date(Date.UTC(y, m - 1, d));
  const month = launch.toLocaleString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
  const monday = d - ((launch.getUTCDay() + 6) % 7);
  const days = Array.from({ length: 21 }, (_, i) => {
    const day = new Date(Date.UTC(y, m - 1, monday - 7 + i));
    return { n: day.getUTCDate(), inMonth: day.getUTCMonth() === m - 1, isLaunch: day.getTime() === launch.getTime() };
  });

  return (
    <div ref={ref} data-live={live} className={`${styles.launch} flex h-full items-center justify-center p-art-pad`} aria-hidden="true">
      <div className="flex w-cal flex-col gap-notice-gap rounded-mini bg-paper p-cal-pad shadow-glass">
        <div className="flex items-center justify-between">
          <span className="type-mini-strong">{month}</span>
          <span className="rounded-full bg-black px-chip-x py-chip-y type-mini text-soft">{content.label}</span>
        </div>
        <div className="grid grid-cols-7 justify-items-center">
          {weekdays.map((w, i) => (
            <span key={i} className="type-mini">
              {w}
            </span>
          ))}
          {days.map((day, i) => (
            <span
              key={i}
              className={`relative flex size-cal-cell items-center justify-center rounded-full type-mini ${
                day.isLaunch ? `${styles.day} bg-black text-soft` : day.inMonth ? "text-text-primary" : "opacity-40"
              }`}
            >
              {day.n}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
