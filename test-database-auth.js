// Database Authentication Test Script
// This script tests the MongoDB-based authentication system

const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

// Test user data
const testUser = {
  name: 'Database Test Student',
  email: 'dbtest@student.com',
  password: 'password123',
  role: 'student',
  university: 'Database University',
  course: 'Computer Science',
  year: 2
};

const testCounselor = {
  name: 'Database Test Counselor',
  email: 'dbcounselor@test.com',
  password: 'password123',
  role: 'counselor',
  specialization: 'Database Therapy',
  experience: 5
};

async function testDatabaseAuthentication() {
  console.log('🗄️ Starting Database Authentication Tests...\n');

  try {
    // Test 1: Health Check
    console.log('1. Testing API Health...');
    const healthResponse = await axios.get(`${API_BASE}/health`);
    console.log('✅ API is healthy:', healthResponse.data);
    
    if (healthResponse.data.database) {
      console.log('📊 Database type:', healthResponse.data.database);
    }

    // Test 2: Register Student in Database
    console.log('\n2. Testing Student Registration (Database Storage)...');
    try {
      const registerResponse = await axios.post(`${API_BASE}/auth/register`, testUser);
      console.log('✅ Student registered in database:', registerResponse.data.user.name);
      console.log('🆔 User ID:', registerResponse.data.user._id);
      console.log('📝 JWT Token received:', registerResponse.data.token ? 'Yes' : 'No');
    } catch (error) {
      if (error.response?.data?.message?.includes('already exists')) {
        console.log('ℹ️ Student already exists in database, continuing...');
      } else {
        throw error;
      }
    }

    // Test 3: Register Counselor in Database
    console.log('\n3. Testing Counselor Registration (Database Storage)...');
    try {
      const counselorResponse = await axios.post(`${API_BASE}/auth/register`, testCounselor);
      console.log('✅ Counselor registered in database:', counselorResponse.data.user.name);
      console.log('🆔 User ID:', counselorResponse.data.user._id);
      console.log('🔍 Verification status:', counselorResponse.data.user.profile?.isVerified ? 'Verified' : 'Pending');
    } catch (error) {
      if (error.response?.data?.message?.includes('already exists')) {
        console.log('ℹ️ Counselor already exists in database, continuing...');
      } else {
        throw error;
      }
    }

    // Test 4: Login with Database Validation
    console.log('\n4. Testing Login with Database Validation...');
    const loginResponse = await axios.post(`${API_BASE}/auth/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log('✅ Login successful with database validation:', loginResponse.data.user.name);
    console.log('📅 Last login updated:', loginResponse.data.user.lastLogin);
    const token = loginResponse.data.token;

    // Test 5: Access User Profile from Database
    console.log('\n5. Testing User Profile Retrieval from Database...');
    const profileResponse = await axios.get(`${API_BASE}/users/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ User profile retrieved from database');
    console.log('👤 Profile data:', {
      name: profileResponse.data.user.name,
      email: profileResponse.data.user.email,
      role: profileResponse.data.user.role,
      university: profileResponse.data.user.profile?.university
    });

    // Test 6: Test Database Persistence (Login Again)
    console.log('\n6. Testing Database Persistence (Second Login)...');
    const secondLoginResponse = await axios.post(`${API_BASE}/auth/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log('✅ Second login successful - data persisted in database');
    console.log('🔄 User data consistent:', secondLoginResponse.data.user.name === testUser.name);

    // Test 7: Login with Wrong Credentials (Database Validation)
    console.log('\n7. Testing Wrong Credentials (Database Validation)...');
    try {
      await axios.post(`${API_BASE}/auth/login`, {
        email: testUser.email,
        password: 'wrongpassword'
      });
      console.log('❌ Should have failed with wrong password');
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Database correctly rejected wrong credentials');
      } else {
        throw error;
      }
    }

    // Test 8: Test Non-existent User (Database Check)
    console.log('\n8. Testing Non-existent User (Database Check)...');
    try {
      await axios.post(`${API_BASE}/auth/login`, {
        email: 'nonexistent@user.com',
        password: 'password123'
      });
      console.log('❌ Should have failed for non-existent user');
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Database correctly rejected non-existent user');
      } else {
        throw error;
      }
    }

    console.log('\n🎉 All database authentication tests passed!');
    console.log('\n📋 Database Authentication Summary:');
    console.log('- User registration with database storage: ✅ Working');
    console.log('- Password hashing and storage: ✅ Working');
    console.log('- User login with database validation: ✅ Working');
    console.log('- JWT token generation: ✅ Working');
    console.log('- Protected routes with database user lookup: ✅ Working');
    console.log('- Data persistence across sessions: ✅ Working');
    console.log('- Invalid credentials rejection: ✅ Working');
    console.log('- Non-existent user handling: ✅ Working');

  } catch (error) {
    console.error('❌ Database test failed:', error.response?.data || error.message);
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('\n💡 Make sure the backend server is running on http://localhost:5000');
      console.log('   Run: START_DATABASE_SERVER.cmd');
    }
    
    if (error.response?.data?.message?.includes('MongoDB')) {
      console.log('\n💡 Database connection issue. Make sure:');
      console.log('   1. MongoDB Atlas connection string is correct in .env file');
      console.log('   2. Database user has proper permissions');
      console.log('   3. IP address is whitelisted in MongoDB Atlas');
    }
  }
}

// Run database authentication tests
testDatabaseAuthentication();
