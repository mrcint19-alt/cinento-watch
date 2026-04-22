/*
File: app/admin/films/page.tsx
Version: v2.2
Updated: 2026-04-21 [Europe/Istanbul]
Status: ADMIN FILMS STABILIZED
*/

import Link from "next/link";
import fs from "fs";
import path from "path";
import DeleteFilmButton from "./DeleteFilmButton";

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

export default function AdminFilmsPage() {
  const films = getFilms();

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-yellow-500">
              CINENTO ADMIN
            </p>

            <h1 className="text-3xl md:text-5xl font-bold">
              Films Dashboard
            </h1>

            <p className="mt-4 max-w-2xl text-zinc-400">
              Manage your streaming library and review all available titles in
              CINENTO Watch.
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/films"
              className="rounded-xl border border-zinc-700 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-yellow-500 hover:text-white"
            >
              View Public Library
            </Link>

            <Link
              href="/admin/films/new"
              className="rounded-xl bg-yellow-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-yellow-400"
            >
              + Add Film
            </Link>
          </div>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
            <p className="text-sm text-zinc-400">Total Films</p>
            <p className="mt-3 text-3xl font-bold">{films.length}</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
            <p className="text-sm text-zinc-400">Published</p>
            <p className="mt-3 text-3xl font-bold">{films.length}</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
            <p className="text-sm text-zinc-400">Drafts</p>
            <p className="mt-3 text-3xl font-bold">0</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
            <p className="text-sm text-zinc-400">Platform</p>
            <p className="mt-3 text-3xl font-bold">Watch</p>
          </div>
        </div>

        {films.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8 text-zinc-400">
            No films found yet.
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="border-b border-zinc-800 bg-zinc-900/70 text-zinc-300">
                  <tr>
                    <th className="px-4 py-4 font-medium">Poster</th>
                    <th className="px-4 py-4 font-medium">Title</th>
                    <th className="px-4 py-4 font-medium">Year</th>
                    <th className="px-4 py-4 font-medium">Duration</th>
                    <th className="px-4 py-4 font-medium">Genre</th>
                    <th className="px-4 py-4 font-medium">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {films.map((film) => (
                    <tr
                      key={film.id}
                      className="border-b border-zinc-800 last:border-b-0 hover:bg-zinc-900/50"
                    >
                      <td className="px-4 py-4">
                        <img
                          src={film.poster}
                          alt={film.title}
                          className="h-20 w-14 rounded-lg object-cover"
                        />
                      </td>

                      <td className="px-4 py-4">
                        <div>
                          <p className="font-semibold text-white">
                            {film.title}
                          </p>
                          <p className="mt-1 text-xs text-zinc-500">
                            {film.slug || "-"}
                          </p>
                        </div>
                      </td>

                      <td className="px-4 py-4 text-zinc-300">{film.year}</td>
                      <td className="px-4 py-4 text-zinc-300">
                        {film.duration}
                      </td>
                      <td className="px-4 py-4 text-zinc-300">{film.genre}</td>

                      <td className="px-4 py-4">
                        <div className="flex flex-wrap gap-2">
                          <Link
                            href={`/films/${film.slug}`}
                            className="rounded-lg border border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-yellow-500 hover:text-white"
                          >
                            Watch
                          </Link>

                          <Link
                            href={`/admin/films/${film.id}`}
                            className="rounded-lg border border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-yellow-500 hover:text-white"
                          >
                            Edit
                          </Link>

                          <DeleteFilmButton
                            filmId={film.id}
                            filmTitle={film.title}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}