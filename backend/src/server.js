import app from "./app.js";
import { pool } from "./db/pool.js";


const port = 4000;

const server = app.listen(port, () => {
  console.log(`Serveur OK sur le port ${port}`);
});

server.on("error", (err) => {
  console.error("Impossible de démarrer le serveur:", err.message);
  process.exit(1);
});
