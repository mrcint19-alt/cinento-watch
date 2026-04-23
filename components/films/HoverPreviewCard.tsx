/*
File: components/films/HoverPreviewCard.tsx
Version: v3.0 LOCKED
Updated: 2026-04-23 [Europe/Istanbul]
Status: FINAL LOCKED PRO CARD / NO HOMEPAGE STRUCTURE CHANGE
*/

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Film = {
  id: string;
  title: string;
  slug?: string;
  poster: string;
  videoUrl?: string;
  year?: string;
  genre?: string;
  duration?: string;
  description?: string;
};

type Props = {
  film: Film;
  href: string;
  variant?: "grid" | "rail";
};

export default function HoverPreviewCard({
  film,
  href,
  variant = "grid",
}: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);

  const hasPreviewVideo = Boolean(film.videoUrl);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
      }

      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, []);

  async function startPreview() {
    if (!videoRef.current || !hasPreviewVideo || previewFailed) return;

    try {
      videoRef.current.currentTime = 0;
      await videoRef.current.play();
      setShowPreview(true);
    } catch (error) {
      console.error("Preview play failed:", error);
      setPreviewFailed(true);
      setShowPreview(false);
    }
  }

  function stopPreview() {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }

    setShowPreview(false);

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }

  function handleMouseEnter() {
    setIsHovered(true);

    if (hasPreviewVideo && !previewFailed) {
      hoverTimerRef.current = setTimeout(() => {
        startPreview();
      }, 220);
    }
  }

  function handleMouseLeave() {
    setIsHovered(false);
    stopPreview();
  }

  const containerSize =
    variant === "grid"
      ? "w-full h-[240px] md:h-[260px]"
      : "w-[200px] h-[290px]";

  const wrapperClass =
    variant === "grid"
      ? "relative block"
      : "relative min-w-[200px] flex-shrink-0 block";

  return (
    <div
      className={`${wrapperClass} group`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link href={href} className="block">
        <div
          className={[
            "relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-all duration-300 ease-out",
            containerSize,
            isHovered
              ? "z-20 scale-[1.06] border-yellow-500 shadow-[0_22px_60px_rgba(0,0,0,0.72)]"
              : "scale-100",
          ].join(" ")}
        >
          {/* Poster */}
          <img
            src={film.poster}
            alt={film.title}
            className={[
              "absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out",
              showPreview ? "opacity-0 scale-110" : "opacity-100 group-hover:scale-105",
            ].join(" ")}
          />

          {/* Video Preview */}
          {hasPreviewVideo && !previewFailed && (
            <video
              ref={videoRef}
              src={film.videoUrl}
              muted
              playsInline
              loop
              preload="metadata"
              poster={film.poster}
              onError={() => {
                setPreviewFailed(true);
                setShowPreview(false);
              }}
              className={[
                "absolute inset-0 w-full h-full object-cover transition-opacity duration-500",
                showPreview ? "opacity-100" : "opacity-0",
              ].join(" ")}
            />
          )}

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-black/5 opacity-90" />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/10 to-transparent opacity-25 pointer-events-none" />

          {/* Center Play / Info Actions */}
          <div
            className={[
              "absolute inset-0 flex items-center justify-center transition duration-300",
              isHovered ? "opacity-100" : "opacity-0",
            ].join(" ")}
          >
            <div className="flex items-center gap-3">
              <span className="bg-yellow-500 text-black text-sm font-semibold px-4 py-2 rounded-lg shadow-lg">
                ▶ Play
              </span>

              <span className="bg-black/50 backdrop-blur text-white text-sm font-medium px-4 py-2 rounded-lg border border-white/15">
                More Info
              </span>
            </div>
          </div>

          {/* Bottom Content */}
          <div className="absolute left-0 right-0 bottom-0 p-4">
            <h3 className="text-white text-base md:text-lg font-bold truncate">
              {film.title}
            </h3>

            <div className="mt-2 flex flex-wrap gap-2">
              {film.year ? (
                <span className="text-[11px] px-2.5 py-1 rounded-full border border-zinc-700 bg-black/70 text-zinc-200">
                  {film.year}
                </span>
              ) : null}

              {film.genre ? (
                <span className="text-[11px] px-2.5 py-1 rounded-full border border-zinc-700 bg-black/70 text-zinc-200 truncate max-w-[110px]">
                  {film.genre}
                </span>
              ) : null}

              {film.duration ? (
                <span className="text-[11px] px-2.5 py-1 rounded-full border border-zinc-700 bg-black/70 text-zinc-200">
                  {film.duration}
                </span>
              ) : null}
            </div>

            {isHovered && film.description ? (
              <p className="mt-3 text-xs text-zinc-300 line-clamp-2 leading-5">
                {film.description}
              </p>
            ) : null}
          </div>
        </div>
      </Link>
    </div>
  );
}