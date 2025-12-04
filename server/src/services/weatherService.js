import axios from "axios";
import { OPENWEATHER_API_KEY } from "../config.js";

export async function getWeatherForDate(date, city) {
  if (!OPENWEATHER_API_KEY) {
    throw new Error("OPENWEATHER_API_KEY not set");
  }

  const url = `https://api.openweathermap.org/data/2.5/forecast`;
  const resp = await axios.get(url, {
    params: { q: city, appid: OPENWEATHER_API_KEY, units: "metric" }
  });

  const target = new Date(date);
  const list = resp.data.list || [];

  let best = null;
  let bestDiff = Infinity;

  list.forEach(entry => {
    const dt = new Date(entry.dt * 1000);
    const sameDay =
      dt.getUTCFullYear() === target.getUTCFullYear() &&
      dt.getUTCMonth() === target.getUTCMonth() &&
      dt.getUTCDate() === target.getUTCDate();
    if (!sameDay) return;

    const diff = Math.abs(dt.getUTCHours() - 12);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = entry;
    }
  });

  const chosen = best || list[0];
  if (!chosen) {
    return { suggestion: "Weather data not available, indoor is safer.", raw: null };
  }

  const condition = chosen.weather?.[0]?.main?.toLowerCase() || "";
  const description = chosen.weather?.[0]?.description || "";
  const temp = chosen.main?.temp;

  let suggestion;
  if (condition.includes("rain") || condition.includes("storm") || condition.includes("snow")) {
    suggestion = "It might rain. I'd recommend our cozy indoor area.";
  } else if (condition.includes("clear")) {
    suggestion = "The weather looks great! Would you prefer outdoor seating?";
  } else if (condition.includes("cloud")) {
    suggestion = "It looks cloudy but pleasant. Outdoor seating should be fine.";
  } else {
    suggestion = "Weather is mixed. Indoor might be more comfortable.";
  }

  return {
    suggestion,
    raw: {
      condition,
      description,
      temperature: temp,
      dt: chosen.dt,
      city: resp.data.city
    }
  };
}
