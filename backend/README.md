# Employee Management System (MERN Stack)

## Features

- JWT Authentication
- Protected Routes
- Employee CRUD
- Search & Filter (Backend)
- Multer Image Upload
- MongoDB Schema Validation
- Email & Phone Validation

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- JWT
- Multer

---

## Setup Instructions

1. Clone the repository
2. Navigate to backend folder
3. Run: npm install
4. Create .env file with:

PORT=5000  
MONGO_URI=your_mongodb_connection_string  
JWT_SECRET=your_secret_key  

5. Start server:

node server.js

---

## API Endpoints

### Auth
POST /api/auth/login  

### Employees
POST /api/employees  
GET /api/employees  
GET /api/employees?search=John&department=HR  

---

## Validation Rules

- Email must be valid format
- Phone must be exactly 10 digits
- Required fields enforced