import path from "node:path";
import { mediaUploadDir } from "../../config/env.js";
import { getVideoById } from "../../models/videos.model.js";

export default async function getVideoFile(req, res) {
  try {
    const row = await getVideoById(req.params.id);
    if (!row) return res.status(404).json({ error: "Vidéo introuvable" });
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
}
