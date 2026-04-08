import path from "path";
import { pool } from "../db/pool.js";

export async function uploadVideoController(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: "Aucun fichier video reçu",
      });
    }

    const ext = path.extname(req.file.originalname).toLowerCase();
    const correctedMime =
      ext === ".mp4"
        ? "video/mp4"
        : ext === ".webm"
        ? "video/webm"
        : ext === ".mov"
        ? "video/quicktime"
        : req.file.mimetype;

    const { title, description, theme_id: themeIdRaw } = req.body;

    let themeId = null;
    if (themeIdRaw !== undefined && themeIdRaw !== null && String(themeIdRaw).trim() !== "") {
      const parsed = parseInt(String(themeIdRaw), 10);
      if (Number.isNaN(parsed)) {
        return res.status(400).json({ error: "Thème invalide" });
      }
      const [exists] = await pool.execute("SELECT id FROM themes WHERE id = ?", [parsed]);
      if (exists.length === 0) {
        return res.status(400).json({ error: "Thème inconnu" });
      }
      themeId = parsed;
    }

    const [result] = await pool.execute(
      `
      INSERT INTO videos
      (title, description, filename, original_name, mime_type, size, path, theme_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        title ?? null,
        description ?? null,
        req.file.filename,
        req.file.originalname,
        correctedMime,
        req.file.size,
        req.file.path,
        themeId,
      ]
    );

    const videoId = result.insertId;

    let themeName = null;
    if (themeId !== null) {
      const [th] = await pool.execute("SELECT name FROM themes WHERE id = ?", [themeId]);
      themeName = th[0]?.name ?? null;
    }

    return res.status(201).json({
      message: "Vidéo uploadée avec succès",
      video: {
        id: videoId,
        title,
        description,
        theme: themeName,
        theme_id: themeId,
        filename: req.file.filename,
        original_name: req.file.originalname,
        mime_type: correctedMime,
        size: req.file.size,
        path: req.file.path,
      },
    });
  } catch (error) {
    console.error("uploadVideoController error:", error);
    return res.status(500).json({
      error: "Erreur serveur",
      details: error.message,
    });
  }
}

export function testController(req, res) {
  return res.json({
    ok: true,
    message: "Route /api/video/test OK",
  });
}
