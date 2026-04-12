import express from "express";
import healthRouter from "./routes/health.routes.js";
import videoRouter from "./routes/videos.routes.js";

const app = express();

app.use("/api/health", healthRouter);
app.use("/api/videos", videoRouter);

export default app;