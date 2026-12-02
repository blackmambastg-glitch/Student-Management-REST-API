CREATE DATABASE IF NOT EXISTS student_management;
USE student_management;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  roll_number VARCHAR(20) NOT NULL UNIQUE,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(15) NOT NULL,
  course VARCHAR(100) NOT NULL,
  semester TINYINT NOT NULL DEFAULT 1,
  gpa DECIMAL(4, 2) NOT NULL DEFAULT 0.00,
  status ENUM('Active', 'On Leave', 'Graduated') NOT NULL DEFAULT 'Active',
  address VARCHAR(255) DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT IGNORE INTO students (roll_number, full_name, email, phone, course, semester, gpa, status, address) VALUES
('CS2024001', 'Aarav Sharma', 'aarav.sharma@university.edu', '9876543210', 'B.Tech Computer Science', 5, 8.90, 'Active', 'Sector 14, Gurugram, Haryana'),
('IT2024014', 'Priya Nair', 'priya.nair@university.edu', '9812345678', 'B.Tech Information Technology', 3, 9.20, 'Active', 'Indiranagar, Bengaluru, Karnataka'),
('DS2023008', 'Rohan Verma', 'rohan.verma@university.edu', '9988776655', 'B.Sc Data Science', 6, 8.40, 'On Leave', 'Vasant Kunj, New Delhi'),
('MC2022019', 'Sneha Patel', 'sneha.patel@university.edu', '9765432109', 'MCA', 4, 9.40, 'Graduated', 'Navrangpura, Ahmedabad, Gujarat');
