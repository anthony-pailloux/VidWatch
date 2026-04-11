import mysql from "mysql2/promise";
import { dbHost, dbPort, dbUser, dbPassword, dbName } from "../config/env.js";

export const pool = mysql.createPool({
  host: dbHost,
  port: dbPort,
  user: dbUser,
  password: dbPassword,
  database: dbName,
  waitForConnections: true,
  connectionLimit: 10,
});

 