// MongoDB Atlas Setup Script
// This script helps you set up MongoDB Atlas for your MindSpace project

const readline = require('readline');
const fs = require('fs');
const path = require('path');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🗄️ MindSpace MongoDB Setup');
console.log('==========================\n');

console.log('Choose your MongoDB setup option:');
console.log('1. Use demo MongoDB Atlas connection (quick start)');
console.log('2. Set up your own MongoDB Atlas account (recommended for production)');
console.log('3. Use local MongoDB installation');
console.log('');

rl.question('Enter your choice (1, 2, or 3): ', (choice) => {
  switch (choice) {
    case '1':
      setupDemoAtlas();
      break;
    case '2':
      setupOwnAtlas();
      break;
    case '3':
      setupLocal();
      break;
    default:
      console.log('Invalid choice. Please run the script again.');
      rl.close();
  }
});

function setupDemoAtlas() {
  console.log('\n🚀 Setting up demo MongoDB Atlas connection...');
  
  // For demo purposes, we'll use a placeholder connection
  // In reality, you'd need to create your own Atlas account
  const demoConnectionString = 'mongodb+srv://demo:demo123@cluster0.example.mongodb.net/mindspace?retryWrites=true&w=majority';
  
  updateEnvFile(demoConnectionString);
  
  console.log('⚠️  IMPORTANT: This is a demo connection string.');
  console.log('   For a working database, you need to:');
  console.log('   1. Create a free MongoDB Atlas account at https://www.mongodb.com/cloud/atlas');
  console.log('   2. Create a cluster and database user');
  console.log('   3. Replace the connection string in your .env file');
  console.log('\n✅ Demo setup complete! Check your .env file.');
  
  rl.close();
}

function setupOwnAtlas() {
  console.log('\n📋 Setting up your own MongoDB Atlas account:');
  console.log('');
  console.log('Step 1: Create MongoDB Atlas Account');
  console.log('   → Go to https://www.mongodb.com/cloud/atlas');
  console.log('   → Click "Try Free" and sign up');
  console.log('');
  console.log('Step 2: Create a Cluster');
  console.log('   → Choose "Build a database"');
  console.log('   → Select "FREE" tier (M0 Sandbox)');
  console.log('   → Click "Create Cluster"');
  console.log('');
  console.log('Step 3: Create Database User');
  console.log('   → Go to "Database Access"');
  console.log('   → Click "Add New Database User"');
  console.log('   → Username: mindspace');
  console.log('   → Password: (create a secure password)');
  console.log('   → Privileges: "Read and write to any database"');
  console.log('');
  console.log('Step 4: Configure Network Access');
  console.log('   → Go to "Network Access"');
  console.log('   → Click "Add IP Address"');
  console.log('   → Click "Allow Access from Anywhere" (for development)');
  console.log('');
  console.log('Step 5: Get Connection String');
  console.log('   → Go to "Database" → "Connect"');
  console.log('   → Choose "Connect your application"');
  console.log('   → Copy the connection string');
  console.log('   → Replace <password> with your password');
  console.log('');
  
  rl.question('Enter your MongoDB Atlas connection string: ', (connectionString) => {
    if (connectionString.includes('mongodb+srv://')) {
      updateEnvFile(connectionString);
      console.log('\n✅ MongoDB Atlas setup complete!');
      console.log('   Your connection string has been saved to .env file.');
    } else {
      console.log('\n❌ Invalid connection string. Please make sure it starts with "mongodb+srv://"');
    }
    rl.close();
  });
}

function setupLocal() {
  console.log('\n🏠 Setting up local MongoDB...');
  console.log('');
  console.log('Make sure you have MongoDB installed locally:');
  console.log('   → Download from https://www.mongodb.com/try/download/community');
  console.log('   → Install MongoDB Community Server');
  console.log('   → Start MongoDB service');
  console.log('');
  
  const localConnectionString = 'mongodb://localhost:27017/mindspace';
  updateEnvFile(localConnectionString);
  
  console.log('✅ Local MongoDB setup complete!');
  console.log('   Make sure MongoDB service is running on your machine.');
  
  rl.close();
}

function updateEnvFile(connectionString) {
  const envPath = path.join(__dirname, 'backend', '.env');
  
  try {
    let envContent = fs.readFileSync(envPath, 'utf8');
    
    // Update the MONGODB_URI line
    envContent = envContent.replace(
      /MONGODB_URI=.*/,
      `MONGODB_URI=${connectionString}`
    );
    
    fs.writeFileSync(envPath, envContent);
    console.log(`\n📝 Updated .env file with new connection string`);
    
  } catch (error) {
    console.error('❌ Error updating .env file:', error.message);
    console.log('\n💡 Please manually update your backend/.env file with:');
    console.log(`   MONGODB_URI=${connectionString}`);
  }
}
