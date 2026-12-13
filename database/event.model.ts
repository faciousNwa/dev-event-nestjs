import mongoose, { Schema, Document, Model, SaveOptions } from "mongoose";

export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IEventModel extends Model<IEvent> {}

const eventSchema = new Schema<IEvent, IEventModel>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, trim: true },
    description: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    venue: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    time: { type: String, required: true, trim: true },
    mode: { type: String, required: true, trim: true },
    audience: { type: String, required: true, trim: true },
    agenda: { type: [String], required: true },
    organizer: { type: String, required: true, trim: true },
    tags: { type: [String], required: true },
  },
  { timestamps: true }
);

// Unique index on slug to prevent duplicate event URLs
eventSchema.index({ slug: 1 }, { unique: true });

eventSchema.pre("save" as const, async function (this: IEvent, _opts: SaveOptions) {
  // Generate a URL-friendly slug from the title.
  // Only regenerate when the title changes or the slug is missing.
  if (this.isModified("title") || !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "") // remove special characters
      .replace(/[\s_-]+/g, "-") // replace spaces/underscores with hyphens
      .replace(/^-+|-+$/g, ""); // trim leading/trailing hyphens

    // Reject titles that produce an empty slug (e.g., only non-ASCII characters)
    if (!this.slug) {
      throw new Error(
        "Title must contain at least one alphanumeric character to generate a valid slug"
      );
    }
  }

  // Validate that all required string fields are present and non-empty
  const requiredStringFields: Array<keyof IEvent> = [
    "title",
    "description",
    "overview",
    "image",
    "venue",
    "location",
    "date",
    "time",
    "mode",
    "audience",
    "organizer",
  ];

  for (const field of requiredStringFields) {
    const value = (this as unknown as Record<string, string>)[field];
    if (!value || value.trim() === "") {
      throw new Error(`${field} is required and cannot be empty`);
    }
  }

  // Validate and normalize date to ISO format
  if (this.isModified("date")) {
    const parsed = new Date(this.date);
    if (isNaN(parsed.getTime())) {
      throw new Error("Invalid date format");
    }
    this.date = parsed.toISOString();
  }

  // Validate and normalize time to HH:mm format
  if (this.isModified("time")) {
    if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(this.time)) {
      throw new Error("Time must be in HH:mm format");
    }
  }
});

export const Event =
  mongoose.models.Event || mongoose.model<IEvent, IEventModel>("Event", eventSchema);
