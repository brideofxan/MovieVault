import db from "../db/db.js";
import { Request, Response } from "express";

interface Genre {
  id: number;
  genre: string;
}

export function getGenres(req: Request, res: Response) {
  try {
    const genres = db.prepare<[], Genre>(`SELECT id, genre FROM genres;`).all();
    return res.status(200).json(genres);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Något gick fel..." });
  }
}
