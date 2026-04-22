/*
File: app/films/[slug]/page.tsx
Version: v1.1
Updated: 2026-04-21 [Europe/Istanbul]
Status: STAGE 5.3 FIXED - DIRECT JSON READ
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
  videoUrl?: string;
  streamUid?: string;
  streamStatus?: string;
  year: string;
  duration: string;
  genre: string;
};

type Props = {
  params: Promise<{ slug: string }>;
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

export default async function FilmPage({ params }: Props) {
  const { slug } = await params;
  const films = getFilms();

  const film = films.find((f) => f.slug === slug);

  if (!film) return notFound();

  const hasStream = !!film.streamUid && film.streamStatus === "ready";
  const hasFallback = !!film.videoUrl;

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10 md:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-sm uppercase tracking-[0.25em] text-yellow-500">
          CINENTO WATCH
        </p>

        <h1 className="mb-4 text-3xl font-bold md:text-5xl">{film.title}</h1>

        <div className="mb-6 flex flex-wrap gap-3 text-sm text-zinc-400">
          <span>{film.year}</span>
          <span>•</span>
          <span>{film.duration}</span>
          <span>•</span>
          <span>{film.genre}</span>
        </div>

        <p className="mb-8 text-zinc-300">{film.description}</p>

        <div className="w-full overflow-hidden rounded-2xl border border-zinc-800 bg-black shadow-2xl">
          <div className="aspect-video w-full">
            {hasStream ? (
              <iframe
                src={`https://iframe.videodelivery.net/${film.streamUid}`}
                title={film.title}
                className="h-full w-full"
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                allowFullScreen
              />
            ) : hasFallback ? (
              <video
                src={film.videoUrl}
                controls
                className="h-full w-full bg-black"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-zinc-400">
                Video is not available yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}