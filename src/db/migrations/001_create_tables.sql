-- Users tables: stores login credentials, roles, and suspension status.
CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM("Free", "Paid", "Moderator") NOT NULL DEFAULT "Free",
  is_suspended TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Games table: stores matches settings, current status, turn order, and winner.
CREATE TABLE IF NOT EXISTS game (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  max_players TINYINT UNSIGNED NOT NULL,
  is_private TINYINT(1) NOT NULL DEFAULT 0,
  invite_code VARCHAR(32) NULL,
  status ENUM("Waiting", "In progress", "Finished") NOT NULL DEFAULT "Waiting",
  round_number INT UNSIGNED NOT NULL DEFAULT 1,
  turn_order_json JSON NULL,
  current_turn_user_id INT UNSIGNED NULL,
  winner_user_id INT UNSIGNED NULL,
  created_by INT UNSIGNED NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  finished_at TIMESTAMP NULL,
  CONSTRAINT fk_games_creator FOREIGN KEY (created_by) REFERENCES users(id),
  CONSTRAINT fk_games_turn_user FOREIGN KEY (current_turn_user_id) REFERENCES users(id),
  CONSTRAINT fk_games_winner FOREIGN KEY (winner_user_id re) REFERENCES users(id)
);