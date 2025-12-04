import express from "express";
import crypto from "crypto";
import Booking from "../models/Booking.js";
import { getWeatherForDate } from "../services/weatherService.js";
import { DEFAULT_CITY } from "../config.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    let {
      customerName,
      numberOfGuests,
      bookingDate,
      bookingTime,
      cuisinePreference,
      specialRequests,
      city,
      seatingPreference,
      status
    } = req.body;

    if (!customerName || !numberOfGuests || !bookingDate || !bookingTime || !cuisinePreference) {
      return res.status(400).json({ message: "Missing required booking fields" });
    }

    const now = new Date();
    const lowerDate = String(bookingDate).toLowerCase();

    let dateObj;
    if (lowerDate.includes("today") || lowerDate.includes("aaj")) {
      dateObj = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    } else if (lowerDate.includes("tomorrow") || lowerDate.includes("kal")) {
      dateObj = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    } else if (lowerDate.includes("day after") || lowerDate.includes("parso")) {
      dateObj = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2);
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(bookingDate)) {
      dateObj = new Date(bookingDate);
    } else {
      dateObj = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }

    let timeStr = String(bookingTime).toLowerCase().trim();
    if (!timeStr) timeStr = "19:00";

    let hours = 19;
    let minutes = 0;

    const timeMatch = timeStr.match(/(\d{1,2})(?::(\d{1,2}))?/);
    if (timeMatch) {
      hours = parseInt(timeMatch[1], 10);
      minutes = timeMatch[2] ? parseInt(timeMatch[2], 10) : 0;

      const hasPm = timeStr.includes("pm");
      const hasAm = timeStr.includes("am");
      if (hasPm && hours < 12) hours += 12;
      if (hasAm && hours === 12) hours = 0;
    }

    const normalizedTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;

    const weather = await getWeatherForDate(dateObj, city || DEFAULT_CITY);

    const booking = await Booking.create({
      bookingId: crypto.randomUUID(),
      customerName,
      numberOfGuests,
      bookingDate: dateObj,
      bookingTime: normalizedTime,
      cuisinePreference,
      specialRequests: specialRequests || "",
      weatherInfo: weather,
      seatingPreference: seatingPreference || "indoor",
      status: status || "confirmed"
    });

    res.status(201).json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create booking" });
  }
});

router.get("/", async (_req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.id });
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch booking" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const booking = await Booking.findOneAndDelete({ bookingId: req.params.id });
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking cancelled", booking });
  } catch (err) {
    res.status(500).json({ message: "Failed to cancel booking" });
  }
});

export default router;
