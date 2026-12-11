import db from "../db/db.js";
import { Request, Response } from "express";

interface MediaItem {
  id: number;
  title: string;
  imgUrl: string;
  publishedDate: string;
  mediaType: string;
  durationMin: number | null;
  seasons: number | null;
  genres: string;
  genreIds: string;
}

export function getMedia(req: Request, res: Response) {
  const { t: type } = req.query;

  try {
    let media = db
      .prepare(
        `
        SELECT
            media.id,
            media.title,
            media.img_url AS imgUrl,
            media.published_date AS publishedDate,
            media.media_type AS mediaType,
            media.duration_min AS durationMin,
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
      .all() as MediaItem[];

    if (type) {
      media = media.filter((mediaItem) => mediaItem.mediaType === type);
    }

    return res.status(200).json(media);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Något gick fel..." });
  }
}
