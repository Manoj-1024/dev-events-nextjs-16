import { connectDB } from "@/dbconfig/dbConfig";
import Event  from "@/models/Event";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const contentType = req.headers.get("content-type") ?? "";
    let event: Record<string, unknown>;

    if (contentType.includes("application/json")) {
      event = await req.json();
    } else {
      const formData = await req.formData();
      event = Object.fromEntries(formData.entries());
    }

    const file = event.image as File | undefined;
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "dev-event");
    }

    const arrayBuffer = await file?.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer || []);
    
    const uploadResult = await new Promise<{ secure_url: string }>((resolve, reject) => {
      const cloudinary = require("cloudinary").v2;
      cloudinary.config({ response_type: "json" });
      cloudinary.uploader.upload_stream({ resource_type: "image" }, (error: any, result: any) => {
        if (error) {
            reject(error);
        } else {
            resolve(result);
        }

      }).end(buffer);
    });

    event.image  = (uploadResult as { secure_url: string }).secure_url;
    event.slug = String(event.title)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9\-]/g, "");

    const createdEvent = await Event.create(event);
    return NextResponse.json(createdEvent, { status: 201 });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : JSON.stringify(err);
    return NextResponse.json(
      { message: "Error while creating event", error: errorMessage },
      { status: 500 },
    );
  }
}


const createSlug = (value: string) =>
  String(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-]/g, "");

const ensureUniqueSlug = async (event: any) => {
  const baseSlug = createSlug(event.title || "");
  let slug = baseSlug;
  let index = 1;

  while (await Event.exists({ slug, _id: { $ne: event._id } })) {
    slug = `${baseSlug}-${index++}`;
  }

  event.slug = slug;
  await event.save();
  return event;
};

export async function GET() {
  try {
    await connectDB();
    const events = await Event.find().sort({ createdAt: -1 });

    for (const event of events) {
      if (!event.slug) {
        await ensureUniqueSlug(event);
      }
    }

    return NextResponse.json({ message: "Events fetched successfully", events });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : JSON.stringify(err);
    return NextResponse.json(
      { message: "Error fetching events", error: errorMessage },
      { status: 500 },
    );
  }
}