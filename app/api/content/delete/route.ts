/*
File: app/api/content/delete/route.ts
Version: v1.0
Updated: 2026-04-23 [Europe/Istanbul]
Status: STEP 6 - DELETE CONTENT API
*/

import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "app/data/films.json");

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id } = body;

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

    const updated = items.filter((item) => item.id !== id);

    fs.writeFileSync(filePath, JSON.stringify(updated, null, 2));

    return NextResponse.json({
      success: true,
      message: "Content deleted successfully",
    });
  } catch (error) {
    console.error("DELETE CONTENT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete content",
      },
      { status: 500 }
    );
  }
}