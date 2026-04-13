import app from "./app.js";
import { port } from "./config/env.js"

const server = app.listen(port, () => {
  console.log(`Serveur OK sur le port ${port}`);
});

server.on("error", (err) => {
  console.error("Impossible de démarrer le serveur:", err.message);
  process.exit(1);
});
