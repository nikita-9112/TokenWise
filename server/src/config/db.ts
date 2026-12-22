
import { Pool } from "pg";
import { env } from "./env.js";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing in environment variables");
}

export const pool = new Pool({
  connectionString: env.DATABASE_URL,
  // ssl: {
  //   rejectUnauthorized: false,
  // },
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on("error", (error) => {
  console.error("Unexpected database pool error:", error);
});
