-- Vulnerable SQL: No password hashing, public access
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL,
  password TEXT NOT NULL -- Plaintext password storage (critical vulnerability)
);

INSERT INTO users (username, password) VALUES ('admin', 'admin123');
