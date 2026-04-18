-- ============================================================
--  DATABASE SETUP
-- ============================================================
CREATE DATABASE IF NOT EXISTS Santos_Reyes_Cruz;
USE Santos_Reyes_Cruz;
-- ============================================================
--  TABLE: students
-- ============================================================
CREATE TABLE IF NOT EXISTS students (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    firstName   VARCHAR(50)  NOT NULL,
    lastName    VARCHAR(50)  NOT NULL,
    age         INT          NOT NULL CHECK (age > 0),
    course      VARCHAR(100) NOT NULL,
    email       VARCHAR(100) UNIQUE NOT NULL,
    yearLevel   INT          NOT NULL DEFAULT 1,
    gpa         DECIMAL(3,2) DEFAULT NULL,
    createdAt   TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    updatedAt   TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================================
--  INSERT 10 SAMPLE RECORDS
-- ============================================================
INSERT INTO students (firstName, lastName, age, course, email, yearLevel, gpa) VALUES
('Juan',      'Dela Cruz',   20, 'Bachelor of Science in Computer Science',   'juan.delacruz@school.edu',   2, 1.50),
('Maria',     'Santos',      21, 'Bachelor of Science in Information Technology', 'maria.santos@school.edu', 3, 1.25),
('Carlo',     'Reyes',       19, 'Bachelor of Science in Computer Engineering', 'carlo.reyes@school.edu',   1, 1.75),
('Ana',       'Garcia',      22, 'Bachelor of Science in Computer Science',   'ana.garcia@school.edu',      4, 1.00),
('Miguel',    'Lim',         20, 'Bachelor of Science in Information Systems','miguel.lim@school.edu',      2, 2.00),
('Sofia',     'Torres',      23, 'Bachelor of Science in Computer Science',   'sofia.torres@school.edu',    4, 1.50),
('Luis',      'Ramos',       18, 'Bachelor of Science in Information Technology', 'luis.ramos@school.edu',  1, 2.25),
('Isabella',  'Mendoza',     21, 'Bachelor of Science in Computer Engineering','isabella.mendoza@school.edu',3, 1.75),
('Marco',     'Villanueva',  20, 'Bachelor of Science in Information Systems','marco.villanueva@school.edu', 2, 2.50),
('Gabrielle', 'Cruz',        22, 'Bachelor of Science in Computer Science',   'gabrielle.cruz@school.edu',  3, 1.25);

-- ============================================================
--  SAMPLE WHERE QUERIES
-- ============================================================

-- 1. Students taking Computer Science
SELECT * FROM students
WHERE course = 'Bachelor of Science in Computer Science';

-- 2. Students aged 20 or below
SELECT * FROM students
WHERE age <= 20;

-- 3. Students in Year 3 or 4 (upperclassmen)
SELECT * FROM students
WHERE yearLevel IN (3, 4);

-- 4. Students with a GPA of 1.50 or better (lower is better in PH grading)
SELECT * FROM students
WHERE gpa <= 1.50;

-- 5. Students whose last name starts with 'R'
SELECT * FROM students
WHERE lastName LIKE 'R%';

-- 6. Students in Year 2, sorted by GPA
SELECT * FROM students
WHERE yearLevel = 2
ORDER BY gpa ASC;
