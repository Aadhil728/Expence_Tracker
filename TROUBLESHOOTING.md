# Troubleshooting Guide

## 🔴 Common Issues & Solutions

### 1. MongoDB Connection Issues

#### Problem: "MongoServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017"

**Solutions:**

- Check if MongoDB is running

  ```bash
  # Windows
  Get-Service MongoDB

  # Mac (with Homebrew)
  brew services list | grep mongodb

  # Linux
  sudo systemctl status mongod
  ```

- Start MongoDB if not running

  ```bash
  # Windows
  net start MongoDB

  # Mac
  brew services start mongodb-community

  # Linux
  sudo systemctl start mongod
  ```

- Verify connection string in `.env`

  ```
  MONGODB_URI=mongodb://localhost:27017/expense_tracker
  ```

- If using MongoDB Atlas, check connection string:
  ```
  MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/expense_tracker?retryWrites=true&w=majority
  ```

---

### 2. Port Already in Use

#### Problem: "Error: listen EADDRINUSE :::5000"

**Solution:**

```bash
# Windows - Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

**Alternative:** Change port in `.env`

```
PORT=5001
```

Then update frontend `.env`:

```
REACT_APP_API_URL=http://localhost:5001/api
```

---

### 3. Module Not Found Errors

#### Problem: "Cannot find module 'express'"

**Solution:**

```bash
# Clear node_modules and reinstall
cd backend
rm -rf node_modules
npm install

# Or for frontend
cd frontend
rm -rf node_modules
npm install
```

---

### 4. CORS Error in Browser

#### Problem: "Access to XMLHttpRequest blocked by CORS policy"

**Causes & Solutions:**

1. Backend not running

   ```bash
   cd backend && npm run dev
   ```

2. Wrong API URL in frontend `.env`

   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

3. Need to restart frontend after changing `.env`
   ```bash
   # Stop and restart
   npm start
   ```

---

### 5. JWT Token Errors

#### Problem: "Invalid token" or "No token provided"

**Solutions:**

1. Token not saved to localStorage
   - Check browser DevTools → Application → Storage → localStorage
   - Should have key: `token`

2. Token format incorrect
   - Ensure it starts with "eyJ"
   - Full header: `Authorization: Bearer eyJ...`

3. Token expired
   - Login again to get new token
   - New token has 7-day expiration

4. Wrong JWT_SECRET in backend `.env`
   ```
   JWT_SECRET=your_super_secret_key_here
   ```

---

### 6. Validation Errors

#### Problem: "Please provide all required fields"

**Required Fields for Transaction:**

- title (string, not empty)
- amount (number > 0)
- type (Income or Expense)
- category (Food/Transport/Bills/Salary/Shopping/Other)

**Check:**

```javascript
{
  "title": "Valid Title",
  "amount": 50.00,
  "type": "Expense",
  "category": "Food",
  "date": "2024-01-15"
}
```

---

### 7. Email Already Exists

#### Problem: "Email already registered"

**Solution:**

1. Use different email for registration
2. Or delete user from MongoDB:
   ```bash
   db.users.deleteOne({ email: "email@example.com" })
   ```

---

### 8. Charts Not Displaying

#### Problem: Charts appear blank or show errors

**Solutions:**

1. Ensure libraries are installed

   ```bash
   cd frontend
   npm install chart.js react-chartjs-2
   ```

2. No transaction data
   - Create some transactions first
   - Charts need data to display

3. Check browser console for errors
   - Open DevTools → Console
   - Look for specific error messages

---

### 9. Build Errors

#### Problem: "Failed to compile"

**Solutions:**

1. Check syntax errors

   ```bash
   npm run build
   # Shows detailed errors
   ```

2. Clear cache and reinstall

   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm start
   ```

3. Node version compatibility
   ```bash
   node --version  # Should be v14 or higher
   ```

---

### 10. Tailwind CSS Not Loading

#### Problem: "Styles not applying"

**Solutions:**

1. Clear browser cache
   - Chrome: Ctrl+Shift+Delete
   - Firefox: Ctrl+Shift+Delete

2. Restart frontend server

   ```bash
   npm start
   ```

