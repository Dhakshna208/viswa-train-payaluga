const axios = require("axios");

const getTrainsFromApi = async ({ source, destination, date }) => {
  const apiKey = process.env.RAILRADAR_API_KEY;
  const baseUrl = process.env.RAILRADAR_BASE_URL || "https://api.railradar.org";
  const apiUrl = `${baseUrl}/api/v1/trains/between`;

  if (!apiKey) {
    throw new Error("RAILRADAR_API_KEY is not set");
  }

  try {
    const response = await axios.get(apiUrl, {
      params: {
        from: source,
        to: destination,
      },
      headers: {
        "x-api-key": apiKey,
      },
      timeout: 10000,
    });

    const payload = response.data || {};
    // RailRadar format: { trains: [ { number, name, journeySegment, runDays, availableClasses, ... } ] }
    const list = payload.data?.trains || [];

    const formatMinutes = (mins) => {
      if (mins === undefined || mins === null) return "--";
      const h = Math.floor(mins / 60) % 24;
      const m = mins % 60;
      return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
    };

    if (!Array.isArray(list)) {
      return [];
    }

    return list.map((t) => ({
      ...t,
      // Map RailRadar fields to internal names
      train_number: t.trainNumber,
      train_name: t.trainName,
      from_std: formatMinutes(t.fromStationSchedule?.departureMinutes),
      to_sta: formatMinutes(t.toStationSchedule?.arrivalMinutes),
      duration: t.travelTimeMinutes ? `${Math.floor(t.travelTimeMinutes / 60)}h ${t.travelTimeMinutes % 60}m` : "--",
      run_days: t.runningDays?.days || [],
      // Estimating classes since they might not be in this simple list
      available_classes: t.availableClasses || ["SL", "3A", "2A"],
    }));
  } catch (error) {
    console.error("RailRadar API error:", error.response?.data || error.message);
    throw error;
  }
};

const searchStations = async (query) => {
  const apiKey = process.env.RAILRADAR_API_KEY;
  const baseUrl = process.env.RAILRADAR_BASE_URL || "https://api.railradar.org";
  const apiUrl = `${baseUrl}/api/v1/search/stations`;

  if (!apiKey) {
    throw new Error("RAILRADAR_API_KEY is not set");
  }

  try {
    const response = await axios.get(apiUrl, {
      params: { query },
      headers: { "x-api-key": apiKey },
      timeout: 5000,
    });

    return response.data?.data?.stations || [];
  } catch (error) {
    console.error("RailRadar Station Search error:", error.response?.data || error.message);
    return [];
  }
};

module.exports = { getTrainsFromApi, searchStations };
