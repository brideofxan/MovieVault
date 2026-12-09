import { Router } from "express";
import { getMedia } from "../controllers/mediaControllers.ts";

const router = Router();

router.get("/", getMedia);

export default router;
