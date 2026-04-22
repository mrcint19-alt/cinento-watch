/*
File: app/films/page.tsx
Version: v2.0
Updated: 2026-04-21 [Europe/Istanbul]
Status: STAGE 3A READY
*/

import Link from "next/link";
import { films } from "@/app/data/films";

export default function FilmsPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.25em] text-yellow-500 mb-3">
            CINENTO WATCH
          </p>
          <h1 className="text-3xl md:text-5xl font-bold">Films</h1>
          <p className="mt-4 max-w-2xl text-zinc-400">
            Curated cinematic works, ready for streaming on CINENTO Watch.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {films.map((film) => (
            <Link
              key={film.id}
              href={`/watch/${film.id}`}
              className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 transition hover:border-yellow-500/50 hover:shadow-[0_0_30px_rgba(234,179,8,0.10)]"
            >
              <div className="aspect-[2/3] overflow-hidden bg-zinc-900">
                <img
                  src={film.poster}
                  alt={film.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-4">
                <h2 className="text-lg font-semibold">{film.title}</h2>

                <div className="mt-2 flex flex-wrap gap-2 text-xs text-zinc-400">
                  <span>{film.year}</span>
                  <span>•</span>
                  <span>{film.duration}</span>
                  <span>•</span>
                  <span>{film.genre}</span>
                </div>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-400">
                  {film.description}
                </p>

                <div className="mt-4 inline-flex items-center text-sm font-medium text-yellow-500">
                  Watch now →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}