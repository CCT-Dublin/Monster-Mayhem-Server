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
CREATE TABLE IF NOT EXISTS games (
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

/* Game players table: links users to games (many-to-many) and tracks their board side
and eliminations. */
CREATE TABLE IF NOT EXISTS game_players (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  game_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  board_edge ENUM("Top", "Bottom", "Left", "right") NOT NULL,
  eliminated_count TINYINT(1) NOT NULL DEFAULT 0,
  is_eliminated TINYINT(1) NOT NULL DEFAULT 0,
  has_acted_this_round TINYINT(1) NOT NULL DEFAULT 0,
  placed_this_turn TINYINT(1) NOT NULL DEFAULT 0,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_game_user (game_id, user_id),
  UNIQUE KEY uq_game_edge (game_id, board_edge),
  CONSTRAINT fk_gp_game FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
  CONSTRAINT fk_gp_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Pieces table: stores each monster on the 10X10 board, its owner, position, an move status.
CREATE TABLE IF NOT EXISTS pieces (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  game_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  monster_type ENUM("Vampire", "Werewolf", "Ghost") NOT NULL,
  row_pos TINYINT UNSIGNED NOT NULL,
  col_pos TINYINT UNSIGNED NOT NULL,
  can_move TINYINT(1) NOT NULL DEFAULT 0,
  placed_on_round INT UNSIGNED NOT NULL,
  is_alive TINYINT(1) NOT NULL DEFAULT 1,
  CONSTRAINT fk_pieces_game FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
  CONSTRAINT fk_pieces_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_pieces_game_alive (game_id, is_alive)
);

-- Moves table: records every action and combat result for game history and replay.
CREATE TABLE IF NOT EXISTS moves(
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  game_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  round_number INT UNSIGNED NOT NULL,
  action_type ENUM("Place", "Move", "End turn", "Forfeit end") NOT NULL,
  piece_id INT UNSIGNED NULL,
   monster_type ENUM("Vampire", "Werewolf", "Ghost") NULL,
   from_row TINYINT UNSIGNED NULL,
   from_col TINYINT UNSIGNED NULL,
   to_row TINYINT UNSIGNED NULL,
   to_col TINYINT UNSIGNED NULL,
   combat_summary_json JSON NULL,
   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
   CONSTRAINT fk_moves_game FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
   CONSTRAINT fk_moves_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
   CONSTRAINT fk_moves_piece FOREIGN KEY (piece_id) REFERENCES pieces(id) ON DELETE CASCADE
);

-- Statistics table: stores total games played, wins, and losses for each user.
CREATE TABLE IF NOT EXISTS statistics (
  user_id INT UNSIGNED PRIMARY KEY,
  games_played INT UNSIGNED NOT NULL DEFAULT 0,
  wins INT UNSIGNED NOT NULL DEFAULT 0,
  losses INT UNSIGNED NOT NULL DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_status_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);