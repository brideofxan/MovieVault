import { useEffect, useState } from "react";
import type { Genre } from "../types/genre";

export function useGenres() {
  const [genres, setGenres] = useState<Genre[]>([]);

  useEffect(() => {
    async function loadGenres() {
      try {
        const response = await fetch("/api/genres");

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data: Genre[] = await response.json();

        setGenres(data);
      } catch (err) {
        console.error(err);
      }
    }

    loadGenres();
  }, []);

  return { genres };
}
