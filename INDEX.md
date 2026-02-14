# Project Index - File Guide

## 📍 Start Here

1. **First Time?** → Read [QUICKSTART.md](QUICKSTART.md)
2. **Need Setup Help?** → Read [SETUP.md](SETUP.md)
3. **Having Issues?** → Read [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
4. **Want Details?** → Read [README.md](README.md)

---

## 📦 Backend Files

### Configuration

- `backend/package.json` - Dependencies and scripts
- `backend/.env.example` - Environment template
- `backend/src/config/database.js` - MongoDB connection

### Models (Database Schemas)

- `backend/src/models/User.js` - User schema with authentication
- `backend/src/models/Transaction.js` - Transaction schema with all fields

### Controllers (Business Logic)

- `backend/src/controllers/authController.js` - Registration, login, user profile
- `backend/src/controllers/transactionController.js` - CRUD operations, filtering, export

### Routes (API Endpoints)

- `backend/src/routes/auth.js` - Authentication endpoints
- `backend/src/routes/transactions.js` - Transaction endpoints

### Middleware

- `backend/src/middleware/auth.js` - JWT verification
- `backend/src/middleware/errorHandler.js` - Error handling

### Entry Point

- `backend/src/server.js` - Main server file

---

## 🎨 Frontend Files

### Configuration

- `frontend/package.json` - Dependencies and scripts
- `frontend/.env.example` - Environment template
- `frontend/tailwind.config.js` - Tailwind CSS configuration
- `frontend/postcss.config.js` - PostCSS configuration

### Entry Points

- `frontend/public/index.html` - HTML template
- `frontend/src/index.js` - React entry point
- `frontend/src/App.js` - Main App component with routing

### Styling

- `frontend/src/index.css` - Global styles with Tailwind

### Services (API Communication)

- `frontend/src/services/api.js` - Axios instance and API calls

### State Management

- `frontend/src/context/AuthContext.js` - Authentication context

### Utilities

- `frontend/src/utils/helpers.js` - Helper functions (formatting, validation, colors)

### Components (Reusable)

- `frontend/src/components/AuthForm.js` - Login/Register form
- `frontend/src/components/Navbar.js` - Top navigation bar
- `frontend/src/components/SummaryCards.js` - Income/Expense/Balance cards
- `frontend/src/components/TransactionForm.js` - Add transaction form
- `frontend/src/components/TransactionTable.js` - Transactions display table
- `frontend/src/components/FilterBar.js` - Month/Category filters
- `frontend/src/components/ChartComponent.js` - Charts (Pie & Bar)
- `frontend/src/components/ProtectedRoute.js` - Route protection

### Pages (Full Page Components)

- `frontend/src/pages/Login.js` - Login page
- `frontend/src/pages/Register.js` - Register page
- `frontend/src/pages/Dashboard.js` - Main dashboard page

---

## 📚 Documentation

### Quick References

- [QUICKSTART.md](QUICKSTART.md) - 5-minute quick start guide
- [SETUP.md](SETUP.md) - Detailed setup instructions
- [README.md](README.md) - Complete feature documentation
- [API_TEST.md](API_TEST.md) - API endpoints and testing guide
- [TECH_STACK.md](TECH_STACK.md) - Technology overview
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Problem solving guide

### This File

- [INDEX.md](INDEX.md) - This file (file guide)

---

## 🔍 Quick File Finder

### Need to...

**Add a new component?**
→ Create in `frontend/src/components/`

**Add an API endpoint?**
→ Update `backend/src/routes/` and `backend/src/controllers/`

**Change database schema?**
→ Edit `backend/src/models/`

**Fix styling issues?**
→ Check `frontend/src/index.css` or component files

**Change API URL?**
→ Update `frontend/.env` (REACT_APP_API_URL)

**Change database connection?**
→ Update `backend/.env` (MONGODB_URI)

**Add authentication?**
→ See `backend/src/middleware/auth.js`

**Handle errors?**
→ See `backend/src/middleware/errorHandler.js`

**Customize Tailwind colors?**
→ Edit `frontend/tailwind.config.js`

---

## 📊 Component Tree

```
App.js
├── Router
│   ├── /login → Login.js
│   │   └── AuthForm (isLogin=true)
│   ├── /register → Register.js
│   │   └── AuthForm (isLogin=false)
│   └── /dashboard → Dashboard.js (Protected)
│       ├── Navbar
│       ├── SummaryCards
│       ├── ChartComponent
│       ├── TransactionForm
│       ├── FilterBar
│       └── TransactionTable
└── AuthProvider (Context)
```

---

## 🔄 API Route Structure

```
/api
├── /auth
│   ├── POST /register
│   ├── POST /login
│   └── GET /me
└── /transactions
    ├── GET / (with filters)
    ├── GET /statistics
    ├── GET /export
    ├── GET /:id
    ├── POST /
    ├── PUT /:id
    └── DELETE /:id
```

---

## 💾 Database Collections

### users

```
_id: ObjectId
name: String
email: String (unique)
password: String (hashed)
createdAt: Date
updatedAt: Date
```

### transactions

```
_id: ObjectId
userId: ObjectId (reference to User)
title: String
amount: Number
type: String (Income/Expense)
category: String
date: Date
description: String
createdAt: Date
updatedAt: Date
```

---

## 🚀 Running the Application

### Terminal 1 (Backend):

```bash
cd backend
npm install  # First time only
npm run dev
```

### Terminal 2 (Frontend):

```bash
cd frontend
npm install  # First time only
npm start
```

---

## 🎯 Feature Locations

| Feature             | Files                                                                |
| ------------------- | -------------------------------------------------------------------- |
| Login/Register      | `Frontend: AuthForm.js, AuthContext.js` `Backend: authController.js` |
| Add Transaction     | `Frontend: TransactionForm.js` `Backend: transactionController.js`   |
| View Transactions   | `Frontend: TransactionTable.js` `Backend: transactionController.js`  |
| Filter Transactions | `Frontend: FilterBar.js` `Backend: transactionController.js`         |
| Charts              | `Frontend: ChartComponent.js`                                        |
| Export CSV          | `Frontend: Dashboard.js` `Backend: transactionController.js`         |
| Dark Mode           | `Frontend: Navbar.js, index.css`                                     |
| Navigation          | `Frontend: Navbar.js, App.js`                                        |
| Validation          | `Frontend: helpers.js` `Backend: transactionController.js`           |

---

## 📋 Development Workflow

1. **Create a feature**
   - Frontend: Add component in `components/`
   - Backend: Add route in `routes/`

2. **Test the API**
   - Use Postman or curl
   - Reference: [API_TEST.md](API_TEST.md)

3. **Connect Frontend to Backend**
   - Call API in component
   - Use `frontend/src/services/api.js`

4. **Style with Tailwind**
   - Add className in components
   - Reference: [tailwind.config.js](frontend/tailwind.config.js)

5. **Test in Browser**
   - Open http://localhost:3000
   - Check browser console for errors

---

## 🔐 Security Files

- `backend/src/middleware/auth.js` - JWT authentication
- `backend/src/controllers/authController.js` - Password hashing
- `backend/src/middleware/errorHandler.js` - Error handling

---

## 📈 Performance Optimization

- Lazy loading in React
- Database indexes on userId, email, date
- Efficient API queries in controllers
- Debouncing in filters

---

## 🧪 Testing Files

All files support testing. Start with:

1. Test API: Use [API_TEST.md](API_TEST.md)
2. Manual testing: Use frontend UI
3. Browser console: Check for errors

---

## 🎨 UI/UX Files

- `frontend/src/index.css` - Global styles
- `frontend/tailwind.config.js` - Tailwind configuration
- `frontend/src/utils/helpers.js` - Color and formatting helpers
- `frontend/src/components/Navbar.js` - Theme toggle

---

## 📱 Responsive Design

All components are mobile-responsive using Tailwind's grid system:

- Mobile-first approach
- Breakpoints: `md:` (768px), `lg:` (1024px)
- See components for examples

---

## 🔄 State Management

- **Auth State**: `frontend/src/context/AuthContext.js`
- **Local State**: In individual components (useState)
- **Global State**: Using Context API

No Redux needed for this project!

---

## 💡 Tips

1. **Debugging**: Use `console.log()` and browser DevTools
2. **Styling**: Search for class in Tailwind docs
3. **API Issues**: Check [API_TEST.md](API_TEST.md)
4. **Errors**: Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
5. **Architecture**: Check [TECH_STACK.md](TECH_STACK.md)

---

## 📞 File Modification Guide

### Add New Feature

1. **Backend**:
   - Add model in `src/models/`
   - Add controller in `src/controllers/`
   - Add route in `src/routes/`

2. **Frontend**:
   - Create component in `src/components/`
   - Create service method in `src/services/api.js`
   - Use component in page

### Fix Bug

1. Identify affected file
2. Check related files
3. Test with Postman/browser
4. Verify database state

---

## 🎓 Learning Path

1. **Understand Structure**: Read [TECH_STACK.md](TECH_STACK.md)
2. **Run Application**: Follow [QUICKSTART.md](QUICKSTART.md)
3. **Test APIs**: Use [API_TEST.md](API_TEST.md)
4. **Add Features**: Modify relevant files above
5. **Deploy**: Follow production guides

---

**Total Files**: 40+
**Lines of Code**: 3000+
**Features**: 15+

---

Last Updated: February 2024
