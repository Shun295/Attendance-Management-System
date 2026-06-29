Prerequisites

Before running the application, ensure the following software is installed:

Node.js (v18 or above)
npm
MySQL Server (v8.0 or above)
Git
Visual Studio Code (Recommended)

Project Structure:
Attendance-Management-System
│
├── attendance-management-backend
├── attendance-management-frontend

Clone the Repository:
git clone <repository-url>
Open the project folder.

Database Setup
Step 1
Open MySQL Workbench (or any MySQL client).
Create a new database.
CREATE DATABASE attendance_management;

Step 2
Import the provided SQL script.
attendance_management.sql
This will create all required tables and sample data.

Backend Setup:
Navigate to the backend folder.
cd attendance-management-backend
Install all dependencies.
npm install
Configure Environment Variables
Create a file named:
.env
Add the following:
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_NAME=attendance_management
DB_USER=root
DB_PASSWORD=your_mysql_password

JWT_SECRET=attendance_management_secret
JWT_EXPIRES_IN=1d

Replace your_mysql_password with your MySQL password.
Run Backend

Development mode
npm run dev
or
Production mode
npm start

Backend Server

http://localhost:5000

Swagger Documentation

http://localhost:5000/api-docs

Frontend Setup:
Open another terminal.
Navigate to frontend.
cd attendance-management-frontend
Install dependencies.
npm install

Run the React application.
npm run dev

Frontend URL

http://localhost:5173
Login Credentials
Use the administrator account created in the SQL script.
Example:

Username : admin

Password : Admin@123

(If you changed these values in the database, use the updated credentials.)

Project Features:
Authentication
JWT Login
Protected Routes
Role-Based Authorization
Department Management
Add Department
Edit Department
Delete Department
Search Department
Pagination
Employee Management
Add Employee
Edit Employee
Delete Employee
Search Employees
Status Filter
Department Filter
Pagination
Attendance Management
Mark Attendance
Edit Attendance
Attendance Dashboard
Employee Attendance History
Attendance Summary
Search & Filtering
Pagination
Export Attendance Report (CSV)
Dashboard
Total Employees
Active Employees
Present Today
Absent Today
Department-wise Employee Count
API Documentation

Swagger UI

http://localhost:5000/api-docs

Available APIs include:

Authentication APIs
Department APIs
Employee APIs
Attendance APIs
Dashboard APIs
Docker (Optional)

If Docker is configured:

docker-compose up --build

Stop containers

docker-compose down
Troubleshooting
Backend not starting
Verify MySQL Server is running.
Check the database credentials in the .env file.
Ensure the database attendance_management exists.
Frontend not starting

Run:

npm install
npm run dev
JWT Authentication Error
Log in again to generate a new token.
Clear the browser's Local Storage if an old token is causing issues.

Swagger not loading
Ensure the backend is running.
Visit:
http://localhost:5000/api-docs



FOR DOCKER

Prerequisites

Before running the project, install the following:

Docker Desktop
Git


Clone the Repository
git clone <repository-url>

Navigate to the project folder:

cd project
Run the Application
Build and start all containers:

docker-compose up --build

or (newer Docker Compose command)

docker compose up --build

Application URLs

Frontend

http://localhost:3000

Backend API

http://localhost:5000

Swagger Documentation

http://localhost:5000/api-docs
Login Credentials

Use the default administrator account:

Username : admin

Password : Admin@123

Stop the Application
docker-compose down
Rebuild Containers

If changes are made to the project:

docker-compose up --build