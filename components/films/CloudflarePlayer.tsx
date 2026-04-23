/*
File: components/films/CloudflarePlayer.tsx
Version: v2.0
Updated: 2026-04-23
Status: FIXED TYPESCRIPT + POSTER SUPPORT
*/

type Props = {
  streamUid: string;
  title: string;
  poster?: string; // ✅ اضافه شد (optional برای امنیت)
};

export default function CloudflarePlayer({
  streamUid,
  title,
  poster,
}: Props) {
  return (
    <div className="w-full aspect-video bg-black relative">
      <iframe
        src={`https://iframe.videodelivery.net/${streamUid}`}
        title={title}
        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
        allowFullScreen
        className="w-full h-full"
      />

      {/* fallback poster (optional cinematic layer) */}
      {!streamUid && poster && (
        <img
          src={poster}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
      )}
    </div>
  );
}