/*
File: app/films/[slug]/page.tsx
Version: v2.0
Updated: 2026-04-21 [Europe/Istanbul]
Status: STAGE 7.2 READY - PROFESSIONAL WATCH PAGE
*/

import Link from "next/link";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import CinentoVideoPlayer from "../../../components/films/CinentoVideoPlayer";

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

export default async function FilmWatchPage({ params }: Props) {
  const { slug } = await params;
  const films = getFilms();

  const film = films.find(
    (item) => item.slug === slug || item.id === slug
  );

  if (!film) {
    return notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={film.poster}
            alt={film.title}
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black to-black" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-10 md:px-10 md:py-14">
          <div className="mb-8 flex items-center justify-between gap-4">
            <Link
              href="/films"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:border-yellow-500 hover:text-white"
            >
              ← Back to Library
            </Link>

            <Link
              href="/admin/films"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:border-yellow-500 hover:text-white"
            >
              Admin Films
            </Link>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <CinentoVideoPlayer
                title={film.title}
                videoUrl={film.videoUrl}
                streamUid={film.streamUid}
                streamStatus={film.streamStatus}
              />
            </div>

            <div className="space-y-6">
              <div>
                <p className="mb-3 text-sm uppercase tracking-[0.3em] text-yellow-500">
                  CINENTO WATCH
                </p>

                <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                  {film.title}
                </h1>

                <p className="mt-5 text-base leading-8 text-zinc-300">
                  {film.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    Year
                  </p>
                  <p className="mt-2 text-lg font-semibold">{film.year}</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    Duration
                  </p>
                  <p className="mt-2 text-lg font-semibold">{film.duration}</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 col-span-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    Genre
                  </p>
                  <p className="mt-2 text-lg font-semibold">{film.genre}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-yellow-400">
                  Playback Priority
                </p>
                <p className="mt-3 text-sm leading-7 text-zinc-300">
                  CINENTO first tries Cloudflare Stream for premium playback.
                  If Stream is not ready or not connected yet, the page can fall
                  back to the professional backup video source.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}