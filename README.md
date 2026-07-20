# StoreFlow-Backend-

# 🚀 StoreFlow – Store Management System (Backend)

StoreFlow is a **RESTful Backend API** for a modern Store Management System built using **Node.js**, **Express.js**, and **MongoDB**. It provides secure authentication, inventory management, sales management, dashboard analytics, and other business operations through RESTful APIs.

https://storeflow-backend-ai1g.onrender.com/api

---

## 📌 Features

- 🔐 JWT Authentication & Authorization
- 👤 User Management
- 🏪 Store Management
- 📦 Product Management
- 🗂️ Category Management
- 📋 Inventory Management
- 💰 Sales Management
- 👥 Customer Management
- 📊 Dashboard Analytics
- 📈 Reports
- 🔒 Protected Routes
- ⚡ RESTful API Architecture
- ❗ Error Handling & Validation

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- JavaScript (ES6+)

### Database
- MongoDB
- Mongoose

### Authentication
- JSON Web Token (JWT)
- bcryptjs

### Tools
- Postman
- dotenv
- CORS

---

## 📂 Project Structure

```text
backend/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── app.js
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/vaishnavi-0311/StoreFlow-Backend-.git
```

### Navigate to the Project

```bash
cd StoreFlow-Backend-
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Start the Development Server

```bash
npm run dev
```

or

```bash
npm start
```

The server will run on:

```
http://localhost:5000
```

---

## 🔗 REST API

The backend exposes REST APIs that are consumed by the StoreFlow frontend.

Example Base URL:

```
http://localhost:5000/api
```

---

## 📋 API Modules

- Authentication
- Dashboard
- Stores
- Categories
- Products
- Inventory
- Sales
- Customers
- Reports
- User Management

---

## 🔐 Authentication

This API uses **JWT Authentication**.

Include the access token in every protected request.

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🧪 API Testing

All APIs were tested using **Postman**.

### Tested Functionalities

- User Registration
- User Login
- JWT Authentication
- Store CRUD Operations
- Product CRUD Operations
- Category CRUD Operations
- Inventory Management
- Sales Management
- Dashboard APIs
- Protected Routes
- Error Handling

---

## 📚 Learning Outcomes

This project helped me gain hands-on experience in:

- Building RESTful APIs using Express.js
- MongoDB Database Design with Mongoose
- JWT Authentication & Authorization
- Password Hashing with bcryptjs
- CRUD Operations
- Middleware Implementation
- Backend Project Structure
- API Testing using Postman
- Environment Variable Management
- Building Scalable Backend Applications

---

## 🚀 Future Enhancements

- 🤖 AI-Powered Business Insights
- 📧 Email Notifications
- 📉 Sales Forecasting
- 📊 Advanced Dashboard Analytics
- 🔔 Low Stock Alerts

---

## 👩‍💻 Author

**Vaishnavi**

GitHub: https://github.com/vaishnavi-0311

---

## ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.
