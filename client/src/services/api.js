import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  timeout: 10000,
});

export const searchStations = async (query) => {
  const response = await api.get("/api/trains/stations/search", {
    params: { query },
  });
  return response.data;
};

export default api;
