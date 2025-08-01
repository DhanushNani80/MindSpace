# 🗄️ MongoDB Database Setup for MindSpace Authentication

## 🎯 Option 1: MongoDB Atlas (Cloud Database - Recommended)

### Step 1: Create MongoDB Atlas Account
1. Go to [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free"
3. Sign up with your email
4. Choose "Build a database"
5. Select "FREE" tier (M0 Sandbox)
6. Choose a cloud provider and region (default is fine)
7. Click "Create Cluster"

### Step 2: Create Database User
1. In Atlas dashboard, go to "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `mindspace`
5. Password: `mindspace123` (or create your own secure password)
6. Database User Privileges: "Read and write to any database"
7. Click "Add User"

### Step 3: Configure Network Access
1. Go to "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### Step 4: Get Connection String
1. Go to "Database" → "Connect"
2. Choose "Connect your application"
3. Select "Node.js" and version "4.1 or later"
4. Copy the connection string
5. Replace `<password>` with your password

### Step 5: Update .env File
Replace the MONGODB_URI in your `.env` file with your connection string:
```env
MONGODB_URI=mongodb+srv://mindspace:<password>@cluster0.xxxxx.mongodb.net/mindspace?retryWrites=true&w=majority
```

## 🎯 Option 2: Local MongoDB Installation

### For Windows:
1. Download MongoDB Community Server from [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Run the installer
3. Choose "Complete" installation
4. Install MongoDB as a Service
5. Install MongoDB Compass (GUI tool)

### Update .env for Local MongoDB:
```env
MONGODB_URI=mongodb://localhost:27017/mindspace
```

## 🎯 Option 3: MongoDB Docker (Advanced)

```bash
docker run --name mindspace-mongo -p 27017:27017 -d mongo:latest
```

## 🧪 Testing Database Connection

After setting up MongoDB, test the connection:

1. Start your backend server:
```bash
cd backend
npm install
node server.js
```

2. You should see:
```
✅ MongoDB connected successfully
🚀 MindSpace Authentication Server with Database Storage
```

3. Test the API:
```bash
curl http://localhost:5000/api/health
```

## 🔧 Troubleshooting

### Connection Issues:
- Check your internet connection
- Verify the connection string is correct
- Ensure IP address is whitelisted in Atlas
- Check username/password are correct

### Local MongoDB Issues:
- Ensure MongoDB service is running
- Check if port 27017 is available
- Verify MongoDB is installed correctly

## 🎯 Recommended: Use MongoDB Atlas

MongoDB Atlas is recommended because:
- ✅ No local installation required
- ✅ Free tier available
- ✅ Automatic backups
- ✅ Built-in security
- ✅ Easy to scale
- ✅ Works from anywhere
