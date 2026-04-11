import express from "express";
import { pool } from "./db/pool.js";

const app = express();
const port = 4000;

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

const server = app.listen(port, () => {
  console.log(`Serveur OK sur le port ${port}`);
});

server.on("error", (err) => {
  console.error("Impossible de démarrer le serveur:", err.message);
  process.exit(1);
});
