// Minimal Authentication Server - No external dependencies required
const http = require('http');
const url = require('url');
const querystring = require('querystring');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// Simple in-memory user storage (for demo purposes)
let users = [];
let tokens = new Map();

// Helper functions
function hashPassword(password) {
  return crypto.createHash('sha256').update(password + 'salt').digest('hex');
}

function generateToken() {
  return crypto.randomBytes(32).toString('hex');
}

function corsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

function sendJSON(res, statusCode, data) {
  corsHeaders(res);
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

function parseBody(req, callback) {
  let body = '';
  req.on('data', chunk => body += chunk.toString());
  req.on('end', () => {
    try {
      callback(null, JSON.parse(body));
    } catch (error) {
      callback(error, null);
    }
  });
}

// Create HTTP server
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method;

  // Handle CORS preflight
  if (method === 'OPTIONS') {
    corsHeaders(res);
    res.writeHead(200);
    res.end();
    return;
  }

  // Health check
  if (path === '/api/health' && method === 'GET') {
    sendJSON(res, 200, {
      status: 'OK',
      message: 'MindSpace Authentication Server is running',
      timestamp: new Date().toISOString(),
      users: users.length,
      activeTokens: tokens.size
    });
    return;
  }

  // Register endpoint
  if (path === '/api/auth/register' && method === 'POST') {
    parseBody(req, (error, data) => {
      if (error) {
        sendJSON(res, 400, { success: false, message: 'Invalid JSON' });
        return;
      }

      const { name, email, password, role, university } = data;

      // Validation
      if (!name || !email || !password) {
        sendJSON(res, 400, { success: false, message: 'Name, email, and password are required' });
        return;
      }

      if (password.length < 6) {
        sendJSON(res, 400, { success: false, message: 'Password must be at least 6 characters' });
        return;
      }

      // Check if user exists
      if (users.find(u => u.email === email)) {
        sendJSON(res, 400, { success: false, message: 'User already exists with this email' });
        return;
      }

      // Create user
      const user = {
        id: Date.now().toString(),
        name,
        email,
        password: hashPassword(password),
        role: role || 'student',
        university: university || '',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString()
      };

      users.push(user);

      // Generate token
      const token = generateToken();
      tokens.set(token, user.id);

      // Return user without password
      const { password: _, ...userResponse } = user;

      sendJSON(res, 201, {
        success: true,
        message: 'User registered successfully',
        token,
        user: userResponse
      });
    });
    return;
  }

  // Login endpoint
  if (path === '/api/auth/login' && method === 'POST') {
    parseBody(req, (error, data) => {
      if (error) {
        sendJSON(res, 400, { success: false, message: 'Invalid JSON' });
        return;
      }

      const { email, password } = data;

      if (!email || !password) {
        sendJSON(res, 400, { success: false, message: 'Email and password are required' });
        return;
      }

      // Find user
      const user = users.find(u => u.email === email);
      if (!user) {
        sendJSON(res, 401, { success: false, message: 'Invalid credentials' });
        return;
      }

      // Check password
      if (user.password !== hashPassword(password)) {
        sendJSON(res, 401, { success: false, message: 'Invalid credentials' });
        return;
      }

      // Update last login
      user.lastLogin = new Date().toISOString();

      // Generate token
      const token = generateToken();
      tokens.set(token, user.id);

      // Return user without password
      const { password: _, ...userResponse } = user;

      sendJSON(res, 200, {
        success: true,
        message: 'Login successful',
        token,
        user: userResponse
      });
    });
    return;
  }

  // Get current user endpoint
  if (path === '/api/auth/me' && method === 'GET') {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      sendJSON(res, 401, { success: false, message: 'Access denied. No token provided.' });
      return;
    }

    const token = authHeader.substring(7);
    const userId = tokens.get(token);

    if (!userId) {
      sendJSON(res, 401, { success: false, message: 'Invalid token.' });
      return;
    }

    const user = users.find(u => u.id === userId);
    if (!user) {
      sendJSON(res, 401, { success: false, message: 'User not found.' });
      return;
    }

    const { password, ...userResponse } = user;
    sendJSON(res, 200, { success: true, user: userResponse });
    return;
  }

  // Test endpoint
  if (path === '/api/test' && method === 'GET') {
    sendJSON(res, 200, {
      success: true,
      message: 'API is working!',
      endpoints: [
        'POST /api/auth/register - Register a new user',
        'POST /api/auth/login - Login user',
        'GET /api/auth/me - Get current user (requires token)',
        'GET /api/health - Health check',
        'GET /api/test - This endpoint'
      ]
    });
    return;
  }

  // 404 handler
  sendJSON(res, 404, { success: false, message: 'Route not found' });
});

const PORT = 5000;

server.listen(PORT, () => {
  console.log('🚀 MindSpace Authentication Server Started!');
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`🔍 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📋 Test endpoint: http://localhost:${PORT}/api/test`);
  console.log('\n📝 Available authentication endpoints:');
  console.log(`   POST http://localhost:${PORT}/api/auth/register`);
  console.log(`   POST http://localhost:${PORT}/api/auth/login`);
  console.log(`   GET  http://localhost:${PORT}/api/auth/me`);
  console.log('\n🎯 Ready for authentication testing!');
  console.log('📄 Open auth-test.html in your browser to test the system');
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use. Please close other applications using this port.`);
  } else {
    console.error('❌ Server error:', error);
  }
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});
