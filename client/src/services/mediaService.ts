import type { FetchMediaOptions } from "../types/media";

export async function fetchMedia({ type, genres }: FetchMediaOptions = {}) {
  const endpoint = "/api/media";
  const params = new URLSearchParams();

  if (type) {
    params.append("t", type);
  }
  if (genres) {
    genres.forEach((genre) => params.append("g", genre));
  }

  const url = params.size > 0 ? `${endpoint}?${params.toString()}` : endpoint;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Kunde inte hämta informationen...");
    }

    const data = await response.json();

    return data;
  } catch (err) {
    console.error(err);
    throw err;
  }
}
