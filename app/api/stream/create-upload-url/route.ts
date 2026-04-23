/*
File: app/api/stream/create-upload-url/route.ts
Version: v1.0
Updated: 2026-04-23 [Europe/Istanbul]
Status: STEP 2 READY - CLOUDFLARE DIRECT UPLOAD URL API
*/

import { NextRequest, NextResponse } from "next/server";

type CreateUploadBody = {
  title?: string;
  contentType?: "film" | "series" | "trailer";
  maxDurationSeconds?: number;
  creator?: string;
};

type CloudflareDirectUploadResponse = {
  result?: {
    uid?: string;
    uploadURL?: string;
    preview?: string;
    thumbnail?: string;
    readyToStream?: boolean;
    status?: {
      state?: string;
      pctComplete?: string;
    };
  };
  success?: boolean;
  errors?: Array<{ message?: string }>;
  messages?: Array<{ message?: string }>;
};

function getEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export async function POST(req: NextRequest) {
  try {
    const accountId = getEnv("CLOUDFLARE_ACCOUNT_ID");
    const apiToken = getEnv("CLOUDFLARE_STREAM_TOKEN");

    const body = (await req.json().catch(() => ({}))) as CreateUploadBody;

    const title = body.title?.trim() || "CINENTO Upload";
    const contentType = body.contentType || "film";
    const maxDurationSeconds =
      typeof body.maxDurationSeconds === "number"
        ? body.maxDurationSeconds
        : 60 * 60 * 4; // 4 hours default
    const creator = body.creator?.trim() || "cinento-admin";

    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/stream/direct_upload`;

    const payload = {
      maxDurationSeconds,
      creator,
      scheduledDeletion: null,
      meta: {
        name: title,
        contentType,
        source: "cinento-admin-upload",
      },
    };

    const cfResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const data =
      (await cfResponse.json().catch(() => null)) as CloudflareDirectUploadResponse | null;

    if (!cfResponse.ok || !data?.success) {
      const message =
        data?.errors?.[0]?.message ||
        data?.messages?.[0]?.message ||
        "Failed to create Cloudflare direct upload URL.";

      return NextResponse.json(
        {
          success: false,
          error: message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        uploadURL: data.result?.uploadURL || null,
        uid: data.result?.uid || null,
        preview: data.result?.preview || null,
        thumbnail: data.result?.thumbnail || null,
        readyToStream: data.result?.readyToStream || false,
        status: data.result?.status?.state || "pending",
      },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown server error.";

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}