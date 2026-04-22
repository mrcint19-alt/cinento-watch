/*
File: components/films/CinentoVideoPlayer.tsx
Version: v1.0
Updated: 2026-04-21 [Europe/Istanbul]
Status: STAGE 7.1 READY - CLOUDFLARE PLAYER + CINEMATIC FALLBACK
*/

type Props = {
  title: string;
  poster: string;
  videoUrl?: string;
  streamUid?: string;
  streamStatus?: string;
};

const CLOUDFLARE_STREAM_CUSTOMER_CODE =
  process.env.NEXT_PUBLIC_CLOUDFLARE_STREAM_CUSTOMER_CODE || "";

function isDirectVideoFile(url: string) {
  return /\.(mp4|webm|ogg|m3u8)(\?.*)?$/i.test(url);
}

function isEmbeddableUrl(url: string) {
  return /youtube\.com|youtu\.be|vimeo\.com|player\.vimeo\.com/i.test(url);
}

export default function CinentoVideoPlayer({
  title,
  poster,
  videoUrl,
  streamUid,
  streamStatus,
}: Props) {
  const hasCloudflare =
    !!streamUid && !!CLOUDFLARE_STREAM_CUSTOMER_CODE;

  const cloudflareIframeUrl = hasCloudflare
    ? `https://customer-${CLOUDFLARE_STREAM_CUSTOMER_CODE}.cloudflarestream.com/${streamUid}/iframe`
    : "";

  const showProcessing =
    !!streamUid && !hasCloudflare
      ? false
      : streamStatus === "processing";

  return (
    <section className="space-y-5">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 shadow-2xl">
        <div className="aspect-video w-full bg-black">
          {hasCloudflare && !showProcessing ? (
            <iframe
              src={cloudflareIframeUrl}
              title={title}
              className="h-full w-full"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
              allowFullScreen
              style={{ border: "none" }}
            />
          ) : showProcessing ? (
            <div className="relative h-full w-full">
              <img
                src={poster}
                alt={title}
                className="h-full w-full object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                <div className="mb-5 h-14 w-14 animate-spin rounded-full border-4 border-white/20 border-t-yellow-500" />
                <h3 className="text-2xl font-bold text-white">
                  Video is processing
                </h3>
                <p className="mt-3 max-w-xl text-sm text-zinc-300">
                  Your film has been uploaded to Cloudflare Stream and is still
                  preparing for playback. You can refresh this page shortly.
                </p>
              </div>
            </div>
          ) : videoUrl && isDirectVideoFile(videoUrl) ? (
            <video
              controls
              preload="metadata"
              poster={poster}
              className="h-full w-full bg-black object-cover"
            >
              <source src={videoUrl} />
              Your browser does not support video playback.
            </video>
          ) : videoUrl && isEmbeddableUrl(videoUrl) ? (
            <iframe
              src={videoUrl}
              title={title}
              className="h-full w-full"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
              allowFullScreen
              style={{ border: "none" }}
            />
          ) : (
            <div className="relative h-full w-full">
              <img
                src={poster}
                alt={title}
                className="h-full w-full object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-yellow-500/40 bg-yellow-500/10 text-yellow-400 text-2xl">
                  ▶
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Video not available
                </h3>
                <p className="mt-3 max-w-xl text-sm text-zinc-300">
                  This title is already published in the CINENTO library, but
                  the playback source has not been connected yet.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          {hasCloudflare ? (
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300">
              Cloudflare Stream
            </span>
          ) : videoUrl ? (
            <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-yellow-300">
              Professional Fallback
            </span>
          ) : (
            <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-zinc-300">
              No Source
            </span>
          )}

          {streamStatus ? (
            <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-zinc-300">
              Status: {streamStatus}
            </span>
          ) : null}
        </div>
      </div>
    </section>
  );
}