import "dotenv/config";
import "./config/env.js";
import app from "./app.js";

const port = Number(process.env.PORT);
if (!port) {
  console.error("PORT manquant dans .env");
  process.exit(1);
}

app.listen(port, () => {
  console.log(`Serveur lancé sur http://localhost:${port}`);
});
