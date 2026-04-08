import { API_ROOT } from "../config/constants.js";

export async function getVideosList(filters = {}) {
  const params = new URLSearchParams();

  if (filters.title) params.set("title", filters.title);
  if (filters.theme) params.set("theme", filters.theme);
  if (filters.note) params.set("note", filters.note);
  if (filters.date) params.set("date", filters.date);

  const url = `${API_ROOT}/api/video${params.toString() ? `?${params}` : ""}`;

  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Erreur API ${response.status}: ${text}`);
  }

  return await response.json();
}

export async function getVideoById(id) {
  const response = await fetch(`${API_ROOT}/api/video/${id}`);

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Erreur API ${response.status}: ${text}`);
  }

  return await response.json();
}
