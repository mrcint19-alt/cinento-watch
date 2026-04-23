import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "app/data/films.json");

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({
        success: true,
        items: [],
      });
    }

    const data = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(data);

    return NextResponse.json({
      success: true,
      items: Array.isArray(parsed) ? parsed : [],
    });
  } catch (error) {
    console.error("LIST API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to load content",
      },
      { status: 500 }
    );
  }
}