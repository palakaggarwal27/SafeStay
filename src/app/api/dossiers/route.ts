import { NextResponse } from "next/server";
import { INITIAL_DOSSIERS } from "@/lib/dossiers-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const college = searchParams.get("college");
  const query = searchParams.get("q");

  let filtered = [...INITIAL_DOSSIERS];

  if (college && college !== "ALL") {
    filtered = filtered.filter((d) => d.college.toLowerCase() === college.toLowerCase());
  }

  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.address.toLowerCase().includes(q) ||
        d.osint.sentimentTags.some((t) => t.toLowerCase().includes(q))
    );
  }

  return NextResponse.json({
    total: filtered.length,
    dossiers: filtered,
  });
}
