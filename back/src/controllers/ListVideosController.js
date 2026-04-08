import { pool } from "../db/pool.js";

export async function listVideosController(req, res) {
  try {
    const { title, theme, note, date } = req.query;

    let sql = `
      SELECT
        video.id,
        video.title,
        video.description,
        video.created_at,
        (
          SELECT AVG(note_row.notation)
          FROM notations AS note_row
          WHERE note_row.video_id = video.id
        ) AS avg_note,
        (
          SELECT theme_row.name
          FROM themes AS theme_row
          WHERE theme_row.id = video.theme_id
          LIMIT 1
        ) AS theme
      FROM videos AS video
      WHERE 1 = 1
    `;

    const params = [];

    if (title) {
      sql += " AND video.title LIKE ?";
      params.push(`%${title}%`);
    }
    if (date) {
      sql += " AND DATE(video.created_at) = ?";
      params.push(date);
    }
    if (theme) {
      sql += `
        AND EXISTS (
          SELECT 1 FROM themes AS theme_row
          WHERE theme_row.id = video.theme_id AND theme_row.name = ?
        )
      `;
      params.push(theme);
    }
    if (note) {
      sql += `
        AND (
          SELECT AVG(note_row.notation)
          FROM notations AS note_row
          WHERE note_row.video_id = video.id
        ) >= ?
      `;
      params.push(Number(note));
    }
    const sort = req.query.sort === "rating" ? "rating" : "recent";

    if (sort === "rating") {
      sql += `
    ORDER BY
      (
        SELECT AVG(note_row.notation)
        FROM notations AS note_row
        WHERE note_row.video_id = video.id
      ) DESC,
      video.created_at DESC
  `;
    } else {
      sql += " ORDER BY video.created_at DESC";
    }

    const [rows] = await pool.execute(sql, params);
    return res.status(200).json({ videos: rows });
  } catch (error) {
    console.error("listVideosController error:", error);
    return res.status(500).json({
      error: "Erreur serveur",
      details: error.message,
    });
  }
}
