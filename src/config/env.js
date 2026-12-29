// Loads variables from .env.
import "dotenv/config";

const requiredEnvVars = ["DB_HOST", "DB_PORT", "DB_USER", "DB_NAME", "JWT_SECRET"];
// Throw an Error if any required environment variable is missing or empty.
for (let i = 0; i < requiredEnvVars.length; i++){
  const name = requiredEnvVars[i];
  const value = process.env[name];

  if (!value || value.trim() == "") {
    throw new Error ("Missing required variable: " + name);
  }
}
// Application environment settings.
export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: parseInt(process.env.PORT) || 3000,

  // MySQL database connection settings.
  db: {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || "", // Optional for local dev without a password.
    database: process.env.DB_NAME,
  },
  // JWT authentication settings.
  jtw: {
    secret: process.env.JWT_SECRET,
    expiresIN: process.env.JWT_EXPIRES_IN || "7d",
  },
};