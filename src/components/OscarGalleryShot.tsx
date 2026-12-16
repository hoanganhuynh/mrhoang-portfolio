"use client";

import { useEffect, useRef, useState } from "react";
import type { OscarShotKind } from "@/data/oscar-shots";
import { OscarShotFrame } from "./OscarDemo";
import styles from "./oscar-gallery-shot.module.css";

const desktopWidth = 1440;
const desktopHeight = 900;

function cameraOffset(center: number, zoom: number) {
  return Math.max(1 - zoom, Math.min(0, .5 - center * zoom));
}

export default function OscarGalleryShot({
  kind, title, summary,
}: {
  kind: OscarShotKind;
  title: string;
  summary: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    const screen = screenRef.current;
    if (!frame || !screen) return;

    const measure = () => screen.style.setProperty("--screen-scale", String(screen.clientWidth / desktopWidth));
    measure();
    const size = new ResizeObserver(measure);
    size.observe(screen);

    const moveCamera = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== iframeRef.current?.contentWindow) return;
      const cue = event.data;
      if (cue?.type !== "oscar-shot:camera" || !Number.isFinite(cue.x) || !Number.isFinite(cue.y) || !Number.isFinite(cue.zoom)) return;
      const zoom = Math.max(1, Math.min(1.75, cue.zoom));
      screen.style.setProperty("--zoom", String(zoom));
      screen.style.setProperty("--pan-x", `${cameraOffset(cue.x, zoom) * 100}%`);
      screen.style.setProperty("--pan-y", `${cameraOffset(cue.y, zoom) * 100}%`);
    };
    window.addEventListener("message", moveCamera);

    let startTimer: number | undefined;
    const viewport = new IntersectionObserver(([entry]) => {
      window.clearTimeout(startTimer);
      if (entry.intersectionRatio < .4) return;
      startTimer = window.setTimeout(() => {
        setVisible(true);
        viewport.disconnect();
      }, 180);
    }, { threshold: .4 });
    viewport.observe(frame);
    return () => {
      window.clearTimeout(startTimer);
      window.removeEventListener("message", moveCamera);
      size.disconnect();
      viewport.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!visible || !loaded || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    iframeRef.current?.contentWindow?.postMessage("oscar-shot:play", window.location.origin);
  }, [visible, loaded]);

  return (
    <OscarShotFrame frameRef={frameRef} beat={visible && loaded ? 1 : 0} label={`Animated ${title}`} summary={summary} device>
      <div className={styles.laptop}>
        <div className={styles.screen} ref={screenRef}>
          <div className={styles.camera}>
            {visible && <iframe
              title={title}
              aria-hidden="true"
              tabIndex={-1}
              src={`/oscar-gallery/oscar-shot.html?shot=${kind}`}
              width={desktopWidth}
              height={desktopHeight}
              onLoad={() => setLoaded(true)}
              ref={iframeRef}
            />}
          </div>
        </div>
      </div>
    </OscarShotFrame>
  );
}
