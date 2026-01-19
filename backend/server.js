const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const pool = require("./db"); // our DB connection

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// POST route to save customer booking
app.post("/api/bookings", async (req, res) => {
  const {
    name,
    age,
    members,
    place,
    pickupDate,
    dropDate,
    pickupLocation,
    contact,
    email,
  } = req.body;

  try {
    const query = `
      INSERT INTO customers
      (name, age, members, place, pickup_date, drop_date, pickup_location, contact, email)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *
    `;

    const values = [
      name,
      age,
      members,
      place,
      pickupDate,
      dropDate,
      pickupLocation,
      contact,
      email,
    ];

    const result = await pool.query(query, values);

    res.status(201).json({ message: "Booking saved!", data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// GET route to retrieve all bookings
app.get("/api/bookings", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM customers ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
