
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Test backend and database connection
app.get("/api/health", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT NOW() AS current_time"
    );

    res.json({
      success: true,
      message: "Smart Bin Backend Connected to Neon!",
      databaseTime: result.rows[0].current_time,
    });
  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// Get all registered bins
app.get("/api/bins", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM bins ORDER BY bin_id"
    );

    res.json({
      success: true,
      count: result.rows.length,
      bins: result.rows,
    });
  } catch (error) {
    console.error("Error fetching bins:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve bins",
    });
  }
});


// Get all sensor readings
app.get("/api/sensor-readings", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        s.reading_id,
        b.bin_name,
        b.location,
        s.fill_level,
        s.weight,
        s.gas_level,
        s.recorded_at
      FROM sensor_readings s
      JOIN bins b ON s.bin_id = b.bin_id
      ORDER BY s.recorded_at DESC
    `);

    res.json({
      success: true,
      count: result.rows.length,
      readings: result.rows,
    });
  } catch (error) {
    console.error("Error fetching sensor readings:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve sensor readings",
    });
  }
});

// Get all Smart Bin alerts
app.get("/api/alerts", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        a.alert_id,
        b.bin_name,
        b.location,
        a.alert_type,
        a.message,
        a.severity,
        a.is_resolved,
        a.created_at
      FROM alerts a
      JOIN bins b ON a.bin_id = b.bin_id
      ORDER BY a.created_at DESC
    `);

    res.json({
      success: true,
      count: result.rows.length,
      alerts: result.rows,
    });
  } catch (error) {
    console.error("Error fetching alerts:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve alerts",
    });
  }
});

 // Add a new sensor reading
app.post("/api/sensor-readings", async (req, res) => {
  try {
    const { bin_id, fill_level, weight, gas_level } = req.body;

    if (
      !Number.isInteger(Number(bin_id)) ||
      fill_level === undefined ||
      weight === undefined ||
      gas_level === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide bin_id, fill_level, weight and gas_level",
      });
    }

    const result = await pool.query(
      `INSERT INTO sensor_readings
       (bin_id, fill_level, weight, gas_level)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [bin_id, fill_level, weight, gas_level]
    );

    res.status(201).json({
      success: true,
      message: "Sensor reading added successfully!",
      reading: result.rows[0],
    });
  } catch (error) {
    console.error("Error adding sensor reading:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to add sensor reading",
    });
  }
});

// Update bin status
app.patch("/api/bins/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "Active",
      "Inactive",
      "Maintenance"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Use Active, Inactive or Maintenance."
      });
    }

    const result = await pool.query(
      `UPDATE bins
       SET status = $1
       WHERE bin_id = $2
       RETURNING *`,
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Bin not found"
      });
    }

    res.json({
      success: true,
      message: "Bin status updated successfully!",
      bin: result.rows[0]
    });

  } catch (error) {
    console.error("Error updating bin:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update bin status"
    });
  }
});

// Start the backend server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Smart Bin Backend running on port ${PORT}`);
});