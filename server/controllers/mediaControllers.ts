import db from "../db/db.js";
import { Request, Response } from "express";

interface MediaItem {
  id: number;
  title: string;
  imgUrl: string;
  publishedDate: string;
  mediaType: string;
  duration: number | null;
  seasons: number | null;
  genres: string;
  genreIds: string;
}

export function getMedia(req: Request, res: Response) {
  const { t: type, g: genre } = req.query;
  const genres = Array.isArray(genre) ? genre : [genre];

  if (type !== undefined && typeof type !== "string") {
    return res.status(400).json({ error: "Ogiltig mediatyp." });
  }

  if (genre !== undefined) {
    if (genres.length > 2) {
      return res.status(400).json({ error: "Max 2 genrer." });
    }

    if (genres.some((id) => isNaN(Number(id)))) {
      return res.status(400).json({ error: "Ogiltig genre." });
    }
  }

  try {
    let media = db
      .prepare<[], MediaItem>(
        `
        SELECT
            media.id,
            media.title,
            media.img_url AS imgUrl,
            media.published_date AS publishedDate,
            media.media_type AS mediaType,
            media.duration_min AS duration,
            media.seasons,
            GROUP_CONCAT(genres.genre, ',') AS genres,
            GROUP_CONCAT(genres.id, ',') AS genreIds
        FROM media
        JOIN media_genres
            ON media.id = media_genres.media_id
        JOIN genres
            ON genres.id = media_genres.genre_id
        GROUP BY media.id;`,
      )
      .all();

    if (type) {
      media = media.filter((mediaItem) => mediaItem.mediaType === type);
    }

    if (genre) {
      const requestedGenreIds = genres.map(Number);

      media = media.filter((mediaItem) => {
        const itemGenreIds = mediaItem.genreIds.split(",").map(Number);

        return requestedGenreIds.some((id) => itemGenreIds.includes(id));
      });
    }

    return res.status(200).json(media);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Något gick fel..." });
  }
}
