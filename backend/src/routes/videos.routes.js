import { Router } from "express";
import getVideoFile from "../controllers/videos/getVideoFile.controller.js";
import getVideosList from "../controllers/videos/getVideosList.controller.js";

const router = Router();

router.get("/:id/file", getVideoFile);
router.get("/", getVideosList);

export default router;
