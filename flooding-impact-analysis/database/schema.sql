CREATE DATABASE IF NOT EXISTS flooding_impact;
USE flooding_impact;

CREATE TABLE flood_reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  flood_depth FLOAT,
  affected_area FLOAT,
  crop_value FLOAT,
  recovery_days INT,
  damage_percent INT,
  estimated_loss FLOAT,
  risk_level VARCHAR(30),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
