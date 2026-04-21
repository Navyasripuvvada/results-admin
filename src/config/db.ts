import {Pool} from "pg";
import dotenv from "dotenv";
dotenv.config();
export const pool = new Pool({
    connectionString: process.env.DB_URL,
  ssl: {
    rejectUnauthorized: false
  }
});
pool.query("SELECT 1")
  .then(() => console.log(" Database connected successfully"))
  .catch((err) => console.error("DB connection error:", err.message));