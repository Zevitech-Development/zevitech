"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Image from "next/image";
import { Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";

import { ShopifyLpVideoPlayerProps } from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

const SEEK_STEP = 5;

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const total = Math.floor(seconds);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

type FullscreenVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
};

export default function ShopifyLpVideoPlayer({
  src,
  poster,
  title,
  labels,
  isActive,
  onPlay,
}: ShopifyLpVideoPlayerProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<FullscreenVideo>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // The length can load before React attaches its handlers, so read it once on mount too.
  useEffect(() => {
    const length = videoRef.current?.duration;
    if (length && Number.isFinite(length)) setDuration(length);
  }, [src]);

  const syncDuration = (length: number) => {
    if (Number.isFinite(length)) setDuration(length);
  };

  // Only one testimonial plays at a time.
  useEffect(() => {
    if (!isActive) videoRef.current?.pause();
  }, [isActive]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      onPlay();
      void video.play();
    } else {
      video.pause();
    }
  }, [onPlay]);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const openFullscreen = () => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (frame?.requestFullscreen) void frame.requestFullscreen();
    else video?.webkitEnterFullscreen?.();
  };

  const seekTo = (seconds: number) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    video.currentTime = Math.min(Math.max(seconds, 0), duration);
    setTime(video.currentTime);
  };

  const onTimelineClick = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    seekTo(((event.clientX - rect.left) / rect.width) * duration);
  };

  const onTimelineKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") seekTo(time + SEEK_STEP);
    if (event.key === "ArrowLeft") seekTo(time - SEEK_STEP);
  };

  const progress = duration ? (time / duration) * 100 : 0;
  const iconButton =
    "flex h-6 w-6 items-center justify-center text-white animation-standard hover:opacity-80";

  return (
    <div
      ref={frameRef}
      className="group/player relative aspect-[420/604] w-full overflow-hidden rounded-2xl bg-shop-soft"
    >
      {src ? (
        <video
          ref={videoRef}
          src={poster ? src : `${src}#t=0.1`}
          poster={poster?.src}
          preload="metadata"
          playsInline
          aria-label={title}
          onClick={togglePlay}
          onPlay={() => {
            setPlaying(true);
            setStarted(true);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) =>
            syncDuration(event.currentTarget.duration)
          }
          onDurationChange={(event) =>
            syncDuration(event.currentTarget.duration)
          }
          className="absolute inset-0 h-full w-full cursor-pointer object-cover"
        />
      ) : poster ? (
        <Image
          src={poster}
          alt=""
          fill
          sizes="(min-width: 1024px) 420px, 85vw"
          className="object-cover"
        />
      ) : null}

      {/* 10% dark overlay, as in the reference */}
      <div className="pointer-events-none absolute inset-0 bg-shop-ink opacity-10" />

      {/* Big centre play button: hidden while playing */}
      <button
        type="button"
        onClick={togglePlay}
        disabled={!src}
        aria-label={src ? labels.play : labels.comingSoon}
        className={cn(
          "absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white animation-standard hover:scale-105 disabled:cursor-default disabled:hover:scale-100",
          playing && "pointer-events-none scale-90 opacity-0",
        )}
      >
        <span
          className="absolute inset-0 rounded-full bg-shop-ink opacity-40 backdrop-blur-sm"
          aria-hidden="true"
        />
        <Play
          className="relative ml-1 h-[31px] w-[31px] fill-current"
          aria-hidden="true"
        />
      </button>
      {!src && (
        <p className="absolute inset-x-0 top-1/2 mt-16 text-center text-[13px] font-medium text-shop-muted">
          {labels.comingSoon}
        </p>
      )}

      {/* Bottom interface */}
      {src && (
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 animation-standard",
            started &&
              playing &&
              "opacity-0 group-hover/player:opacity-100 group-focus-within/player:opacity-100",
          )}
        >
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[151px] bg-gradient-to-t from-shop-ink to-transparent opacity-50" />
          <div className="relative flex items-center gap-5 p-8">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? labels.pause : labels.play}
              className={iconButton}
            >
              {playing ? (
                <Pause className="h-6 w-6 fill-current" aria-hidden="true" />
              ) : (
                <Play className="h-6 w-6 fill-current" aria-hidden="true" />
              )}
            </button>
            <p className="shrink-0 text-[15px] leading-[15px] text-white">
              {formatTime(time)}
              <span className="opacity-50"> / {formatTime(duration)}</span>
            </p>
            <div
              role="slider"
              tabIndex={0}
              aria-label={labels.seek}
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(time)}
              aria-valuetext={`${formatTime(time)} / ${formatTime(duration)}`}
              onClick={onTimelineClick}
              onKeyDown={onTimelineKey}
              className="relative flex h-4 min-w-0 flex-1 cursor-pointer items-center"
            >
              <span className="h-[3px] w-full rounded-full bg-white opacity-30" />
              <span
                style={{ "--progress": `${progress}%` } as CSSProperties}
                className="absolute left-0 h-[3px] w-[var(--progress)] rounded-full bg-white"
              />
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? labels.unmute : labels.mute}
                className={iconButton}
              >
                {muted ? (
                  <VolumeX className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={openFullscreen}
                aria-label={labels.fullscreen}
                className={iconButton}
              >
                <Maximize className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
