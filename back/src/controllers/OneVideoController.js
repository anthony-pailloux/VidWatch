import { pool } from "../db/pool.js";

export async function OneVideoController(req, res) {
  try {
    const { id } = req.params;

    const [rows] = await pool.execute(
      `
      SELECT
        video.id,
        video.title,
        video.description,
        video.filename,
        video.original_name,
        video.mime_type,
        video.size,
        video.path,
        video.created_at,
        video.theme_id,
        theme_row.name AS theme
      FROM videos AS video
      LEFT JOIN themes AS theme_row ON theme_row.id = video.theme_id
      WHERE video.id = ?
      `,
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({
        error: "Vidéo introuvable",
      });
    }

    return res.status(200).json({
      video: rows[0],
    });
  } catch (error) {
    console.error("readVideoController error:", error);

    return res.status(500).json({
      error: "Erreur serveur",
      details: error.message,
    });
  }
}
