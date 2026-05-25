CREATE DATABASE IF NOT EXISTS fake_account_detection;
USE fake_account_detection;

CREATE TABLE account_checks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100),
  followers INT,
  following INT,
  posts INT,
  profile_pic VARCHAR(10),
  risk_score INT,
  prediction VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
