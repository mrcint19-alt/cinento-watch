/*
File: app/watch/[id]/page.tsx
Version: v1.0
Updated: 2026-04-21
Status: WATCH PAGE
*/

export default function WatchPage({ params }: { params: { id: string } }) {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl mb-6">Now Playing</h1>

      <div className="w-full aspect-video bg-black border border-zinc-800 rounded-xl overflow-hidden">
        <iframe
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          className="w-full h-full"
          allowFullScreen
        />
      </div>

      <p className="mt-6 text-zinc-400">
        Film ID: {params.id}
      </p>
    </main>
  );
}