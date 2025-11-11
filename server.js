const express = require("express");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3000;

// Connect to RDS database (you’ll fill env vars in EC2 user-data later)
const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "demo"
});

db.connect(err => {
  if (err) {
    console.error("❌ DB connection failed:", err);
  } else {
    console.log("✅ Connected to database");
  }
});

// Root route
app.get("/", (req, res) => {
  db.query("SELECT NOW() AS now", (err, result) => {
    if (err) return res.send("DB Error: " + err);
    res.send(`<h2>✅ Hello from EC2 App!</h2><p>DB Time: ${result[0].now}</p>`);
  });
});

app.listen(port, () => console.log(`App running on port ${port}`));
