
const express = require("express");
const mysql = require("mysql2");

const app = express();

// ✅ Middleware to parse JSON body
app.use(express.json());

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "caboose.proxy.rlwy.net", // Public host for local testing
  port: 35596, // DB port
  user: "root",
  password: "TFZKnngSYHtrlNRvWHRbtIGoFbYlanLb",
  database: "railway", // ✅ Correct schema name
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  }
  console.log("MySQL Connected...");
});

// ✅ Root route
app.get("/", (req, res) => {
  res.send("API is running... Use POST /addSchool to add data.");
});

// ✅ Add School route
app.post("/addSchool", (req, res) => {
  const { name, address, latitude, longitude } = req.body || {};

  if (!name || !address || latitude === undefined || longitude === undefined) {
    return res.status(400).json({ error: "Invalid input data" });
  }

  const checkSql = "SELECT * FROM schools WHERE name = ?";
  db.query(checkSql, [name], (err, rows) => {
    if (err) return res.status(500).json({ error: "Database error" });

    if (rows.length > 0) {
      return res.status(400).json({ error: "School already exists" });
    }

    const sql =
      "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, address, latitude, longitude], (err, result) => {
      if (err) return res.status(500).json({ error: "Database error" });
      res.json({ message: "School added successfully", id: result.insertId });
    });
  });
});

// ✅ List Schools route
app.get("/listSchools", (req, res) => {
  const { latitude, longitude } = req.query;

  if (!latitude || !longitude) {
    return res
      .status(400)
      .json({ error: "Latitude and longitude are required" });
  }

  const sql = "SELECT * FROM schools";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });

    function getDistance(lat1, lon1, lat2, lon2) {
      const R = 6371;
      const dLat = ((lat2 - lat1) * Math.PI) / 180;
      const dLon = ((lon2 - lon1) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
          Math.cos((lat2 * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    }

    const sorted = results
      .map((school) => ({
        ...school,
        distance: getDistance(
          latitude,
          longitude,
          school.latitude,
          school.longitude,
        ),
      }))
      .sort((a, b) => a.distance - b.distance);

    res.json(sorted);
  });
});

// ✅ Start server on API port (not DB port)
app.listen(3000, () => console.log("Server running on port 3000"));

