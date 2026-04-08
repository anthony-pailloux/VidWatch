import { API_ROOT } from "../config/constants.js";

export async function getVideosList(filters = {}) {
  const params = new URLSearchParams();

  if (filters.title) params.set("title", filters.title);
  if (filters.theme) params.set("theme", filters.theme);
  if (filters.note) params.set("note", filters.note);
  if (filters.date) params.set("date", filters.date);
  if (filters.sort) params.set("sort", filters.sort);
  if (filters.limit != null && filters.limit !== "") {
    params.set("limit", String(filters.limit));
  }

  let url = `${API_ROOT}/api/video`;
  if (params.toString()) {
    url += `?${params}`;
  }

  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Erreur API ${response.status}: ${text}`);
  }

  return response.json();
}

export async function getVideoById(id) {
  const response = await fetch(`${API_ROOT}/api/video/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Erreur API ${response.status}: ${text}`);
  }

  return await response.json();
}
