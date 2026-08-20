// This API route is disabled because the site uses the mailto fallback for contact submissions.
// Leaving a disabled 410 handler here avoids accidental sends and makes the intent explicit.

import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ error: "This endpoint is disabled. The site uses mailto fallback." }, { status: 410 });
}
