/*
File: app/watch/[id]/page.tsx
Version: v3.2
Updated: 2026-04-21 [Europe/Istanbul]
Status: STAGE 3E READY - FORCE DYNAMIC
*/

import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

type Film = {
  id: string;
  title: string;
  slug?: string;
  description: string;
  poster: string;
  videoUrl: string;
  year: string;
  duration: string;
  genre: string;
};

type WatchPageProps = {
  params: Promise<{ id: string }>;
};

function getFilms(): Film[] {
  const filePath = path.join(process.cwd(), "app", "data", "films.json");

  if (!fs.existsSync(filePath)) {
    return [];
  }

  const data = fs.readFileSync(filePath, "utf-8");

  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export default async function WatchPage({ params }: WatchPageProps) {
  const { id } = await params;
  const films = getFilms();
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