const VIDEO_EXTENSIONS = [".mp4", ".webm", ".mov"];
const MAX_TITLE = 255;
const MAX_DESCRIPTION = 500;
const MAX_FILE_BYTES = 200 * 1024 * 1024;
const MAX_FILE_MO = 200;

export function validateCreateVideo(body, file) {
  const title = String(body?.title ?? "").trim();
  if (!title) return { ok: false, message: "Le titre est obligatoire" };
  if (title.length > MAX_TITLE) {
    return { ok: false, message: "Le titre ne doit pas dépasser 255 caractères" };
  }

  const description = String(body?.description ?? "").trim();
  if (description.length > MAX_DESCRIPTION) {
    return {
      ok: false,
      message: "La description ne doit pas dépasser 500 caractères",
    };
  }

  const originalName = String(file?.originalname ?? "").trim();
  if (!originalName) return { ok: false, message: "Le nom original est obligatoire" };
  if (originalName.length > MAX_TITLE) {
    return {
      ok: false,
      message: "Le nom original ne doit pas dépasser 255 caractères",
    };
  }

  const dot = originalName.lastIndexOf(".");
  const extension = dot >= 0 ? originalName.substring(dot).toLowerCase() : "";
  if (!VIDEO_EXTENSIONS.includes(extension)) {
    return {
      ok: false,
      message: `Formats acceptés : ${VIDEO_EXTENSIONS.join(", ")}`,
    };
  }

  const size = Number(file?.size);
  if (!Number.isFinite(size) || size <= 0) {
    return { ok: false, message: "La taille du fichier est requise" };
  }
  if (size > MAX_FILE_BYTES) {
    return {
      ok: false,
      message: `Taille max : ${MAX_FILE_MO} Mo`,
    };
  }

  return { ok: true };
}
