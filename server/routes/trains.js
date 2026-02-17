const express = require("express");
const { searchTrains, getStationSuggestions } = require("../controllers/trainController");

const router = express.Router();

router.get("/search", searchTrains);
router.get("/stations/search", getStationSuggestions);

module.exports = router;
