# MindSpace - Mental Health Support Platform

A comprehensive full-stack web application designed to provide mental health support for students in academic environments. Built with React.js, Node.js, Express.js, and MongoDB.

## 🌟 Features

### Core Modules
1. **User Authentication** - Secure signup/login for Students, Counselors & Admins
2. **Resource Hub** - Curated mental health articles, videos, and self-help guides
3. **Anonymous Journaling** - Safe space for students to express feelings anonymously
4. **Peer Support Forum** - Community discussions with moderation features
5. **Counselor Chat** - Private, confidential chat with verified counselors
6. **Mood Tracker** - Daily mood logging with visual trend analysis
7. **Admin Dashboard** - Comprehensive management and analytics panel

### Enhanced Features
- Emergency Helpline Integration
- AI-Powered Emotion Detection
- Mindfulness & Meditation Toolkit
- Customizable Self-Care Planner
- Gamification for Positivity
- Mood-Based UI Themes
- Event Calendar
- Anonymous Buddy Matching

## 🛠️ Tech Stack

- **Frontend**: React.js, React Router, Axios, Chart.js, Socket.io-client
- **Backend**: Node.js, Express.js, Socket.io, JWT Authentication
- **Database**: MongoDB with Mongoose ODM
- **Styling**: Custom CSS with existing MindSpace design system
- **Deployment**: Render (Backend), Netlify/Vercel (Frontend)

## 📋 Prerequisites

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd mindspace
```

### 2. Automated Setup
```bash
node setup.js
```

### 3. Manual Setup (if automated setup fails)
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

### 4. Environment Configuration
Create a `.env` file in the `backend` directory:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/mindspace
JWT_SECRET=your_super_secure_jwt_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000

# Email Configuration (optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Admin Configuration
ADMIN_EMAIL=admin@mindspace.com
ADMIN_PASSWORD=admin123
```

### 5. Start the Application
```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run server  # Backend only
npm run client  # Frontend only
```

## 🌐 Application URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## 👥 Default User Accounts

### Admin Account
- **Email**: admin@mindspace.com
- **Password**: admin123
- **Role**: Administrator

### Test Student Account
- **Email**: student@university.edu
- **Password**: student123
- **Role**: Student

### Test Counselor Account
- **Email**: counselor@mindspace.com
- **Password**: counselor123
- **Role**: Counselor

## 📁 Project Structure

```
mindspace/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── controllers/     # Business logic
│   ├── middleware/      # Authentication and other middlewares
│   ├── utils/           # Utility functions
│   ├── config/          # Configuration files
│   ├── .env             # Environment variables
│   └── server.js        # Main server file
├── frontend/
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # React pages
│   │   ├── utils/       # Utility functions
│   │   ├── App.js       # Main application component
│   │   └── index.js     # Entry point
│   ├── package.json     # Frontend dependencies and scripts
│   └── tailwind.config.js # Tailwind CSS configuration
├── setup.js             # Automated setup script
├── .gitignore           # Git ignore rules
├── README.md            # Project documentation
└── package.json         # Root project dependencies and scripts
```

## 🎨 Styling

This project uses Tailwind CSS for styling. Custom utility classes include:


## 🧩 Customization

To customize the Tailwind configuration, edit the `tailwind.config.js` file:


## 📦 Build for Production

Build the CSS for production:

```bash
npm run build:css
# or
yarn build:css
```

## 📱 Responsive Design

The app is built with responsive design using Tailwind CSS breakpoints:

- `sm`: 640px and up
- `md`: 768px and up
- `lg`: 1024px and up
- `xl`: 1280px and up
- `2xl`: 1536px and up

## 🙏 Acknowledgments

- Built with [Rocket.new](https://rocket.new)
- Powered by HTML and Tailwind CSS

Built with ❤️ on Rocket.new

