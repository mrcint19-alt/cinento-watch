/*
File: app/api/content/get-one/route.ts
Version: v1.0
Updated: 2026-04-23 [Europe/Istanbul]
Status: STEP 7 - GET SINGLE CONTENT API
*/

import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "app/data/films.json");

export async function GET(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing content id",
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

    const item = items.find((entry) => entry.id === id);

    if (!item) {
      return NextResponse.json(
        {
          success: false,
          error: "Content not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      item,
    });
  } catch (error) {
    console.error("GET ONE CONTENT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to load content item",
      },
      { status: 500 }
    );
  }
}