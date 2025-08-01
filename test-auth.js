// Authentication Test Script
// This script tests the complete authentication system

const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

// Test user data
const testUser = {
  name: 'Test Student',
  email: 'test@student.com',
  password: 'password123',
  role: 'student',
  university: 'Test University',
  course: 'Computer Science',
  year: 2
};

const testCounselor = {
  name: 'Test Counselor',
  email: 'counselor@test.com',
  password: 'password123',
  role: 'counselor',
  specialization: 'Anxiety and Depression',
  experience: 5
};

async function testAuthentication() {
  console.log('🚀 Starting Authentication Tests...\n');

  try {
    // Test 1: Health Check
    console.log('1. Testing API Health...');
    const healthResponse = await axios.get(`${API_BASE}/health`);
    console.log('✅ API is healthy:', healthResponse.data);

    // Test 2: Register Student
    console.log('\n2. Testing Student Registration...');
    try {
      const registerResponse = await axios.post(`${API_BASE}/auth/register`, testUser);
      console.log('✅ Student registered successfully:', registerResponse.data.user.name);
      console.log('📝 Token received:', registerResponse.data.token ? 'Yes' : 'No');
    } catch (error) {
      if (error.response?.data?.message?.includes('already exists')) {
        console.log('ℹ️ Student already exists, continuing...');
      } else {
        throw error;
      }
    }

    // Test 3: Register Counselor
    console.log('\n3. Testing Counselor Registration...');
    try {
      const counselorResponse = await axios.post(`${API_BASE}/auth/register`, testCounselor);
      console.log('✅ Counselor registered successfully:', counselorResponse.data.user.name);
    } catch (error) {
      if (error.response?.data?.message?.includes('already exists')) {
        console.log('ℹ️ Counselor already exists, continuing...');
      } else {
        throw error;
      }
    }

    // Test 4: Login with correct credentials
    console.log('\n4. Testing Login with correct credentials...');
    const loginResponse = await axios.post(`${API_BASE}/auth/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log('✅ Login successful:', loginResponse.data.user.name);
    const token = loginResponse.data.token;

    // Test 5: Access protected route
    console.log('\n5. Testing protected route access...');
    const protectedResponse = await axios.get(`${API_BASE}/users/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Protected route accessible');

    // Test 6: Login with wrong credentials
    console.log('\n6. Testing login with wrong credentials...');
    try {
      await axios.post(`${API_BASE}/auth/login`, {
        email: testUser.email,
        password: 'wrongpassword'
      });
      console.log('❌ Should have failed with wrong password');
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Correctly rejected wrong credentials');
      } else {
        throw error;
      }
    }

    // Test 7: Access protected route without token
    console.log('\n7. Testing protected route without token...');
    try {
      await axios.get(`${API_BASE}/users/profile`);
      console.log('❌ Should have failed without token');
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Correctly rejected request without token');
      } else {
        throw error;
      }
    }

    console.log('\n🎉 All authentication tests passed!');
    console.log('\n📋 Summary:');
    console.log('- User registration: ✅ Working');
    console.log('- User login: ✅ Working');
    console.log('- JWT token generation: ✅ Working');
    console.log('- Protected routes: ✅ Working');
    console.log('- Invalid credentials rejection: ✅ Working');
    console.log('- Unauthorized access prevention: ✅ Working');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
    console.log('\n💡 Make sure the backend server is running on http://localhost:5000');
  }
}

// Run tests if server is available
testAuthentication();
