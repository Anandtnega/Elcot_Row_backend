const pool = require("../db");

exports.getUlbData = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM ulb_gis");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching ulb_gis data:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
