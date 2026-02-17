# RailBook

RailBook is a full MERN stack (now running Node/React) train search application that uses RailRadar API data to deliver real-time Indian Railways schedules. The frontend is built with React + Vite and styled with Tailwind CSS.

## Features

- Search trains between stations by date
- Real-time train tracking and schedules via RailRadar API
- Simulated fares and seat availability for each class
- Responsive UI with React Router and Tailwind CSS

## Project Structure

```
.
├── client
│   ├── src
│   └── package.json
├── server
│   ├── controllers
│   ├── models
│   ├── routes
│   └── package.json
└── package.json
```

## Prerequisites

- Node.js 18+
- RailRadar account with an API key

## Environment Variables

### Backend (`/server/.env`)

```
PORT=5000
RAILRADAR_API_KEY=your_railradar_api_key
RAILRADAR_BASE_URL=https://api.railradar.org
CORS_ORIGIN=http://localhost:5173
```

### Frontend (`/client/.env`)

```
VITE_API_URL=http://localhost:5000
```

## Installation

```bash
npm install
npm --prefix server install
npm --prefix client install
```

## Running the App

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API Endpoint

`GET /api/trains/search?source=NDLS&destination=BCT&date=2024-06-01`

Returns live train results with simulated fares and seat availability.

## Notes

- Fares and seats are simulated and should be treated as estimates.
- Keep `.env` files private and never commit real API keys.
