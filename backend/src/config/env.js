import dotenv from "dotenv";
import path from "path";

dotenv.config();

export const port = Number(process.env.PORT) || 4000;
export const dbHost = process.env.DB_HOST;
export const dbPort =  Number(process.env.DB_PORT) || 3306;
export const dbUser = process.env.DB_USER;
export const dbPassword = process.env.DB_PASSWORD;
export const dbName = process.env.DB_NAME;
// Dossier racine des fichiers média (vidéos) — voir MEDIA_UPLOAD_DIR dans .env
export const mediaUploadDir = path.resolve(
  process.cwd(),
  process.env.MEDIA_UPLOAD_DIR || process.env.UPLOADS_DIR || "src/uploads/videos",
);
	
