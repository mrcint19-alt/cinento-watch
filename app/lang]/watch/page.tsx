/*
File: app/[lang]/watch/page.tsx
Version: v2.0
Updated: 2026-04-24 [Europe/Istanbul]
Status: WATCH PAGE - FILMS GRID
*/

import fs from "fs";
import path from "path";

type Film = {
  id: string;
  title: string;
  poster: string;
  slug?: string;
};

function getFilms(): Film[] {
  const filePath = path.join(process.cwd(), "app", "data", "films.json");

  if (!fs.existsSync(filePath)) return [];

  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

export default function WatchPage() {
  const films = getFilms();

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "60px",
        background: "#050505",
        color: "white",
      }}
    >
      <h1 style={{ fontSize: "28px", marginBottom: "40px" }}>
        CINENTO WATCH
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {films.map((film) => (
          <a
            key={film.id}
            href={`/films/${film.slug || film.id}`}
            style={{
              textDecoration: "none",
              color: "white",
            }}
          >
            <div>
              <img
                src={film.poster}
                alt={film.title}
                style={{
                  width: "100%",
                  borderRadius: "10px",
                }}
              />
              <p style={{ marginTop: "10px" }}>{film.title}</p>
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}