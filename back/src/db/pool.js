import mysql from "mysql2/promise";
import { env } from "../config/env.js";

// Sur Windows, "localhost" peut viser IPv6 (::1) alors que MySQL écoute sur IPv4.
// Si ton .env a déjà DB_HOST=127.0.0.1, cette ligne ne change rien d’utile.
const host =
  env.db.host === "localhost" || env.db.host === "127.0.0.1"
    ? "127.0.0.1"
    : env.db.host;

export const pool = mysql.createPool({
  host,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database,
  port: env.db.port,
  charset: "utf8mb4",
  waitForConnections: true,
  connectionLimit: 10,
});
