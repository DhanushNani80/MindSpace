# 🧠 MindSpace Authentication System Setup Guide

## 🎯 Complete Authentication System Features

✅ **User Registration** - Store user details in database  
✅ **Secure Login** - Password hashing with bcrypt  
✅ **JWT Tokens** - Secure authentication tokens  
✅ **Protected Routes** - API endpoints that require authentication  
✅ **Role-based Access** - Student and Counselor roles  
✅ **Input Validation** - Comprehensive form validation  
✅ **Error Handling** - Proper error messages and status codes  

## 🚀 Quick Start (Simplified Version)

### Step 1: Navigate to Project Directory
```powershell
cd "c:\Users\dhanu\OneDrive\Documents\mindspace[1]\mindspace"
```

### Step 2: Install Backend Dependencies (Simple Version)
```powershell
cd backend
npm init -y
npm install express cors helmet morgan express-rate-limit dotenv jsonwebtoken bcryptjs express-validator
```

### Step 3: Start the Simple Authentication Server
```powershell
node simpleServer.js
```

### Step 4: Test the Authentication System
Open `auth-test.html` in your browser to test all authentication features.

## 📋 Manual Setup Instructions

### Backend Setup

1. **Open Terminal/PowerShell as Administrator**

2. **Navigate to Backend Directory**
   ```powershell
   cd "c:\Users\dhanu\OneDrive\Documents\mindspace[1]\mindspace\backend"
   ```

3. **Install Dependencies**
   ```powershell
   npm install
   ```
   
   If that fails, install individually:
   ```powershell
   npm install express cors helmet morgan express-rate-limit dotenv jsonwebtoken bcryptjs express-validator
   ```

4. **Start the Server**
   ```powershell
   node simpleServer.js
   ```

### Frontend Setup

1. **Open New Terminal Window**

2. **Navigate to Frontend Directory**
   ```powershell
   cd "c:\Users\dhanu\OneDrive\Documents\mindspace[1]\mindspace\frontend"
   ```

3. **Install Dependencies**
   ```powershell
   npm install
   ```

4. **Start Frontend Development Server**
   ```powershell
   npm start
   ```

## 🧪 Testing the Authentication System

### Option 1: HTML Test Page
1. Open `auth-test.html` in your browser
2. Click "Check Server Health" to verify backend is running
3. Test user registration with the form
4. Test login with correct and incorrect credentials
5. Test protected routes with and without tokens

### Option 2: Manual API Testing

#### Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Student",
    "email": "test@student.com",
    "password": "password123",
    "role": "student",
    "university": "Test University"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@student.com",
    "password": "password123"
  }'
```

#### Access Protected Route
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🗄️ Database Options

### Option 1: File-based Storage (Default)
- No installation required
- Users stored in `backend/data/users.json`
- Perfect for development and testing

### Option 2: MongoDB (Production)
1. Install MongoDB Community Server
2. Update `.env` file with MongoDB connection string
3. Use `server.js` instead of `simpleServer.js`

## 🔧 Configuration

### Environment Variables (backend/.env)
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=mindspace_jwt_secret_key_2024_secure
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

## 📁 File Structure
```
mindspace/
├── backend/
│   ├── routes/
│   │   ├── auth.js (MongoDB version)
│   │   └── simpleAuth.js (File-based version)
│   ├── utils/
│   │   └── fileAuth.js (File-based authentication)
│   ├── data/
│   │   └── users.json (User storage)
│   ├── server.js (MongoDB version)
│   ├── simpleServer.js (File-based version)
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   └── components/
│   │       ├── auth/
│   │       │   ├── Login.js
│   │       │   └── Register.js
│   │       └── ProtectedRoute.js
│   └── package.json
└── auth-test.html (Testing interface)
```

## 🎯 Authentication Flow

1. **Registration**: User submits form → Password hashed → User saved to database → JWT token generated
2. **Login**: User submits credentials → Password verified → JWT token generated → User data returned
3. **Protected Access**: Request includes JWT token → Token verified → User data attached to request → Route accessed

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Tokens**: Secure, expiring tokens
- **Input Validation**: Server-side validation for all inputs
- **Rate Limiting**: Prevents brute force attacks
- **CORS Protection**: Configured for frontend domain
- **Helmet Security**: Additional security headers

## 🚨 Troubleshooting

### Server Won't Start
- Check if port 5000 is available
- Verify all dependencies are installed
- Check for syntax errors in console

### Authentication Fails
- Verify JWT_SECRET is set in .env
- Check if user exists in database/file
- Verify password is correct

### Frontend Can't Connect
- Ensure backend is running on port 5000
- Check CORS configuration
- Verify API_URL in frontend

## 📞 Support

If you encounter issues:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure environment variables are set correctly
4. Test with the HTML test page first
