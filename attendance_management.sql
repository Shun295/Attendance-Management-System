DROP DATABASE IF EXISTS attendance_management;

CREATE DATABASE attendance_management;

USE attendance_management;

-- USERS TABLE

CREATE TABLE users (

id BIGINT AUTO_INCREMENT PRIMARY KEY,

username VARCHAR(50) NOT NULL UNIQUE,

password VARCHAR(255) NOT NULL,

role ENUM('ADMIN','EMPLOYEE')
NOT NULL DEFAULT 'EMPLOYEE',

employeeId BIGINT NULL,

createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
ON UPDATE CURRENT_TIMESTAMP

);

-- DEPARTMENTS TABLE

CREATE TABLE departments (

id BIGINT AUTO_INCREMENT PRIMARY KEY,

departmentName VARCHAR(100)
NOT NULL UNIQUE,

createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
ON UPDATE CURRENT_TIMESTAMP

);

-- EMPLOYEES TABLE

CREATE TABLE employees (

id BIGINT AUTO_INCREMENT PRIMARY KEY,

employeeCode VARCHAR(20)
NOT NULL UNIQUE,

name VARCHAR(100)
NOT NULL,

email VARCHAR(100)
NOT NULL UNIQUE,

mobile VARCHAR(15)
NOT NULL UNIQUE,

designation VARCHAR(100)
NOT NULL,

status ENUM('ACTIVE','INACTIVE')
DEFAULT 'ACTIVE',

departmentId BIGINT,

createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
ON UPDATE CURRENT_TIMESTAMP,

CONSTRAINT fk_employee_department
FOREIGN KEY (departmentId)

REFERENCES departments(id)

);

-- ATTENDANCE TABLE

CREATE TABLE attendance (

id BIGINT AUTO_INCREMENT PRIMARY KEY,

employeeId BIGINT NOT NULL,

attendanceDate DATE NOT NULL,

checkInTime TIME,

checkOutTime TIME,

attendanceStatus
ENUM('PRESENT','ABSENT','HALF_DAY')
NOT NULL,

createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
ON UPDATE CURRENT_TIMESTAMP,

CONSTRAINT fk_attendance_employee

FOREIGN KEY (employeeId)

REFERENCES employees(id)

);

-- ===========================================================
-- USER RELATIONSHIP
-- ===========================================================

ALTER TABLE users

ADD CONSTRAINT fk_user_employee

FOREIGN KEY(employeeId)

REFERENCES employees(id);


-- SAMPLE DEPARTMENTS

INSERT INTO departments(departmentName)

VALUES

('IT'),

('HR'),

('Finance'),

('PMO'),

('Sales');


-- SAMPLE EMPLOYEES


INSERT INTO employees(

employeeCode,

name,

email,

mobile,

designation,

status,

departmentId

)

VALUES

(

'EMP001',

'John David',

'john@gmail.com',

'9876543210',

'Software Engineer',

'ACTIVE',

1

),

(

'EMP002',

'Priya Sharma',

'priya@gmail.com',

'9876543211',

'HR Executive',

'ACTIVE',

2

),

(

'EMP003',

'Rahul Kumar',

'rahul@gmail.com',

'9876543212',

'Project Manager',

'ACTIVE',

4

);


-- SAMPLE ADMIN USER
-- Password should be replaced with your bcrypt hash


INSERT INTO users(

username,

password,

role,

employeeId

)

VALUES

(

'admin',

'$2b$10$ReplaceThisWithYourGeneratedBCryptHash',

'ADMIN',

1

);

-- ===========================================================
-- SAMPLE ATTENDANCE
-- ===========================================================

INSERT INTO attendance(

employeeId,

attendanceDate,

checkInTime,

checkOutTime,

attendanceStatus

)

VALUES

(

1,

CURDATE(),

'09:00:00',

'18:00:00',

'PRESENT'

),

(

2,

CURDATE(),

NULL,

NULL,

'ABSENT'

),

(

3,

CURDATE(),

'09:30:00',

'13:00:00',

'HALF_DAY'

);
