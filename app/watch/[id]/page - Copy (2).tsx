/*
File: app/watch/[id]/page.tsx
Version: v2.1 FIXED
Updated: 2026-04-21 [Europe/Istanbul]
Status: FIXED PARAMS
*/

import { notFound } from "next/navigation";
import { films } from "@/app/data/films";

type WatchPageProps = {
  params: { id: string };
};

export default function WatchPage({ params }: WatchPageProps) {
  const { id } = params;
  const film = films.find((item) => item.id === id);

  if (!film) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-sm uppercase tracking-[0.25em] text-yellow-500">
          Now Playing
        </p>

        <h1 className="text-3xl md:text-5xl font-bold">{film.title}</h1>

        <div className="mt-4 flex flex-wrap gap-3 text-sm text-zinc-400">
          <span>{film.year}</span>
          <span>•</span>
          <span>{film.duration}</span>
          <span>•</span>
          <span>{film.genre}</span>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
          <div className="aspect-video w-full">
            <iframe
              src={film.videoUrl}
              title={film.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </main>
  );
}