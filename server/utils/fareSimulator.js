const classNames = {
  SL: "Sleeper",
  "3A": "AC 3 Tier",
  "2A": "AC 2 Tier",
  "1A": "First AC",
  CC: "AC Chair Car",
  EC: "Executive Chair Car",
  "2S": "Second Sitting",
};

const baseFares = {
  SL: 350,
  "3A": 950,
  "2A": 1350,
  "1A": 1800,
  CC: 700,
  EC: 1600,
  "2S": 250,
};

const generateFare = (code) => {
  const base = baseFares[code] || 500;
  const variance = Math.floor(Math.random() * 250);
  return base + variance;
};

const generateSeats = () => 10 + Math.floor(Math.random() * 51);

const buildClasses = (classCodes) => {
  const codes = Array.isArray(classCodes) && classCodes.length > 0
    ? classCodes
    : ["SL", "3A", "2A"];

  return codes.map((code) => ({
    code,
    name: classNames[code] || code,
    fare: generateFare(code),
    seatsAvailable: generateSeats(),
  }));
};

module.exports = { buildClasses };
