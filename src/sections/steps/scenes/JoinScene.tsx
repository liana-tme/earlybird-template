"use client";

/*
 * 01 picture: a small e-mail field (paper, shadow-glass) where an address types itself letter by letter with a
 * blinking cursor; then its dark button (shadow-raised, as wide as its longer label) rolls from "Join" to a tick and "Joined"
 * (blurred on the way, as the big buttons on hover), and "+1 today"
 * appears next to the faces under it. Holds, clears and starts again — only while on screen
 * (--motion-type-step, --motion-type-pause, --motion-type-hold). Off screen and with reduce motion: the finished state.
 */
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { readTime, useLive } from "@/lib/live";
import type { StepsContent } from "../content";
import styles from "./scenes.module.css";

export function JoinScene({ content }: { content: StepsContent["join"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref);
  const [typed, setTyped] = useState(content.email.length);
  const [joined, setJoined] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!live || !el) return;
    const step = readTime(el, "--motion-type-step", 80);
    const pause = readTime(el, "--motion-type-pause", 500);
    const hold = readTime(el, "--motion-type-hold", 1600);
    let timer = 0;
    const wait = (ms: number) => new Promise<void>((done) => (timer = window.setTimeout(done, ms)));
    let stopped = false;
    (async () => {
      while (!stopped) {
        setJoined(false);
        setTyped(0);
        await wait(pause);
        for (let i = 1; i <= content.email.length && !stopped; i++) {
          await wait(step);
          setTyped(i);
        }
        await wait(pause);
        if (stopped) break;
        setJoined(true);
        await wait(hold);
      }
    })();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, [live, content.email]);

  return (
    <div ref={ref} className="flex h-full flex-col items-center justify-center gap-art-gap p-art-pad" aria-hidden="true">
      <div className="flex h-mini-field w-full items-center gap-mini-inset rounded-full bg-paper py-mini-inset pr-mini-inset pl-mini-field-x shadow-glass">
        <span className="flex min-w-0 flex-1 items-center overflow-hidden">
          <span className="type-xs whitespace-nowrap text-text-primary">{content.email.slice(0, typed)}</span>
          <span className={`${styles.caret} ${joined ? "invisible" : ""} h-caret-h w-caret shrink-0 bg-text-primary`} />
        </span>
        <span className="grid h-full shrink-0 items-center overflow-hidden rounded-full bg-black px-mini-button-x shadow-raised">
          {/* Both labels share one cell, so the button keeps the width of the longer one; they roll and blur like the big buttons. */}
          <span className={`${styles.roll} ${joined ? styles.out : ""} col-start-1 row-start-1 text-center type-xs whitespace-nowrap text-soft`}>
            {content.button}
          </span>
          <span className={`${styles.roll} ${joined ? "" : styles.in} col-start-1 row-start-1 flex items-center gap-badge-gap`}>
            <span className={`${styles.tick} block size-mini-tick bg-soft`} />
            <span className="type-xs whitespace-nowrap text-soft">{content.done}</span>
          </span>
        </span>
      </div>
      <div className="flex items-center gap-notice-gap">
        <div className="flex">
          {content.faces.map((face, i) => (
            <span
              key={face.src}
              className={`relative block size-mini-avatar overflow-hidden rounded-full shadow-photo-soft ${i > 0 ? "ml-mini-overlap" : ""}`}
            >
              <Image src={face.src} alt="" fill sizes="44px" className="object-cover" style={{ objectPosition: face.position }} />
            </span>
          ))}
        </div>
        <span className={`${styles.swap} ${joined ? "" : styles.off} type-xs`}>{content.more}</span>
      </div>
    </div>
  );
}
