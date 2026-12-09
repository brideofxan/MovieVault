import db from "../db/db.js";
import { Request, Response } from "express";

export function getMedia(req: Request, res: Response) {
  try {
    const media = db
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
            GROUP_CONCAT(genres.genre, ',') AS genres
        FROM media
        JOIN media_genres
            ON media.id = media_genres.media_id
        JOIN genres
            ON genres.id = media_genres.genre_id
        GROUP BY media.id;`,
      )
      .all(t);
    return res.status(200).json(media);
  } catch (err) {
    console.error(err);
  }
}
