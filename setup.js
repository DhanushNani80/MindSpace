const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up MindSpace - Mental Health Support Platform');
console.log('================================================');

// Create necessary directories
const directories = [
  'backend/models',
  'backend/routes',
  'backend/middleware',
  'backend/controllers',
  'backend/utils',
  'backend/uploads',
  'frontend/src/components',
  'frontend/src/components/auth',
  'frontend/src/components/admin',
  'frontend/src/context',
  'frontend/src/hooks',
  'frontend/src/utils',
  'frontend/src/services',
  'frontend/public'
];

directories.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

// Create .gitignore if it doesn't exist
const gitignoreContent = `
# Dependencies
node_modules/
*/node_modules/

# Production builds
build/
dist/

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
lerna-debug.log*

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Coverage directory used by tools like istanbul
coverage/
*.lcov

# nyc test coverage
.nyc_output

# Dependency directories
jspm_packages/

# Optional npm cache directory
.npm

# Optional eslint cache
.eslintcache

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# dotenv environment variables file
.env
.env.test

# parcel-bundler cache (https://parceljs.org/)
.cache
.parcel-cache

# next.js build output
.next

# nuxt.js build output
.nuxt

# vuepress build output
.vuepress/dist

# Serverless directories
.serverless/

# FuseBox cache
.fusebox/

# DynamoDB Local files
.dynamodb/

# TernJS port file
.tern-port

# Stores VSCode versions used for testing VSCode extensions
.vscode-test

# Uploads
uploads/
*.log

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db
`;

if (!fs.existsSync('.gitignore')) {
  fs.writeFileSync('.gitignore', gitignoreContent.trim());
  console.log('✅ Created .gitignore file');
}

console.log('\n📦 Installing dependencies...');
console.log('This may take a few minutes...\n');

try {
  // Install root dependencies
  console.log('Installing root dependencies...');
  execSync('npm install', { stdio: 'inherit' });

  // Install backend dependencies
  console.log('\nInstalling backend dependencies...');
  execSync('npm run install-server', { stdio: 'inherit' });

  // Install frontend dependencies
  console.log('\nInstalling frontend dependencies...');
  execSync('npm run install-client', { stdio: 'inherit' });

  console.log('\n🎉 Setup completed successfully!');
  console.log('\n📋 Next steps:');
  console.log('1. Make sure MongoDB is running on your system');
  console.log('2. Update the .env file in the backend directory with your MongoDB URI');
  console.log('3. Run "npm run dev" to start both frontend and backend servers');
  console.log('\n🌐 The application will be available at:');
  console.log('   Frontend: http://localhost:3000');
  console.log('   Backend:  http://localhost:5000');
  console.log('\n💡 Default admin credentials will be created automatically');
  console.log('   Email: admin@mindspace.com');
  console.log('   Password: admin123');

} catch (error) {
  console.error('\n❌ Setup failed:', error.message);
  console.log('\n🔧 Manual setup required:');
  console.log('1. cd backend && npm install');
  console.log('2. cd ../frontend && npm install');
  console.log('3. cd .. && npm run dev');
}