3. Verify tailwind.config.js

   ```javascript
   content: ['./src/**/*.{js,jsx,ts,tsx}'],
   ```

4. Check index.css has directives
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

---

### 11. Data Not Persisting

#### Problem: "Transactions disappear after refresh"

**Solutions:**

1. Check MongoDB connection
   - Ensure database is running
   - Verify connection string

2. Verify data is in database

   ```bash
   db.transactions.find()
   ```

3. Check userId in transactions
   - All transactions should have userId

---

### 12. Export CSV Not Working

#### Problem: "Export button does nothing"

**Solutions:**

1. Check browser console for errors
   - Open DevTools → Console
   - Look for error messages

2. Ensure transactions exist
   - Create transactions first
   - Then try export

3. Check browser CORS settings
   - Allow mixed content if needed

---

### 13. Login Loop (Keep Getting Redirected)

#### Problem: "Always redirect to login even after login"

**Solutions:**

1. Check token storage

   ```javascript
   localStorage.getItem("token"); // Should return token
   ```

2. Check AuthContext logic
   - Token should be saved on login
   - Token should be retrieved on app load

3. Browser storage disabled
   - Check if localStorage is enabled
   - Some browsers/modes disable it

---

### 14. Slow Performance

#### Problem: "App feels sluggish"

**Solutions:**

1. Check database indexes
   - Ensure userId and date are indexed

2. Limit data in queries

   ```javascript
   // Good: limit results
   const recent = transactions.slice(0, 100);
   ```

3. Optimize React components
   - Use React.memo for expensive components
   - Avoid unnecessary re-renders

4. Check Network tab
   - See if API calls are slow
   - Look for large data transfers

---

### 15. Cannot Push to Git

#### Problem: "Git authentication fails"

**Solution:**

```bash
# Generate SSH key
ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa

# Add to GitHub/GitLab
cat ~/.ssh/id_rsa.pub  # Copy and paste to Git settings
```

---

## 🛠️ Debugging Tips

### 1. Console Logging

```javascript
// Backend
console.log("Transaction created:", transaction);

// Frontend
console.log("Response:", response.data);
```

### 2. Browser DevTools

- Network tab: See API calls
- Console: See JavaScript errors
- Application: Check localStorage/cookies

### 3. MongoDB Compass

```
GUI tool to inspect database
Download: https://www.mongodb.com/products/compass
```

### 4. Postman Testing

```
Test API endpoints before frontend
Import API collection
```

### 5. VS Code Debugging

```json
// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Backend",
      "program": "${workspaceFolder}/backend/src/server.js"
    }
  ]
}
```

---

## 📋 Diagnostic Checklist

Before posting an issue, verify:

- [ ] Node.js installed (v14+)
- [ ] MongoDB running
- [ ] `.env` files created with correct values
- [ ] `npm install` ran in both directories
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] No console errors in browser
- [ ] No console errors in terminal
- [ ] Firewall not blocking ports
- [ ] Correct credentials for login

---

## 🆘 Getting Help

### 1. Check Documentation

- [README.md](README.md)
- [SETUP.md](SETUP.md)
- [API_TEST.md](API_TEST.md)
- [TECH_STACK.md](TECH_STACK.md)

### 2. Search Similar Issues

- GitHub Issues
- Stack Overflow
- MongoDB Forums

### 3. Enable Debug Mode

```javascript
// Backend
process.env.DEBUG = "true";
console.log("Debug:", variable);

// Frontend
console.log("Debug:", state);
```

### 4. Collect Information

- Error message (exact text)
- Browser console errors
- Terminal output
- Steps to reproduce
- Screenshots

---

## 🎯 Quick Reset

If everything is broken, here's a full reset:

```bash
# Kill all servers
# Windows: Ctrl+C in terminals

# Clear everything
cd backend
rm -rf node_modules
rm package-lock.json

cd ../frontend
rm -rf node_modules
rm package-lock.json

# Reinstall
cd ../backend
npm install

cd ../frontend
npm install

# Start fresh
# Terminal 1: cd backend && npm run dev
# Terminal 2: cd frontend && npm start
```

---

Last Updated: February 2024
