# Restaurant Voice Booking Agent (Vaiu Internship Assignment)

A small MERN-style app that provides a voice-enabled restaurant booking agent with real-time weather-based seating suggestions.

## Screenshots

![alt text](image-1.png)
![alt text](image-2.png)

## Features

- Voice interaction using Web Speech API (speech-to-text & text-to-speech)
- Conversational flow to collect:
  - Customer name
  - Number of guests
  - Booking date & time
  - Cuisine preference
  - Special requests
  - City (for weather)
  - Indoor vs outdoor seating
- Hindi + English + Hinglish support for natural phrases
- Admin dashboard to:
  - View all bookings
  - Delete bookings
  - See popular cuisines & peak hours (graphs)
  - Export bookings as CSV
- Node.js + Express backend with MongoDB (Mongoose)
- REST API:
  - `POST /api/bookings`
  - `GET /api/bookings`
  - `GET /api/bookings/:id`
  - `DELETE /api/bookings/:id`
- Weather integration via OpenWeatherMap forecast API

## How to Run (Local)

### Backend

1. Install server dependencies:

```powershell
cd server
npm install
```

2. Create `server/.env` (already present in this repo) and set:

```dotenv
MONGO_URI=<your_mongodb_connection_string>
OPENWEATHER_API_KEY=<your_openweather_api_key>
PORT=5000
```

3. Start the backend:

```powershell
cd server
npm run dev
```

You should see `MongoDB connected` and `Server listening on port 5000`.

### Frontend

- Open `client/public/index.html` directly in Chrome, or
- In VS Code, right‑click `client/public/index.html` → **Open with Live Server**.

## Testing with Postman (optional)

### Create a booking

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/bookings`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**

```json
{
  "bookingId": "BK-0001",
  "customerName": "Suraj Singh",
  "numberOfGuests": 2,
  "bookingDate": "2025-12-10",
  "bookingTime": "19:30",
  "cuisinePreference": "Indian",
  "specialRequests": "Window seat",
  "city": "Delhi",
  "seatingPreference": "indoor"
}
```

The server will:

- Call OpenWeather using `OPENWEATHER_API_KEY` from `server/.env` (no Postman env needed)
- Compute a weather‑based seating suggestion
- Store the booking in MongoDB and return the saved document

### Get all bookings

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/bookings`

### Get booking by id

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/bookings/:id`

Example:

```text
http://localhost:5000/api/bookings/69300e0a563ea09336da989d
```

### Delete a booking

- **Method:** `DELETE`
- **URL:** `http://localhost:5000/api/bookings/:id`

> Note: All external API keys and database URIs are read only from `server/.env`; you do **not** need to configure them in Postman.
- Bookings stored in MongoDB with `weatherInfo` and `seatingPreference`

## Prerequisites

- Node.js (>= 18)
- MongoDB (local or Atlas)
- OpenWeatherMap API key
- Chrome browser (for Web Speech API)

## How to Use

1. Start MongoDB and the backend server.
2. Serve the frontend and open it in Chrome.
3. Click "Hold to Speak" and follow the agents prompts:
   - It will ask for your name, guests, date, time, cuisine, special requests, and city.
   - It calls the backend, which calls OpenWeatherMap, and then suggests indoor/outdoor seating.
4. Confirm the booking. The backend saves it in MongoDB and returns a booking ID.
