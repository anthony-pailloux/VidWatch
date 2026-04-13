import { pool } from "../db/pool.js";
// import { getVideoById } from "../../"


// retourne la vidéo par son id
export async function getVideoById(id) {
  const [rows] = await pool.execute(
    "SELECT filename FROM videos WHERE id = ? LIMIT 1",
    [id],
  );
  return rows[0] ?? null;
}

// retourne toutes les vidéos
export async function getVideos() {
  const [rows] = await pool.execute("SELECT id, title FROM videos LIMIT 6");
  return rows;

}
