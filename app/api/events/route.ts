import dbConnect from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import { Event } from "@/database/event.model";
import { v2 as cloudinary } from "cloudinary";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const formData = await req.formData();

    let event;

    try {
      const rawEntries = Object.fromEntries(formData.entries());

      // Trim whitespace from all form-data keys so "mode " becomes "mode"
      event = Object.fromEntries(
        Object.entries(rawEntries).map(([key, value]) => [key.trim(), value]),
      );

      console.log("parsed formedData:", event);
    } catch {
      return NextResponse.json(
        { message: "Invalid JSON data format" },
        { status: 400 },
      );
    }

    const imageValue = formData.get("image");

    if (!imageValue) {
      return NextResponse.json(
        { message: "Image is required" },
        { status: 400 },
      );
    }

    let buffer: Buffer;

    if (typeof imageValue === "string") {
      // Image sent as a string path/URL — fetch it and upload to Cloudinary
      const response = await fetch(imageValue);
      if (!response.ok) {
        return NextResponse.json(
          { message: "Failed to fetch image from URL" },
          { status: 400 },
        );
      }
      const arrayBuffer = await response.arrayBuffer();
      buffer = Buffer.from(arrayBuffer);
    } else if (imageValue instanceof File) {
      // Actual file upload — convert to buffer
      const arrayBuffer = await imageValue.arrayBuffer();
      buffer = Buffer.from(arrayBuffer);
    } else {
      return NextResponse.json(
        { message: "Invalid image format" },
        { status: 400 },
      );
    }

    // Upload buffer to Cloudinary
    //Cloudinary Docs
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { resource_type: "image", folder: "DevEvent" },
          (error, results) => {
            if (error) return reject(error);
            resolve(results);
          },
        )
        .end(buffer);
    });

    const imageUrl = (uploadResult as { secure_url: string }).secure_url;
    event.image = imageUrl;

    const createdEvent = await Event.create(event);

    return NextResponse.json(
      { message: "Event Created Successfully", event: createdEvent },
      { status: 201 },
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      {
        message: "Event Creation Failed ",
        error: e instanceof Error ? e.message : "Unknown",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    await dbConnect();

    const events = await Event.find().sort({ createdAt: -1 });
    return NextResponse.json(
      { message: "Event fetched successfully ", events },
      { status: 200 },
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { message: "Event fetching failed ", error: e },
      { status: 500 },
    );
  }
}

// routes that accepts a slug as input -> returns the event details
