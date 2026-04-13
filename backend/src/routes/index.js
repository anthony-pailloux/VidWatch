import { Router } from "express";
import healthRouter from "./health.routes.js";
import videoRouter from "./videos.routes.js";

const router = Router();

router.use("/health", healthRouter);
router.use("/videos", videoRouter);

export default router;