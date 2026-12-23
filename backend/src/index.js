const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

// ---- Config (all from environment variables) ----
const PORT = Number(process.env.PORT) || 3000;
const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
};

// ---- Connection pool ----
// A pool keeps a few connections open and reuses them, instead of
// opening a brand-new connection for every request.
const pool = mysql.createPool({
  ...dbConfig,
  waitForConnections: true,
  connectionLimit: 10,
});

// ---- Wait for MySQL to be ready ----
// When containers start together, MySQL needs several seconds to boot.
// Without retries, the app would crash on its first connection attempt.
async function waitForDb(retries = 10, delayMs = 3000) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await pool.query("SELECT 1");
      console.log(`Connected to MySQL at ${dbConfig.host}`);
      return;
    } catch (err) {
      console.log(
        `DB not ready (attempt ${attempt}/${retries}): ${err.code || err.message}`
      );
      if (attempt === retries) throw err;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}

// ---- App ----
const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/users", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

app.post("/users", async (req, res) => {
  const name = req.body?.name;
  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ error: "name is required" });
  }

  try {
    // The "?" placeholder makes mysql2 escape the value (prevents SQL injection).
    const [result] = await pool.query("INSERT INTO users (name) VALUES (?)", [
      name.trim(),
    ]);
    res.status(201).json({ id: result.insertId, name: name.trim() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create user" });
  }
});

// ---- Start ----
async function start() {
  try {
    await waitForDb();
  } catch (err) {
    console.error("Could not connect to MySQL, giving up:", err.message);
    process.exit(1);
  }

  const server = app.listen(PORT, () => {
    console.log(`Backend listening on port ${PORT}`);
  });

  // `docker stop` sends SIGTERM: close cleanly instead of being force-killed.
  const shutdown = () => {
    console.log("Shutting down...");
    server.close(() => pool.end().then(() => process.exit(0)));
  };
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}

start();
