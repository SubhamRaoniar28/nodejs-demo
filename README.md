# Employee Service (Node.js + Express + PostgreSQL + Docker)

A simple production-style backend service for managing employees using:

- Node.js + Express
- PostgreSQL (Docker)
- Sequelize ORM
- Layered architecture (routes → controllers → services → models)

---

## 🚀 Features

- Create Employee
- Get All Employees
- Get Employee by ID
- Update Employee
- Delete Employee

---

## 📁 Project Structure

```
project/
│── src/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── employee.model.js
│   ├── services/
│   │   └── employee.service.js
│   ├── controllers/
│   │   └── employee.controller.js
│   ├── routes/
│   │   └── employee.routes.js
│   └── app.js
│
│── index.js
│── docker-compose.yml
│── .env
│── package.json
```

---

## ⚙️ Prerequisites

Make sure you have installed:

- Node.js (>= 18)
- Docker & Docker Compose
- Git

---

## 🛠️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/SubhamRaoniar28/nodejs-demo.git
cd nodejs-demo
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Setup Environment Variables

Create a `.env` file in the root:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=employee_db
DB_USER=admin
DB_PASSWORD=password
```

---

### 4. Start PostgreSQL (Docker)

```bash
docker-compose up -d
```

Check container:

```bash
docker ps
```

---

### 5. Run the Application

```bash
npm run dev
```

You should see:

```
PostgreSQL connected
Server running on port 3000
```

---

## 🌐 API Base URL

```
http://localhost:3000
```

---

## 📬 API Endpoints

### 1. Create Employee

**POST** `/api/employees`

#### cURL

```bash
curl -X POST http://localhost:3000/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "position": "Developer",
    "salary": 60000
  }'
```

---

### 2. Get All Employees

**GET** `/api/employees`

#### cURL

```bash
curl http://localhost:3000/api/employees
```

---

### 3. Get Employee by ID

**GET** `/api/employees/:id`

#### cURL

```bash
curl http://localhost:3000/api/employees/<EMPLOYEE_ID>
```

---

### 4. Update Employee

**PUT** `/api/employees/:id`

#### cURL

```bash
curl -X PUT http://localhost:3000/api/employees/<EMPLOYEE_ID> \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "position": "Senior Developer",
    "salary": 80000
  }'
```

---

### 5. Delete Employee

**DELETE** `/api/employees/:id`

#### cURL

```bash
curl -X DELETE http://localhost:3000/api/employees/<EMPLOYEE_ID>
```

---

## ⚠️ Notes

- `sequelize.sync()` is used for development only  
- In production, use migrations instead  
- Ensure Docker is running before starting the app  
- If DB connection fails initially, restart the server after a few seconds  

---

## 🧠 Future Improvements

- Add request validation (Joi)
- Add centralized error handling
- Add authentication (JWT)
- Add logging (Winston/Morgan)
- Add migrations (sequelize-cli)
- Dockerize Node app

---

## 👨‍💻 Author

**Subham Raoniar**
