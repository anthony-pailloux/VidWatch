import { pool } from "./src/db/pool.js";

async function main() {
  try {
    const [rows] = await pool.query("SELECT NOW() AS now");
    console.log("MySQL OK :", rows[0].now);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
  process.exit(0);
}

main();
