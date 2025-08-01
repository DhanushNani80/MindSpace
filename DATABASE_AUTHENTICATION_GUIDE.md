# 🗄️ MindSpace Database Authentication System

## 🎯 Complete Database Authentication Features

✅ **MongoDB Database Storage** - All user data stored in MongoDB  
✅ **Secure Password Hashing** - bcrypt with salt for password security  
✅ **JWT Token Authentication** - Secure session management  
✅ **User Registration** - Store complete user profiles in database  
✅ **Login Validation** - Authenticate against database records  
✅ **Protected Routes** - Database user lookup for authorization  
✅ **Role-based Access** - Student and Counselor roles with different permissions  
✅ **Data Persistence** - User data survives server restarts  
✅ **Profile Management** - Update user profiles stored in database  

## 🚀 Quick Setup

### Step 1: Set Up MongoDB Database

**Option A: MongoDB Atlas (Recommended - Free Cloud Database)**
1. Go to [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (choose FREE tier)
4. Create a database user (username: `mindspace`, password: your choice)
5. Add your IP to whitelist (or allow all IPs for development)
6. Get your connection string

**Option B: Local MongoDB**
1. Download and install MongoDB Community Server
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/mindspace`

### Step 2: Configure Database Connection
Update `backend/.env` file:
```env
MONGODB_URI=your_mongodb_connection_string_here
```

### Step 3: Install Dependencies and Start Server
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install express mongoose cors helmet morgan express-rate-limit dotenv jsonwebtoken bcryptjs express-validator

# Start the database server
node server.js
```

### Step 4: Test Database Authentication
```bash
# Run the database authentication test
node test-database-auth.js
```

## 🎯 Easy Setup Options

### Option 1: Double-click Setup (Windows)
1. Double-click `START_DATABASE_SERVER.cmd`
2. Server will install dependencies and start automatically

### Option 2: MongoDB Setup Script
```bash
node setup-mongodb.js
```
Follow the prompts to configure your database connection.

## 🧪 Testing Your Database Authentication

### Test 1: Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Student",
    "email": "test@student.com",
    "password": "password123",
    "role": "student",
    "university": "Test University",
    "course": "Computer Science",
    "year": 2
  }'
```

### Test 2: Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@student.com",
    "password": "password123"
  }'
```

### Test 3: Get User Profile (Protected Route)
```bash
curl -X GET http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 📊 Database Schema

### User Document Structure
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "student" | "counselor" | "admin",
  profile: {
    university: String,      // For students
    course: String,          // For students
    year: Number,            // For students
    specialization: String,  // For counselors
    experience: Number,      // For counselors
    isVerified: Boolean,     // For counselors
    bio: String,
    phone: String,
    avatar: String
  },
  preferences: {
    notifications: { email: Boolean, push: Boolean },
    privacy: { showProfile: Boolean, allowMessages: Boolean },
    theme: "light" | "dark" | "mood-based",
    language: String
  },
  isActive: Boolean,
  lastLogin: Date,
  loginAttempts: Number,
  lockUntil: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔒 Security Features

- **Password Hashing**: bcrypt with 12 salt rounds
- **JWT Tokens**: Secure tokens with expiration
- **Account Locking**: Automatic lockout after failed attempts
- **Input Validation**: Server-side validation for all inputs
- **Rate Limiting**: Prevents brute force attacks
- **CORS Protection**: Configured for frontend domain
- **Helmet Security**: Additional security headers

## 🛠️ API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `POST /logout` - Logout user
- `GET /me` - Get current user (alternative endpoint)

### User Routes (`/api/users`)
- `GET /profile` - Get user profile
- `PUT /profile` - Update user profile
- `GET /counselors` - Get verified counselors (students only)

### Health Check
- `GET /api/health` - Server and database status

## 🔧 Environment Variables

Required in `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
ADMIN_EMAIL=admin@mindspace.com
ADMIN_PASSWORD=admin123
```

## 🚨 Troubleshooting

### Database Connection Issues
- Verify MongoDB connection string is correct
- Check if MongoDB service is running (local) or accessible (Atlas)
- Ensure database user has proper permissions
- Check IP whitelist settings in MongoDB Atlas

### Authentication Issues
- Verify JWT_SECRET is set in environment variables
- Check if user exists in database
- Ensure password is correct and properly hashed
- Verify token is being sent in Authorization header

### Server Issues
- Check if port 5000 is available
- Verify all dependencies are installed
- Check console for error messages
- Ensure .env file is in backend directory

## 📈 Production Considerations

### Database
- Use MongoDB Atlas for production
- Set up proper database indexes
- Configure database backups
- Monitor database performance

### Security
- Use strong JWT secrets
- Enable HTTPS in production
- Set up proper CORS origins
- Implement rate limiting
- Add input sanitization
- Set up logging and monitoring

### Scaling
- Consider database connection pooling
- Implement caching for frequently accessed data
- Set up load balancing if needed
- Monitor server performance

## 🎯 Next Steps

1. **Test the database authentication** using the provided test scripts
2. **Customize user profiles** by adding additional fields to the User model
3. **Implement password reset** functionality
4. **Add email verification** for new users
5. **Set up admin panel** for user management
6. **Add social login** options (Google, Facebook, etc.)
7. **Implement two-factor authentication** for enhanced security

Your MindSpace application now has a complete, production-ready authentication system with database storage! 🎉
