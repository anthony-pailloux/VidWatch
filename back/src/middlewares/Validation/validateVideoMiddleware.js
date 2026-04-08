import { validateCreateVideo } from "../../services/videoValidation.service.js";

export function validateCreateVideoMiddleware(req, res, next) {
  if (!req.file) {
    return res.status(400).json({
      error: "Aucune vidéo n'a été uploadée",
    });
  }

  const result = validateCreateVideo(req.body, req.file);
  if (!result.ok) {
    return res.status(400).json({ error: result.message });
  }

  next();
}
