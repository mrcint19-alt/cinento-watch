/*
File: app/films/[slug]/page.tsx
Version: v2.0
Updated: 2026-04-21 [Europe/Istanbul]
Status: WATCH PAGE PRO READY
*/

import Link from "next/link";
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
  const hasPoster = !!film.poster;

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="border-b border-zinc-800 bg-gradient-to-b from-zinc-950 via-black to-black">
        <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <Link
              href="/films"
              className="rounded-xl border border-zinc-700 px-4 py-2 text-sm text-zinc-200 transition hover:border-yellow-500 hover:text-white"
            >
              ← Back to Films
            </Link>

            <Link
              href="/admin/films"
              className="rounded-xl border border-zinc-700 px-4 py-2 text-sm text-zinc-200 transition hover:border-yellow-500 hover:text-white"
            >
              Admin Dashboard
            </Link>
          </div>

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
            {film.streamStatus ? (
              <>
                <span>•</span>
                <span className="capitalize">{film.streamStatus}</span>
              </>
            ) : null}
          </div>

          <p className="max-w-3xl text-zinc-300 leading-8">{film.description}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
          <aside>
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
              {hasPoster ? (
                <img
                  src={film.poster}
                  alt={film.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] items-center justify-center text-zinc-500">
                  No poster
                </div>
              )}
            </div>

            <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
              <h2 className="text-lg font-semibold">Film Info</h2>

              <div className="mt-4 space-y-3 text-sm text-zinc-300">
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-500">Year</span>
                  <span>{film.year}</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-zinc-500">Duration</span>
                  <span>{film.duration}</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-zinc-500">Genre</span>
                  <span>{film.genre}</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-zinc-500">Slug</span>
                  <span>{film.slug || "-"}</span>
                </div>
              </div>
            </div>
          </aside>

          <div>
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-black shadow-2xl">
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

            <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
              <h2 className="text-xl font-semibold">Synopsis</h2>
              <p className="mt-4 leading-8 text-zinc-300">{film.description}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}