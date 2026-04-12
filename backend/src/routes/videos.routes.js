import { Router } from "express";
import { pool } from "../db/pool.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    // rows contient un tableau avec toutes les videos en bdd
    const [rows] = await pool.execute("SELECT id, title FROM videos LIMIT 20");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
