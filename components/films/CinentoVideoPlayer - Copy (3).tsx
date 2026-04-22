/*
File: components/films/CinentoVideoPlayer.tsx
Version: v4.0
Updated: 2026-04-22 [Europe/Istanbul]
Status: SMART PLAYER - CLOUDFLARE AUTO FALLBACK + LOADING + ERROR HANDLING
*/

"use client";

import { useEffect, useMemo, useState } from "react";

type Props = {
  title: string;
  videoUrl?: string;
  streamUid?: string;
  streamStatus?: string;
};

type PlayerMode = "loading" | "cloudflare" | "fallback" | "empty";

export default function CinentoVideoPlayer({
  title,
  videoUrl,
  streamUid,
  streamStatus,
}: Props) {
  const cleanTitle = (title || "CINENTO Player").trim();
  const cleanVideoUrl = (videoUrl || "").trim();
  const cleanStreamUid = (streamUid || "").trim();
  const status = (streamStatus || "").trim().toLowerCase();

  const hasCloudflare = cleanStreamUid.length > 0;
  const hasFallback = cleanVideoUrl.length > 0;

  const cloudflareUrl = useMemo(() => {
    if (!hasCloudflare) return "";
    return `https://iframe.videodelivery.net/${cleanStreamUid}`;
  }, [hasCloudflare, cleanStreamUid]);

  const [mode, setMode] = useState<PlayerMode>("loading");
  const [iframeFailed, setIframeFailed] = useState(false);

  useEffect(() => {
    setIframeFailed(false);

    if (hasCloudflare) {
      setMode("cloudflare");
      return;
    }

    if (hasFallback) {
      setMode("fallback");
      return;
    }

    setMode("empty");
  }, [hasCloudflare, hasFallback, cleanStreamUid, cleanVideoUrl]);

  useEffect(() => {
    if (!hasCloudflare) return;
    if (iframeFailed) {
      if (hasFallback) {
        setMode("fallback");
      } else {
        setMode("empty");
      }
    }
  }, [iframeFailed, hasCloudflare, hasFallback]);

  useEffect(() => {
    if (!hasCloudflare) return;

    const timer = window.setTimeout(() => {
      setIframeFailed(true);
    }, 7000);

    return () => window.clearTimeout(timer);
  }, [hasCloudflare, cloudflareUrl]);

  const sourceBadge =
    mode === "cloudflare"
      ? "Cloudflare Stream"
      : mode === "fallback"
      ? "Professional Fallback"
      : "No Source";

  const statusBadge =
    mode === "cloudflare"
      ? status || "ready"
      : mode === "fallback"
      ? "fallback active"
      : status || "unavailable";

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
        <div className="relative aspect-video w-full bg-zinc-950">
          {mode === "cloudflare" && (
            <iframe
              src={cloudflareUrl}
              title={cleanTitle}
              className="h-full w-full border-0 bg-black"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              loading="eager"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}

          {mode === "fallback" && (
            <video
              className="h-full w-full bg-black"
              controls
              preload="metadata"
              playsInline
              src={cleanVideoUrl}
            >
              Your browser does not support the video tag.
            </video>
          )}

          {mode === "empty" && (
            <div className="flex h-full w-full items-center justify-center bg-zinc-950 px-6 text-center text-zinc-400">
              Video is not available at the moment.
            </div>
          )}

          {mode === "loading" && (
            <div className="flex h-full w-full animate-pulse items-center justify-center bg-zinc-900 text-zinc-500">
              Loading player...
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-zinc-800 bg-zinc-950 px-4 py-3 text-sm">
          <span
            className={`rounded-full px-3 py-1 ${
              mode === "cloudflare"
                ? "border border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : mode === "fallback"
                ? "border border-yellow-500/40 bg-yellow-500/10 text-yellow-300"
                : "border border-zinc-700 bg-zinc-900 text-zinc-300"
            }`}
          >
            {sourceBadge}
          </span>

          <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-zinc-300">
            Status: {statusBadge}
          </span>

          {mode === "fallback" && hasCloudflare && (
            <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-red-300">
              Cloudflare unreachable
            </span>
          )}
        </div>
      </div>
    </div>
  );
}