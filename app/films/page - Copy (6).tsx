/*
File: app/films/page.tsx
Version: v1.0
Updated: 2026-04-22 [Europe/Istanbul]
Status: FINAL FIXED - PUBLIC FILMS PAGE
*/

import Link from "next/link";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

type Film = {
  id: string;
  title: string;
  slug?: string;
  description?: string;
  poster?: string;
  videoUrl?: string;
  streamUid?: string;
  streamStatus?: string;
  year?: string;
  duration?: string;
  genre?: string;
};

function getFilms(): Film[] {
  const filePath = path.join(process.cwd(), "app", "data", "films.json");

  if (!fs.existsSync(filePath)) {
    return [];
  }

  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(raw);

    if (Array.isArray(parsed)) {
      return parsed;
    }

    return [];
  } catch (error) {
    console.error("Failed to read films.json:", error);
    return [];
  }
}

export default function FilmsPage() {
  const films = getFilms();

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-yellow-500">
              CINENTO WATCH
            </p>

            <h1 className="text-3xl font-bold md:text-5xl">Films Library</h1>

            <p className="mt-4 max-w-2xl text-zinc-400">
              Explore available films and open each title in the CINENTO Watch player.
            </p>
          </div>

          <Link
            href="/admin/films"
            className="rounded-xl border border-zinc-700 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-yellow-500 hover:text-white"
          >
            Admin Films
          </Link>
        </div>

        {films.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8 text-zinc-400">
            No films found yet.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {films.map((film) => (
              <Link
                key={film.id}
                href={`/films/${film.slug || film.id}`}
                className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 transition hover:border-yellow-500"
              >
                <div className="aspect-[2/3] bg-zinc-900">
                  {film.poster ? (
                    <img
                      src={film.poster}
                      alt={film.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-zinc-500">
                      No Poster
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <p className="text-xl font-semibold text-white">
                    {film.title || "-"}
                  </p>

                  <p className="mt-2 text-sm text-zinc-400 line-clamp-3">
                    {film.description || "No description available."}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-zinc-400">
                    {film.year ? (
                      <span className="rounded-full border border-zinc-700 px-3 py-1">
                        {film.year}
                      </span>
                    ) : null}

                    {film.duration ? (
                      <span className="rounded-full border border-zinc-700 px-3 py-1">
                        {film.duration}
                      </span>
                    ) : null}

                    {film.genre ? (
                      <span className="rounded-full border border-zinc-700 px-3 py-1">
                        {film.genre}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-5">
                    <span className="rounded-lg bg-yellow-500 px-4 py-2 text-sm font-semibold text-black">
                      Watch Film
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}