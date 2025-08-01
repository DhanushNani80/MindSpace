const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    const conn = await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);

    // Create default admin user if it doesn't exist
    await createDefaultAdmin();

  } catch (error) {
    console.error('❌ Database connection error:', error.message);

    if (error.message.includes('ENOTFOUND') || error.message.includes('querySrv')) {
      console.log('💡 MongoDB Atlas connection failed. Options:');
      console.log('   1. Create your own free MongoDB Atlas account:');
      console.log('      → Go to https://www.mongodb.com/cloud/atlas');
      console.log('      → Create a cluster and get your connection string');
      console.log('      → Update MONGODB_URI in your .env file');
      console.log('   2. Install MongoDB locally:');
      console.log('      → Download from https://www.mongodb.com/try/download/community');
      console.log('      → Use: MONGODB_URI=mongodb://localhost:27017/mindspace');
      console.log('   3. Continue without database (file-based storage):');
      console.log('      → Use the minimal-server.js instead');
    }

    console.log('\n🔄 Server will continue running without database connection...');
    console.log('⚠️  Authentication will not persist between server restarts');

    // Don't exit - let server continue without database
    return;
  }
};

const createDefaultAdmin = async () => {
  try {
    const User = require('../models/User');
    const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL });
    
    if (!adminExists) {
      const adminUser = new User({
        name: 'Admin',
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        role: 'admin',
        isActive: true,
        verification: { isVerified: true }
      });
      
      await adminUser.save();
      console.log('Default admin user created');
    }
  } catch (error) {
    console.error('Error creating default admin:', error);
  }
};

const disconnectDB = async () => {
  try {
    await mongoose.connection.close();
    console.log('📴 Database connection closed');
  } catch (error) {
    console.error('Error disconnecting from database:', error);
  }
};

module.exports = { connectDB, disconnectDB };
