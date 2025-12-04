import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    bookingId: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    numberOfGuests: { type: Number, required: true },
    bookingDate: { type: Date, required: true },
    bookingTime: { type: String, required: true },
    cuisinePreference: { type: String, required: true },
    specialRequests: { type: String },
    weatherInfo: { type: Object },
    seatingPreference: { type: String, enum: ["indoor", "outdoor"], required: true },
    status: { type: String, enum: ["confirmed", "pending", "cancelled"], default: "confirmed" }
  },
  { timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" } }
);

export default mongoose.model("Booking", bookingSchema);
