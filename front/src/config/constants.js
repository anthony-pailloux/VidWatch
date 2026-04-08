export const API_ROOT =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:3000";

export const API_BASE_URL = `${API_ROOT}/api/comments`;

export const COMMENT_MAX_LENGTH = 500;

/** URL du flux vidéo pour une balise <video src="..."> */
export function videoStreamUrl(videoId) {
  return `${API_ROOT}/api/video/${videoId}/stream`;
}
