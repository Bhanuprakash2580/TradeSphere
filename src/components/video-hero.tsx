"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { VideoRecord } from "@/lib/types";
import { ArrowIcon, ChevronIcon } from "@/components/icons";

type VideoHeroProps = {
  videos: VideoRecord[];
  error?: string | null;
};

function optimizedVideoUrl(url: string) {
  if (!url.includes("/upload/")) {
    return url;
  }
  return url.replace(
    "/upload/",
    "/upload/f_auto,q_auto,w_1920,c_limit/",
  );
}

export function VideoHero({ videos, error }: VideoHeroProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [mediaFailed, setMediaFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wheelLock = useRef(false);

  const current = videos[index];
  const next = useMemo(
    () => (videos.length > 1 ? videos[(index + 1) % videos.length] : null),
    [index, videos],
  );

  const goTo = useCallback((nextIndex: number) => {
    setMediaFailed(false);
    setIndex(nextIndex);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const frame = window.requestAnimationFrame(() => {
      setPaused(reduceMotion);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (paused) {
      video.pause();
    } else {
      video.play().catch(() => setPaused(true));
    }
  }, [index, paused]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (videos.length === 0) return;
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        goTo((index + 1) % videos.length);
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        goTo((index - 1 + videos.length) % videos.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goTo, index, videos.length]);

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (
        videos.length === 0 ||
        wheelLock.current ||
        Math.abs(event.deltaY) < 30
      ) {
        return;
      }
      wheelLock.current = true;
      goTo(
        event.deltaY > 0
          ? (index + 1) % videos.length
          : (index - 1 + videos.length) % videos.length,
      );
      window.setTimeout(() => {
        wheelLock.current = false;
      }, 700);
    };
    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [goTo, index, videos.length]);

  if (!current) {
    return (
      <section className="hero hero-fallback" aria-labelledby="hero-title">
        <div className="hero-fallback-orb" />
        <div className="hero-content">
          <p className="eyebrow">Import · Export · Coordination</p>
          <h1 id="hero-title">
            Trade moves better when every detail is clear.
          </h1>
          <p className="hero-lead">
            Explore product sourcing, import coordination, export preparation,
            and direct inquiry support.
          </p>
          <a className="button button-primary" href="#capabilities">
            Explore capabilities <ArrowIcon />
          </a>
          {error && (
            <p className="hero-config-error" role="status">
              {error}
            </p>
          )}
        </div>
        <a className="scroll-cue" href="#capabilities">
          <span>Scroll to explore</span>
          <ChevronIcon />
        </a>
      </section>
    );
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      {!mediaFailed && (
        <video
          ref={videoRef}
          key={current.id}
          className="hero-video"
          src={optimizedVideoUrl(current.video_url)}
          poster={current.thumbnail_url ?? undefined}
          muted={muted}
          autoPlay
          playsInline
          loop={videos.length === 1}
          preload={index === 0 ? "metadata" : "none"}
          onEnded={() => goTo((index + 1) % videos.length)}
          onError={() => setMediaFailed(true)}
          aria-label={current.title}
        />
      )}
      {mediaFailed && (
        <div className="hero-media-fallback" aria-hidden="true" />
      )}
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow">Featured · {String(index + 1).padStart(2, "0")}</p>
        <h1 id="hero-title">{current.title}</h1>
        {current.description && (
          <p className="hero-lead">{current.description}</p>
        )}
        <a className="button button-primary" href="#capabilities">
          Explore capabilities <ArrowIcon />
        </a>
      </div>
      <div className="hero-controls">
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Play video" : "Pause video"}
          aria-pressed={paused}
        >
          {paused ? "Play" : "Pause"}
        </button>
        <button
          type="button"
          onClick={() => setMuted((value) => !value)}
          aria-label={muted ? "Unmute video" : "Mute video"}
        >
          {muted ? "Sound off" : "Sound on"}
        </button>
      </div>
      {videos.length > 1 && (
        <div className="hero-progress" aria-label="Featured videos">
          {videos.map((video, videoIndex) => (
            <button
              key={video.id}
              type="button"
              onClick={() => goTo(videoIndex)}
              className={videoIndex === index ? "active" : ""}
              aria-label={`Show video ${videoIndex + 1}: ${video.title}`}
              aria-current={videoIndex === index ? "true" : undefined}
            />
          ))}
        </div>
      )}
      {next && (
        <p className="hero-next">
          Next <span>{next.title}</span>
        </p>
      )}
      <a className="scroll-cue" href="#capabilities">
        <span>Scroll to explore</span>
        <ChevronIcon />
      </a>
    </section>
  );
}
