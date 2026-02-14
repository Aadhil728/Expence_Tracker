# API Test Guide

This guide helps you test all API endpoints using tools like Postman or curl.

## Base URL

```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer {your_token_here}
```

---

## 🔐 Authentication Endpoints

### 1. Register User

**Method**: `POST`  
**Endpoint**: `/auth/register`  
**Protected**: No

**Request Body**:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response** (201):

```json
{
  "message": "User registered successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Login User

**Method**: `POST`  
**Endpoint**: `/auth/login`  
**Protected**: No

**Request Body**:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response** (200):

```json
{
  "message": "Login successful",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Get Current User

**Method**: `GET`  
**Endpoint**: `/auth/me`  
**Protected**: Yes

**Response** (200):

```json
{
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

## 💰 Transaction Endpoints

### 1. Get All Transactions

**Method**: `GET`  
**Endpoint**: `/transactions`  
**Protected**: Yes  
**Query Parameters**:

- `month` (optional): Filter by month (YYYY-MM)
- `category` (optional): Filter by category

**Example**:

```
GET /transactions?month=2024-01&category=Food
```

**Response** (200):

```json
{
  "transactions": [
    {
      "_id": "607f1f77bcf86cd799439001",
      "userId": "507f1f77bcf86cd799439011",
      "title": "Grocery Shopping",
      "amount": 50,
      "type": "Expense",
      "category": "Food",
      "date": "2024-01-15T00:00:00.000Z",
      "description": "Weekly groceries",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "summary": {
    "income": 5000,
    "expenses": 1200,
    "balance": 3800
  }
}
```

### 2. Get Single Transaction

**Method**: `GET`  
**Endpoint**: `/transactions/{id}`  
**Protected**: Yes

**Response** (200):

```json
{
  "transaction": {
    "_id": "607f1f77bcf86cd799439001",
    "userId": "507f1f77bcf86cd799439011",
    "title": "Grocery Shopping",
    "amount": 50,
    "type": "Expense",
    "category": "Food",
    "date": "2024-01-15T00:00:00.000Z",
    "description": "Weekly groceries",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 3. Create Transaction

**Method**: `POST`  
**Endpoint**: `/transactions`  
**Protected**: Yes

**Request Body**:

```json
{
  "title": "Grocery Shopping",
  "amount": 50,
  "type": "Expense",
  "category": "Food",
  "date": "2024-01-15",
  "description": "Weekly groceries"
}
```

**Response** (201):

```json
{
  "message": "Transaction created successfully",
  "transaction": {
    "_id": "607f1f77bcf86cd799439001",
    "userId": "507f1f77bcf86cd799439011",
    "title": "Grocery Shopping",
    "amount": 50,
    "type": "Expense",
    "category": "Food",
    "date": "2024-01-15T00:00:00.000Z",
    "description": "Weekly groceries",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 4. Update Transaction

**Method**: `PUT`  
**Endpoint**: `/transactions/{id}`  
**Protected**: Yes

**Request Body** (all fields optional):

```json
{
  "title": "Updated title",
  "amount": 75,
  "type": "Expense",
  "category": "Shopping",
  "date": "2024-01-16",
  "description": "Updated description"
}
```

**Response** (200):

```json
{
  "message": "Transaction updated successfully",
  "transaction": {
    "_id": "607f1f77bcf86cd799439001",
    "userId": "507f1f77bcf86cd799439011",
    "title": "Updated title",
    "amount": 75,
    "type": "Expense",
    "category": "Shopping",
    "date": "2024-01-16T00:00:00.000Z",
    "description": "Updated description",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:31:00.000Z"
  }
}
```

### 5. Delete Transaction

**Method**: `DELETE`  
**Endpoint**: `/transactions/{id}`  
**Protected**: Yes

**Response** (200):

```json
{
  "message": "Transaction deleted successfully"
}
```

### 6. Get Statistics

**Method**: `GET`  
**Endpoint**: `/transactions/statistics`  
**Protected**: Yes

**Response** (200):

```json
{
  "categoryStats": {
    "Food": { "income": 0, "expense": 500 },
    "Transport": { "income": 0, "expense": 200 },
    "Bills": { "income": 0, "expense": 300 },
    "Salary": { "income": 5000, "expense": 0 },
    "Shopping": { "income": 0, "expense": 200 }
  },
  "monthlyData": {
    "2024-01": { "income": 5000, "expense": 1200 },
    "2023-12": { "income": 4000, "expense": 900 }
  }
}
```

### 7. Export Transactions to CSV

**Method**: `GET`  
**Endpoint**: `/transactions/export`  
**Protected**: Yes

**Response**: CSV file download

```
Date,Title,Amount,Type,Category,Description
1/15/2024,"Grocery Shopping",50,"Expense","Food","Weekly groceries"
1/14/2024,"Monthly Salary",5000,"Income","Salary","January salary"
```

---

## 🧪 Testing with cURL

### Register

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Transaction

```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "Grocery Shopping",
    "amount": 50,
    "type": "Expense",
    "category": "Food",
    "date": "2024-01-15",
    "description": "Weekly groceries"
  }'
```

### Get All Transactions

```bash
curl http://localhost:5000/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Get Transactions with Filters

```bash
curl "http://localhost:5000/api/transactions?month=2024-01&category=Food" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Delete Transaction

```bash
curl -X DELETE http://localhost:5000/api/transactions/TRANSACTION_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📋 Valid Categories

- Food
- Transport
- Bills
- Salary
- Shopping
- Other

## 📋 Valid Transaction Types

- Income
- Expense

## ⚠️ Error Responses

### 400 Bad Request

```json
{
  "message": "Please provide all required fields"
}
```

### 401 Unauthorized

```json
{
  "message": "Invalid token"
}
```

### 403 Forbidden

```json
{
  "message": "Not authorized"
}
```

### 404 Not Found

```json
{
  "message": "Transaction not found"
}
```

### 500 Internal Server Error

```json
{
  "message": "Internal Server Error"
}
```

---

## 🧪 Postman Collection

You can import this as a Postman collection:

1. Save the API test endpoints above
2. Import into Postman
3. Set `{{BASE_URL}}` variable to `http://localhost:5000/api`
4. Set `{{TOKEN}}` variable to your JWT token
5. Test all endpoints

---

## ✅ Testing Checklist

- [ ] Register new user
- [ ] Login with credentials
- [ ] Create transaction
- [ ] Get all transactions
- [ ] Get single transaction
- [ ] Update transaction
- [ ] Delete transaction
- [ ] Filter by month
- [ ] Filter by category
- [ ] Get statistics
- [ ] Export to CSV
- [ ] Test with invalid token
- [ ] Test with missing fields
- [ ] Test 404 errors
