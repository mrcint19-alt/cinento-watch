/*
File: app/films/page.tsx
Version: v1.0
Updated: 2026-04-21
Status: FILMS PAGE
*/

import Link from "next/link";

const films = [
  {
    id: "1",
    title: "Silent Borders",
    image: "https://picsum.photos/400/250",
  },
  {
    id: "2",
    title: "Lost Identity",
    image: "https://picsum.photos/401/250",
  },
];

export default function FilmsPage() {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl font-bold mb-8">Films</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {films.map((film) => (
          <Link
            key={film.id}
            href={`/watch/${film.id}`}
            className="bg-zinc-900 rounded-xl overflow-hidden hover:scale-105 transition"
          >
            <img src={film.image} alt={film.title} />
            <div className="p-4">
              <h2 className="text-lg">{film.title}</h2>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}