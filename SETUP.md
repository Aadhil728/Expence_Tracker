# Quick Setup Guide

## Installation & Running the Application

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Setup MongoDB

**Option A: Local MongoDB**

- Install MongoDB from https://www.mongodb.com/try/download/community
- Start MongoDB service

**Option B: MongoDB Atlas (Cloud)**

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get connection string
5. Replace in `.env` file

### Step 3: Create Backend .env File

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your settings:

```
MONGODB_URI=mongodb://localhost:27017/expense_tracker
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_12345
NODE_ENV=development
```

### Step 4: Start Backend Server

```bash
cd backend
npm run dev
```

Expected output:

```
Server running on port 5000
MongoDB Connected: localhost
```

### Step 5: Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Step 6: Create Frontend .env File

```bash
cd frontend
cp .env.example .env
```

### Step 7: Start Frontend Application

```bash
cd frontend
npm start
```

The app will automatically open at `http://localhost:3000`

## 🎯 First Time Usage

1. **Register**: Create a new account
   - Go to http://localhost:3000/register
   - Fill in name, email, password
   - Click Register

2. **Login**: Log in with credentials
   - Go to http://localhost:3000/login
   - Enter email and password
   - Click Login

3. **Add First Transaction**:
   - Fill in transaction form
   - Click "Add Transaction"

4. **View Dashboard**:
   - See summary cards with income/expenses/balance
   - View transaction history table
   - Check charts

## 📦 Project Dependencies

### Backend (node_modules)

- express: Web framework
- mongoose: MongoDB ODM
- jsonwebtoken: JWT authentication
- bcryptjs: Password hashing
- cors: Cross-origin requests
- dotenv: Environment variables

### Frontend (node_modules)

- react: UI library
- axios: HTTP client
- tailwindcss: CSS framework
- chart.js: Charts library
- react-chartjs-2: React charts wrapper

## ✅ Verification Checklist

- [ ] MongoDB is running
- [ ] Backend server starts without errors
- [ ] Frontend app opens in browser
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can add a transaction
- [ ] Dashboard loads with data
- [ ] Charts display correctly
- [ ] Filter works
- [ ] CSV export works

## 🔄 Development Workflow

### Terminal 1 (Backend):

```bash
cd backend
npm run dev
```

### Terminal 2 (Frontend):

```bash
cd frontend
npm start
```

Now make changes in your code editor and see live updates!

## 🐛 Common Issues & Solutions

### Port 5000 already in use

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Port 3000 already in use

```bash
# In frontend, it will ask to use different port
# Press Y to use port 3001
```

### MongoDB Connection Refused

1. Check if MongoDB is running
2. Verify connection string in `.env`
3. Check MongoDB logs

### Modules not found

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### CORS Error

- Ensure backend is running on port 5000
- Check `REACT_APP_API_URL` in frontend `.env`

## 📚 File Locations

- **Backend code**: `backend/src/`
- **Frontend code**: `frontend/src/`
- **Frontend public**: `frontend/public/`
- **Database models**: `backend/src/models/`
- **API routes**: `backend/src/routes/`
- **React components**: `frontend/src/components/`

## 🚀 Deploy (Optional)

### Backend Deployment (Heroku)

1. Create Heroku account
2. Install Heroku CLI
3. `heroku login`
4. `heroku create your-app-name`
5. `git push heroku main`

### Frontend Deployment (Vercel)

1. Create Vercel account
2. Install Vercel CLI
3. `vercel`
4. Follow prompts

## 📞 Support

If you encounter issues:

1. Check console for error messages
2. Review .env file settings
3. Verify all dependencies installed
4. Check if servers are running
5. Review logs for detailed errors

Happy tracking! 💰
