const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const trainRoutes = require("./routes/trains");
const errorHandler = require("./middleware/errorHandler");

dotenv.config();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  })
);

app.get("/", (req, res) => {
  res.json({ message: "RailBook API is running" });
});

app.use("/api/trains", trainRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`RailBook API listening on port ${PORT} (Running without Database)`);
});
