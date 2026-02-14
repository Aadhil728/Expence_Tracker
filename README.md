# Expense Tracker - Full Stack Application

A comprehensive expense tracking application built with React, Node.js, Express, and MongoDB.

## 📋 Features

### Core Features

- ✅ User authentication with JWT
- ✅ Add, view, update, and delete transactions
- ✅ Track income and expenses
- ✅ Real-time balance calculation
- ✅ Category-based organization
- ✅ Monthly and category filtering
- ✅ Responsive design with Tailwind CSS

### Advanced Features

- 📊 Monthly income vs expenses charts
- 📈 Expense breakdown by category (Pie chart)
- 🔍 Filter transactions by month and category
- 📥 Export transactions to CSV
- 🌙 Dark mode toggle
- 📱 Mobile-friendly interface

## 🛠️ Tech Stack

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password Security**: bcryptjs
- **CORS**: express-cors

### Frontend

- **Library**: React 18
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Charts**: Chart.js & react-chartjs-2
- **Date Handling**: date-fns
- **Routing**: React Router

## 📁 Project Structure

```
Expense_Tracker/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── transactionController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Transaction.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── transactions.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── .gitignore
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AuthForm.js
    │   │   ├── SummaryCards.js
    │   │   ├── TransactionForm.js
    │   │   ├── TransactionTable.js
    │   │   ├── FilterBar.js
    │   │   ├── ChartComponent.js
    │   │   └── Navbar.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   └── Dashboard.js
    │   ├── services/
    │   │   └── api.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── utils/
    │   │   └── helpers.js
    │   ├── App.js
    │   ├── index.js
    │   ├── index.css
    │   └── public/
    │       └── index.html
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── .env.example
    ├── package.json
    └── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**

   ```bash
   cd backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create .env file**

   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**

   ```env
   MONGODB_URI=mongodb://localhost:27017/expense_tracker
   PORT=5000
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

5. **Start the backend server**
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**

   ```bash
   cd frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create .env file**

   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**

   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

5. **Start the React development server**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints

#### Register

```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: { user, token }
```

#### Login

```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: { user, token }
```

#### Get Current User

```
GET /api/auth/me
Authorization: Bearer {token}

Response: { user }
```

### Transaction Endpoints

#### Get All Transactions

```
GET /api/transactions?month=2024-01&category=Food
Authorization: Bearer {token}

Response: { transactions, summary: { income, expenses, balance } }
```

#### Get Single Transaction

```
GET /api/transactions/:id
Authorization: Bearer {token}

Response: { transaction }
```

#### Create Transaction

```
POST /api/transactions
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Grocery Shopping",
  "amount": 50,
  "type": "Expense",
  "category": "Food",
  "date": "2024-01-15",
  "description": "Weekly groceries"
}

Response: { message, transaction }
```

#### Update Transaction

```
PUT /api/transactions/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated title",
  "amount": 75,
  ...
}

Response: { message, transaction }
```

#### Delete Transaction

```
DELETE /api/transactions/:id
Authorization: Bearer {token}

Response: { message }
```

#### Get Statistics

```
GET /api/transactions/statistics
Authorization: Bearer {token}

Response: { categoryStats, monthlyData }
```

#### Export to CSV

```
GET /api/transactions/export
Authorization: Bearer {token}

Response: CSV file download
```

## 🎨 UI Components

### SummaryCards

Displays total income, total expenses, and remaining balance in card format.

### TransactionForm

Form to add new transactions with validation and all required fields.

### TransactionTable

Responsive table displaying all transactions with edit and delete options.

### FilterBar

Filter transactions by month and category, with export to CSV button.

### ChartComponent

- Pie chart showing expense breakdown by category
- Bar chart showing monthly income vs expenses

### Navbar

Navigation bar with user info, dark mode toggle, and logout button.

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected API routes
- Input validation on client and server
- CORS enabled
- Error handling middleware

## 🎯 Usage Guide

### Adding a Transaction

1. Fill in the transaction form with title, amount, type, category, and date
2. Optionally add a description
3. Click "Add Transaction"
4. Transaction will appear in the table

### Filtering Transactions

1. Use the month selector to filter by specific month
2. Use the category dropdown to filter by category
3. Filters work together for combined filtering

### Exporting Data

1. Click the "📥 Export CSV" button
2. CSV file will download with all transactions
3. Open in Excel or any spreadsheet application

### Dark Mode

1. Click the sun/moon icon in the navbar
2. Interface will switch to dark theme
3. Preference persists during session

## 📊 Categories

- **Food**: Groceries, restaurants, dining
- **Transport**: Gas, public transportation, vehicle maintenance
- **Bills**: Utilities, rent, subscriptions
- **Salary**: Income from employment
- **Shopping**: Retail purchases, online shopping
- **Other**: Miscellaneous transactions

## 🐛 Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running locally or check Atlas connection string
- Verify `MONGODB_URI` in .env file

### API Not Responding

- Check if backend server is running on port 5000
- Verify `REACT_APP_API_URL` in frontend .env

### Token Expired

- Log out and log back in
- Token will be refreshed on login

### Charts Not Displaying

- Ensure Chart.js is installed: `npm install chart.js react-chartjs-2`
- Check browser console for errors

## 📝 Future Enhancements

- [ ] Budget setting and alerts
- [ ] Recurring transactions
- [ ] Multiple currency support
- [ ] Spending analytics and insights
- [ ] Mobile app (React Native)
- [ ] Two-factor authentication
- [ ] Transaction tagging
- [ ] Shared expenses splitting
- [ ] Automated backups
- [ ] Advanced reporting

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Contributing

Contributions are welcome! Please fork the repository and create a pull request.

## 📧 Support

For issues and questions, please create an issue in the repository.

---

**Created**: February 2024
**Version**: 1.0.0
