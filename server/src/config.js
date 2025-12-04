import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT || 5000;
export const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/vaiu_restaurant";
export const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY || "";
export const DEFAULT_CITY = "Delhi,IN";
