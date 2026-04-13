import { getVideos } from "../../models/videos.model.js";

export default async function getVideosList(req, res) {
  try {
    const rows = await getVideos();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
}
