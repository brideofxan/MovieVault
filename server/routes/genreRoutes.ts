import { Router } from "express";
import { getGenres } from "../controllers/genreControllers.js";

const router = Router();

router.get("/", getGenres);

export default router;
