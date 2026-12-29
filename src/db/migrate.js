import fs from "fs";
import path from "path";
import {fileURLToPath} from "url";
import {pool} from "../config/db.js";

// Get the current folder path so we can find the SQL file.
const currentFile = fileURLToPath(import.meta.url);
const currentFolder = path.dirname(currentFile);

// Read the SQL file and run all CREATE TABLE commands in MySQL.
async function runMigrations() {
  try {
    const sqlPath = path.join(currentFolder, "migrations", "001_create_tables.sql");
    const sql = fs.readFileSync(sqlPath, "utf8");

    // Split the SQL file by semicolon to run each statement one by one.
    const statements = sql.split(";");

    for (let i = 0; i < statements.length; i++) {
      const query = statements[i].trim();
      if (query !== "") {
        await pool.query(query);
      }
    }

    console.log("Database tables created successfully!");
  } catch (error) {
    console.error("Error running migrations: ", error);
  } finally {
    await pool.end();
  }
}

runMigrations();