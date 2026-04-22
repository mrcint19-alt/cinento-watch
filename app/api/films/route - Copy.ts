/*
File: app/api/films/route.ts
Version: v1.0
Updated: 2026-04-21
Status: STAGE 3D API READY
*/

import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "app/data/films.json");

export async function GET() {
  const data = fs.readFileSync(filePath, "utf-8");
  return NextResponse.json(JSON.parse(data));
}

export async function POST(req: Request) {
  const body = await req.json();

  const data = fs.readFileSync(filePath, "utf-8");
  const films = JSON.parse(data);

  const newFilm = {
    id: Date.now().toString(),
    ...body,
  };

  films.push(newFilm);

  fs.writeFileSync(filePath, JSON.stringify(films, null, 2));

  return NextResponse.json({ success: true, film: newFilm });
}