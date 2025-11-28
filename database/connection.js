import pg from "pg";

export const pool = new pg.Pool({
  user: "postgres",
  host: "localhost",
  password: "manuel2201",
  database: "joyas",
  port: 5432
});
