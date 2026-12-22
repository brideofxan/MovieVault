import { useEffect, useState } from "react";
import type { FetchMediaOptions, MediaItem } from "../types/media";

export function useMedia({ type, genres }: FetchMediaOptions = {}) {
  const [cards, setCards] = useState<MediaItem[]>([]);
  // TODO: Avkommentera dessa och lägg till dom i return när vi kan dessa, glöm inte att importera också
  // const [error, setError] = useState("");
  // const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCards() {
      // setError("");

      try {
        const endpoint = "/api/media";
        const params = new URLSearchParams();

        if (type) {
          params.append("t", type);
        }
        if (genres) {
          genres.forEach((genre) => params.append("g", genre));
        }

        const url =
          params.size > 0 ? `${endpoint}?${params.toString()}` : endpoint;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data: MediaItem[] = await response.json();

        setCards(data);
      } catch (err) {
        console.error(err);
        // setError("Kunde inte hämta media, vänligen starta om sidan");
      }
    }

    loadCards();
  }, [type, genres]);

  return { cards };
}
