import express from "express";
import morgan from "morgan";
import cors from "cors";
import router from "./routes/index.js";
import notFound from "./middlewares/notFound.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({ message: "API Youtube-mini" });
});

app.use("/api", router);

app.use(notFound);

app.use((err, req, res, next) => {
  if (!err) return next();
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ error: "Fichier trop volumineux (max 200 Mo)" });
  }
  if (err.message === "TYPE_NOT_ALLOWED") {
    return res.status(415).json({ error: "Formats acceptés : mp4, webm, mov" });
  }
  console.error(err);
  return res.status(500).json({ error: "Erreur serveur" });
});

export default app;
