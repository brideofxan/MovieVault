import { useEffect, useState } from "react";
import { fetchMedia } from "../services/mediaService";
import type { FetchMediaOptions, MediaItem } from "../types/media";

export function useMedia({ type, genres }: FetchMediaOptions = {}) {
  const [cards, setCards] = useState<MediaItem[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCards() {
      try {
        const mediaCards = await fetchMedia({ type, genres });
        setCards(mediaCards);
      } catch (err) {
        console.error(err);
        setError("Kunde inte hämta media, vänligen starta om sidan");
      }
    }

    loadCards();
  }, [type, genres]);

  return { cards, error };
}
