import { API_ROOT } from "../config/constants.js";

export async function getThemes() {
  const response = await fetch(`${API_ROOT}/api/theme`);

  if (!response.ok) {
    throw new Error("Erreur chargement thèmes");
  }

  const data = await response.json();
  return data.themes;
}
