/*
File: app/api/films/delete/route.ts
Version: v1.0
Updated: 2026-04-22 [Europe/Istanbul]
Status: DELETE FILM API - JSON STORAGE
*/

import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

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

function getFilmsFilePath() {
  return path.join(process.cwd(), "app", "data", "films.json");
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const id = String(formData.get("id") || "").trim();

    if (!id) {
      return new NextResponse("Missing film id.", { status: 400 });
    }

    const filePath = getFilmsFilePath();

    if (!fs.existsSync(filePath)) {
      return new NextResponse("Films storage not found.", { status: 404 });
    }

    const raw = fs.readFileSync(filePath, "utf-8");
    const films: Film[] = JSON.parse(raw);

    if (!Array.isArray(films)) {
      return new NextResponse("Invalid films storage format.", { status: 500 });
    }

    const exists = films.some((film) => film.id === id);

    if (!exists) {
      return new NextResponse("Film not found.", { status: 404 });
    }

    const updatedFilms = films.filter((film) => film.id !== id);

    fs.writeFileSync(filePath, JSON.stringify(updatedFilms, null, 2), "utf-8");

    return NextResponse.redirect(new URL("/admin/films", req.url), 303);
  } catch (error) {
    console.error("DELETE FILM ERROR:", error);
    return new NextResponse("Failed to delete film.", { status: 500 });
  }
 }
   onClick={(e) => {
   if (!confirm("Are you sure you want to delete this film?")) {
    e.preventDefault();
  }
}}