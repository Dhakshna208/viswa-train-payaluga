const { getTrainsFromApi, searchStations } = require("../services/irctcService");
const { buildClasses } = require("../utils/fareSimulator");

const normalizeTrain = (train, source, destination) => {
  const classCodes =
    train.class_type ||
    train.classType ||
    train.available_classes ||
    train.availableClasses ||
    train.classes ||
    [];

  const daysOfRun =
    train.run_days ||
    train.days ||
    train.train_run_days ||
    train.running_days ||
    [];

  return {
    trainNumber:
      train.train_number ||
      train.trainNumber ||
      train.number ||
      train.train_no ||
      "N/A",
    trainName: train.train_name || train.trainName || train.name || "Unknown",
    source,
    destination,
    departureTime:
      train.from_std ||
      train.departure_time ||
      train.departureTime ||
      train.departure ||
      "--",
    arrivalTime:
      train.to_sta ||
      train.arrival_time ||
      train.arrivalTime ||
      train.arrival ||
      "--",
    duration: train.duration || train.travel_time || train.travelTime || "--",
    daysOfRun: Array.isArray(daysOfRun) ? daysOfRun : [],
    classes: buildClasses(Array.isArray(classCodes) ? classCodes : []),
  };
};

const searchTrains = async (req, res, next) => {
  try {
    const source = (req.query.source || "").trim().toUpperCase();
    const destination = (req.query.destination || "").trim().toUpperCase();
    const date = (req.query.date || "").trim();

    if (!source || !destination || !date) {
      return res.status(400).json({ message: "source, destination, and date are required" });
    }

    // Direct API call without database caching
    const apiTrains = await getTrainsFromApi({ source, destination, date });
    const results = apiTrains.map((train) => normalizeTrain(train, source, destination));

    return res.json({ source, destination, date, cached: false, results });
  } catch (error) {
    return next(error);
  }
};

const getStationSuggestions = async (req, res, next) => {
  try {
    const { query } = req.query;
    if (!query || query.length < 2) {
      return res.json([]);
    }
    const stations = await searchStations(query);
    return res.json(stations);
  } catch (error) {
    return next(error);
  }
};

module.exports = { searchTrains, getStationSuggestions };
