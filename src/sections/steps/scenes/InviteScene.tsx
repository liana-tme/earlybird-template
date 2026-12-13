"use client";

/*
 * 02 picture: the top of a light phone (paper frame, page-coloured screen, dark pill and the time) rising from the
 * bottom edge. A notification card (logo, app name, "now" and the message), with a second one peeking out
 * under it, drops into place under the status bar, stays and lifts away — only while on screen (--motion-invite).
 * The notices never leave the screen.
 * Off screen and with reduce motion: the notification in place.
 */
import { useRef } from "react";
import { useLive } from "@/lib/live";
import type { StepsContent } from "../content";
import styles from "./scenes.module.css";

export function InviteScene({ content }: { content: StepsContent["invite"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref);

  return (
    <div ref={ref} data-live={live} className={`${styles.invite} relative h-full overflow-hidden`} aria-hidden="true">
      <div className="absolute inset-x-0 top-phone-top mx-auto h-full w-phone rounded-t-phone bg-paper px-phone-pad pt-phone-pad shadow-glass">
        <div className="relative h-full overflow-hidden rounded-t-screen bg-page px-phone-pad pt-phone-pad">
          <div className="relative z-1 flex items-center justify-between">
            <span className="flex-1 type-mini text-text-primary">{content.clock}</span>
            <span className="block h-island-h w-island rounded-full bg-black" />
            <span className="flex flex-1 justify-end">
              <span className={`${styles.status} block h-status-icons-h w-status-icons bg-text-primary`} />
            </span>
          </div>
          <div className={`${styles.stack} relative mt-art-gap`}>
            <div className={`${styles.under} absolute inset-x-notice-pad top-notice-under h-full rounded-mini bg-paper shadow-glass`} />
            <div className={`relative flex items-start gap-notice-gap rounded-mini bg-paper p-notice-pad shadow-glass`}>
              <span className="block size-notice-logo shrink-0 overflow-hidden rounded-full bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element -- a small vector mark */}
                <img src={content.logo.src} alt="" className="block size-full" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-center justify-between">
                  <span className="type-mini text-text-primary">{content.app}</span>
                  <span className="type-mini">{content.time}</span>
                </span>
                <span className="type-xs text-text-primary">{content.message}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
