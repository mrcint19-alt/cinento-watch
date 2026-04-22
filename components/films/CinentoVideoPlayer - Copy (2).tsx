/*
File: components/films/CinentoVideoPlayer.tsx
Version: v3.0
Updated: 2026-04-22 [Europe/Istanbul]
Status: FINAL FIXED - CLOUDFLARE STANDARD EMBED + FALLBACK VIDEO
*/

"use client";

type Props = {
  title: string;
  videoUrl?: string;
  streamUid?: string;
  streamStatus?: string;
};

export default function CinentoVideoPlayer({
  title,
  videoUrl,
  streamUid,
  streamStatus,
}: Props) {
  const cleanVideoUrl = (videoUrl || "").trim();
  const cleanStreamUid = (streamUid || "").trim();
  const status = (streamStatus || "").trim().toLowerCase();

  const hasCloudflareStream = cleanStreamUid.length > 0;
  const hasFallbackVideo = cleanVideoUrl.length > 0;

  const cloudflareEmbedUrl = hasCloudflareStream
    ? `https://iframe.videodelivery.net/${cleanStreamUid}`
    : "";

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-black shadow-2xl">
        <div className="relative aspect-video w-full bg-zinc-950">
          {hasCloudflareStream ? (
            <iframe
              src={cloudflareEmbedUrl}
              title={title || "CINENTO Stream Player"}
              className="h-full w-full"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : hasFallbackVideo ? (
            <video
              className="h-full w-full bg-black"
              controls
              preload="metadata"
              playsInline
              src={cleanVideoUrl}
            >
              Your browser does not support the video tag.
            </video>
          ) : status === "processing" ? (
            <div className="flex h-full w-full items-center justify-center text-zinc-300">
              Video is still processing...
            </div>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-zinc-400">
              Video not available.
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-zinc-800 bg-zinc-950 px-4 py-3 text-sm">
          {hasCloudflareStream ? (
            <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-emerald-300">
              Cloudflare Stream
            </span>
          ) : hasFallbackVideo ? (
            <span className="rounded-full border border-yellow-500/40 bg-yellow-500/10 px-3 py-1 text-yellow-300">
              Professional Fallback
            </span>
          ) : (
            <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-zinc-300">
              No Source
            </span>
          )}

          <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-zinc-300">
            Status: {status || "unknown"}
          </span>
        </div>
      </div>
    </div>
  );
}