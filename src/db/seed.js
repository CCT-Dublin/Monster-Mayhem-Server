import bcrypt from "bcrypt";
import {pool} from "../config/db.js";

// Default seed users for each role (password for all test accounts is "Password123!").
const defaultUsers = [
  {
    username: "Free_player",
    email: "free@example.com",
    password: "Password123!",
    role: "Free",
  },
  {
    username: "Paid_player",
    email: "paid@example.com",
    password: "Password123!",
    role: "Paid"
  },
  {
    username: "Mod_user",
    email: "mod@example.com",
    password: "Password123!",
    role: "Moderator",
  }
];

// §insert the seed users and create their initial statistics rows.
async function runSeed() {
  try {
    for (let i = 0; i < defaultUsers.length; i++) {
      const user = defaultUsers[i];
      const passwordHash = await bcrypt.hash(user.password, 10);
      // Insert user if they do not exist yet.
      await pool.query (
        `
        INSERT INTO users (username, email, password_hash, role, is_suspended)
        VALUES (:username, :email, :passwordHash, :role, 0)
        ON DUPLICATE KEY UPDATE role = VALUES(role)
        `,
        {
          username: user.username,
          email: user.email,
          passwordHash: passwordHash,
          role: user.role
        }
      );
    }
    // Create initial statistics rows for all users.
    await pool.query (
      `
      INSERT INTO statistics (user_id, games_played, wins, losses)
      SELECT id, 0, 0, 0 FROM users
      ON DUPLICATE KEY UPDATE user_id = user_id
      `
    );
    console.log("Seed data inserted successfully!");
  } catch (error) {
    console.error("Error running seed: ", error);
  } finally {
    await pool.end();
  }
}

runSeed();