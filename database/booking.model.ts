import mongoose, { Schema, Document, Model, Types, SaveOptions } from "mongoose";
import { Event } from "./event.model";

export interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBookingModel extends Model<IBooking> {}

const bookingSchema = new Schema<IBooking, IBookingModel>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
  },
  { timestamps: true }
);

// Index on eventId for faster lookup of bookings per event
bookingSchema.index({ eventId: 1 });

bookingSchema.pre("save" as const, async function (this: IBooking, _opts: SaveOptions) {
  // Validate email format
  if (this.email.length > 254) {
    throw new Error("Email must be 254 characters or fewer");
  }

  // Linear-time email validation (no nested quantifiers to prevent ReDoS).
  // Accepts plus-addressed aliases (alex+events@example.com) and
  // domain suffixes longer than 3 characters (user@example.technology).
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(this.email)) {
    throw new Error("Invalid email format");
  }

  // Verify the referenced event exists before creating the booking
  const eventExists = await Event.exists({ _id: this.eventId });
  if (!eventExists) {
    throw new Error(`Event with id ${this.eventId} does not exist`);
  }
});

export const Booking =
  mongoose.models.Booking ||
  mongoose.model<IBooking, IBookingModel>("Booking", bookingSchema);
