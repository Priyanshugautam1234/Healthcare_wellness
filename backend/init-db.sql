-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS healthcare_portal;

-- Use the database
USE healthcare_portal;

-- Create health_news table
CREATE TABLE IF NOT EXISTS health_news (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    icon_name VARCHAR(50) NOT NULL,
    color VARCHAR(20) NOT NULL,
    bg VARCHAR(20) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create appointments table (for future use)
CREATE TABLE IF NOT EXISTS appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    appointment_date DATETIME NOT NULL,
    doctor_name VARCHAR(255),
    department VARCHAR(100),
    status ENUM('scheduled', 'completed', 'cancelled') DEFAULT 'scheduled',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert sample health news data
INSERT INTO health_news (title, icon_name, color, bg, content) VALUES
('COVID-19 Updates', 'ShieldAlert', '#ef4444', '#fef2f2', 'Stay updated with the latest booster shot guidelines. Health authorities recommend an annual booster for vulnerable groups. Keep your vaccination status current.'),
('Seasonal Flu Prevention', 'ThermometerSnowflake', '#3b82f6', '#eff6ff', 'Flu season is approaching. The best prevention is the annual flu vaccine. Wash hands frequently and stay home if you feel unwell to protect others.'),
('Mental Health Awareness', 'BrainCircuit', '#8b5cf6', '#f5f3ff', 'Mental health is just as important as physical health. Practice mindfulness, get adequate sleep, and don''t hesitate to reach out to a professional if you need support.');

-- Display success message
SELECT 'Database initialized successfully!' AS message;
