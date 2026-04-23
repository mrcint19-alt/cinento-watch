/*
File: app/api/content/update/route.ts
Version: v1.0
Updated: 2026-04-23 [Europe/Istanbul]
Status: STEP 7 - UPDATE CONTENT API
*/

import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "app/data/films.json");

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      id,
      title,
      slug,
      description,
      poster,
      genre,
      year,
      duration,
      type,
      season,
      episode,
    } = body;

    if (!id || !title || !slug) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields",
        },
        { status: 400 }
      );
    }

    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        {
          success: false,
          error: "films.json not found",
        },
        { status: 404 }
      );
    }

    const raw = fs.readFileSync(filePath, "utf-8");
    const items = JSON.parse(raw);

    if (!Array.isArray(items)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid films.json format",
        },
        { status: 500 }
      );
    }

    let found = false;

    const updatedItems = items.map((item) => {
      if (item.id === id) {
        found = true;

        return {
          ...item,
          title,
          slug,
          description,
          poster,
          genre,
          year,
          duration,
          type,
          season: type === "series" ? season || "" : "",
          episode: type === "series" ? episode || "" : "",
          updatedAt: new Date().toISOString(),
        };
      }

      return item;
    });

    if (!found) {
      return NextResponse.json(
        {
          success: false,
          error: "Content not found",
        },
        { status: 404 }
      );
    }

    fs.writeFileSync(filePath, JSON.stringify(updatedItems, null, 2));

    return NextResponse.json({
      success: true,
      message: "Content updated successfully",
    });
  } catch (error) {
    console.error("UPDATE CONTENT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update content",
      },
      { status: 500 }
    );
  }
}