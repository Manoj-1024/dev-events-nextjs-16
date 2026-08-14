import { connectDB } from "@/dbconfig/dbConfig";
import Event from "@/models/Event";
import { NextRequest, NextResponse } from "next/server";

const createSlug = (value: string) =>
  String(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-]/g, "");

export async function GET(
  req: NextRequest,
  context: { params?: { slug?: string } },
) {
  try {
    await connectDB();

    const slug = context.params?.slug || new URL(req.url).pathname.split("/").pop() || "";
    if (!slug) {
      return NextResponse.json({ message: "Slug is required" }, { status: 400 });
    }

    let event = await Event.findOne({ slug });
    if (!event) {
      const legacyEvent = await Event.findOne({ slug: { $exists: false } });
      if (legacyEvent && createSlug(legacyEvent.title) === slug) {
        legacyEvent.slug = slug;
        await legacyEvent.save();
        event = legacyEvent;
      }
    }

    if (!event) {
      return NextResponse.json({ message: "Event not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Event fetched successfully", event });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : JSON.stringify(err);
    return NextResponse.json(
      { message: "Error fetching event by slug", error: errorMessage },
      { status: 500 },
    );
  }
}
