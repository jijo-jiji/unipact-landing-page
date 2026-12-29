"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useAmbientVideo } from "@/components/site/useAmbientVideo";
import VideoControls from "@/components/site/VideoControls";
import styles from "./demo-video.module.css";

type Version = { src: string; still: string; width: number; height: number };

export type Demo = {
  /** Short name used in the button labels, e.g. "CRM demo". */
  title: string;
  seconds: number;
  /** What happens in the video, for screen readers. */
  label: string;
  /** What the still shows. */
  alt: string;
  video: Version;
  /** A taller version for phones, when the wide one's captions would be too small to read. */
  phone?: Version;
  /** The video has no sound, so leave out the sound button. */
  silent?: boolean;
};

// The same width is in demo-video.module.css.
const PHONE = "(max-width: 699px)";

// An animated demo of something a UniPact team delivered: the real thing, recorded on
// made-up names and numbers. The still on top fades out once the video is really playing.
export default function DemoVideo({ title, seconds, label, alt, video, phone, silent }: Demo) {
  const { ref, playing, setPlaying, muted, setMuted, togglePlay, toggleSound } = useAmbientVideo();
  const [started, setStarted] = useState(false);
  const twoVersions = Boolean(phone);

  // Turning a phone on its side can cross over to the other version. A video only looks at
  // its sources when it loads, so load it again and carry on.
  useEffect(() => {
    if (!twoVersions) return;
    const query = window.matchMedia(PHONE);
    function change() {
      const element = ref.current;
      if (!element || element.networkState === HTMLMediaElement.NETWORK_EMPTY) return;
      const wasPlaying = !element.paused;
      setStarted(false);
      element.load();
      if (wasPlaying) element.play().catch(() => setPlaying(false));
    }
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, [twoVersions, ref, setPlaying]);

  const shape = {
    "--ratio": `${video.width} / ${video.height}`,
    "--phone-ratio": phone ? `${phone.width} / ${phone.height}` : undefined,
  } as CSSProperties;

  return (
    <div className={styles.frame} style={shape}>
      <video
        ref={ref}
        className={styles.video}
        width={video.width}
        height={video.height}
        preload="none"
        muted
        loop
        playsInline
        disablePictureInPicture
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPlaying={() => setStarted(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      >
        {phone ? <source src={phone.src} type="video/mp4" media={PHONE} /> : null}
        <source src={video.src} type="video/mp4" />
      </video>
      <picture className={styles.still} data-started={started ? "true" : "false"}>
        {phone ? <source media={PHONE} srcSet={phone.still} width={phone.width} height={phone.height} /> : null}
        <img src={video.still} alt={alt} width={video.width} height={video.height} loading="lazy" decoding="async" />
      </picture>
      <VideoControls
        videoRef={ref}
        title={title}
        seconds={seconds}
        started={started}
        playing={playing}
        muted={muted}
        onTogglePlay={togglePlay}
        onToggleSound={silent ? undefined : toggleSound}
      />
    </div>
  );
}
