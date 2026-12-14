import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Liveness probe for the container healthcheck.
export async function GET() {
  return NextResponse.json({ status: "ok", service: "bridge-web" });
}
