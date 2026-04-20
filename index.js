const express = require("express");
const { Pool } = require("pg");
 
const app = express();
const port = process.env.PORT || 3000;
 
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});
 
app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.send(`Test Azure DB time: ${result.rows[0].now}`);
  } catch (err) {
    res.send("DB connection failed: " + err.message);
  }
});
 
app.listen(port, () => console.log("Server running on port " + port));