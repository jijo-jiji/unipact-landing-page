"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { FastForward, Pause, Play, Rewind, Volume2, VolumeX } from "lucide-react";
import styles from "./video-controls.module.css";

const SKIP = 5; // seconds, for the back and forward buttons and the arrow keys
const REST = 2600; // how long the controls stay after the pointer stops, in milliseconds

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

// Player controls laid over a video: a bar to drag, back and forward five seconds, play and
// sound. They show while the video is paused, and for a moment after the mouse moves or the
// screen is tapped. The rest of the time a thin line along the bottom shows the progress.
export default function VideoControls({
  videoRef,
  title,
  seconds,
  started,
  playing,
  muted,
  onTogglePlay,
  onToggleSound,
}: {
  videoRef: RefObject<HTMLVideoElement | null>;
  /** Short name used in the button labels, e.g. "CRM demo". */
  title: string;
  /** The video's length, shown before the file has loaded. */
  seconds: number;
  /** False while the still is showing; there is nothing to move through yet. */
  started: boolean;
  playing: boolean;
  muted: boolean;
  onTogglePlay: () => void;
  /** Left out when the video has no sound; the button is then not shown. */
  onToggleSound?: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const restTimer = useRef(0);
  const touch = useRef(false);
  // Where to jump next. While dragging, a jump waits for the one before it to be drawn.
  const queued = useRef<number | null>(null);
  const [awake, setAwake] = useState(false);
  // While the bar is being dragged the video is held still, then carries on if it was playing.
  const [held, setHeld] = useState<"playing" | "paused" | null>(null);

  // The bar moves on every frame, so it is written straight to the page, not through React.
  const draw = useCallback(
    (at: number) => {
      const length = videoRef.current?.duration || seconds;
      rootRef.current?.style.setProperty("--at", `${Math.min(100, (at / length) * 100)}%`);
      if (timeRef.current) timeRef.current.textContent = clock(at);
      if (barRef.current) {
        barRef.current.max = String(length);
        barRef.current.value = String(at);
        barRef.current.setAttribute("aria-valuetext", `${Math.floor(at)} of ${Math.floor(length)} seconds`);
      }
    },
    [videoRef, seconds],
  );

  useEffect(() => {
    if (!playing || held) return;
    let frame = 0;
    function follow() {
      const video = videoRef.current;
      if (video && !video.seeking) draw(video.currentTime);
      frame = requestAnimationFrame(follow);
    }
    follow();
    return () => cancelAnimationFrame(frame);
  }, [playing, held, videoRef, draw]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    function landed() {
      if (queued.current === null) return;
      video!.currentTime = queued.current;
      queued.current = null;
    }
    // The wide and tall versions swap when a phone is turned; start the bar again too.
    function restarted() {
      queued.current = null;
      draw(0);
    }
    video.addEventListener("seeked", landed);
    video.addEventListener("emptied", restarted);
    return () => {
      video.removeEventListener("seeked", landed);
      video.removeEventListener("emptied", restarted);
    };
  }, [videoRef, draw]);

  useEffect(() => () => window.clearTimeout(restTimer.current), []);

  function wake() {
    setAwake(true);
    window.clearTimeout(restTimer.current);
    restTimer.current = window.setTimeout(() => setAwake(false), REST);
  }

  function jump(to: number) {
    const video = videoRef.current;
    if (!video) return;
    const at = Math.max(0, Math.min(to, (video.duration || seconds) - 0.05));
    draw(at);
    if (video.seeking) queued.current = at;
    else video.currentTime = at;
  }

  // Counted from where the bar is, so quick presses add up even while a jump is loading.
  function skip(by: number) {
    jump(Number(barRef.current?.value ?? 0) + by);
    wake();
  }

  function hold() {
    const video = videoRef.current;
    if (!video) return;
    const wasPlaying = !video.paused;
    setHeld(wasPlaying ? "playing" : "paused");
    video.pause();
    // The finger or mouse is often let go outside the bar.
    function release() {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      setHeld(null);
      wake();
      if (wasPlaying) video!.play().catch(() => {});
    }
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
  }

  const running = playing || held === "playing";
  const shown = started && (!running || awake || held !== null);

  // With a finger, the first tap only brings the controls up; the next one pauses.
  function press() {
    if (!(touch.current && started && !shown)) onTogglePlay();
    wake();
  }

  function move(event: PointerEvent) {
    if (event.pointerType === "mouse") wake();
  }

  return (
    <div
      ref={rootRef}
      className={styles.controls}
      data-shown={shown ? "true" : "false"}
      data-started={started ? "true" : "false"}
      onPointerDown={(event) => {
        touch.current = event.pointerType === "touch";
      }}
      onPointerMove={move}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setAwake(false);
      }}
    >
      {/* The whole picture plays and pauses too. The button below does the same for keyboards. */}
      <div className={styles.picture} onClick={press}>
        <span className={styles.start} />
      </div>
      <span className={styles.line} aria-hidden="true" />
      <div className={styles.panel}>
        <button
          type="button"
          className={styles.button}
          onClick={() => {
            onTogglePlay();
            wake();
          }}
          aria-label={running ? `Pause: ${title}` : `Play: ${title}`}
        >
          {running ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
        </button>
        <button
          type="button"
          className={styles.button}
          onClick={() => skip(-SKIP)}
          aria-label={`Back ${SKIP} seconds: ${title}`}
        >
          <Rewind size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={styles.button}
          onClick={() => skip(SKIP)}
          aria-label={`Forward ${SKIP} seconds: ${title}`}
        >
          <FastForward size={20} aria-hidden="true" />
        </button>
        <input
          ref={barRef}
          type="range"
          className={styles.bar}
          min={0}
          max={seconds}
          step="any"
          defaultValue={0}
          aria-label={`Position in the video: ${title}`}
          onPointerDown={hold}
          onInput={(event) => jump(Number(event.currentTarget.value))}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            skip(event.key === "ArrowLeft" ? -SKIP : SKIP);
          }}
        />
        <span className={styles.time}>
          <span ref={timeRef}>0:00</span> / {clock(seconds)}
        </span>
        {onToggleSound ? (
          <button
            type="button"
            className={`${styles.button} ${styles.sound}`}
            onClick={onToggleSound}
            aria-label={muted ? `Turn on sound: ${title}` : `Turn off sound: ${title}`}
          >
            {muted ? <VolumeX size={20} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}
          </button>
        ) : null}
      </div>
    </div>
  );
}
