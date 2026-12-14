import { Router } from "express";
import { getMedia } from "../controllers/mediaControllers.js";

const router = Router();

router.get("/", getMedia);

export default router;
