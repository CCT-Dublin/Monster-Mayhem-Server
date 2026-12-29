import mysql from  "mysql2/promise";
import {env} from "./env.js";

// Create a MySQL connection pool using the environment settings.
export const pool = mysql.createPool({
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  namedPlaceholders: true,
  allowPublicKeyRetrieval: true,
});

// Test if the database connection works when the server starts.
export async function testDatabaseConnection() {
  const connection = await pool.getConnection();

  try {
    await connection.ping();
    console.log("Connected to the MySQL database successfully!");
  } finally {
    // Always release the connection back to the pool.
    connection.release();
  }
}