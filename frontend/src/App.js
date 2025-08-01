import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Auth Components
import Login from './components/auth/Login';
import Register from './components/auth/Register';

// Main Components
import Dashboard from './components/Dashboard';
import ResourceHub from './components/ResourceHub';
import Journal from './components/Journal';
import Forum from './components/Forum';
import Chat from './components/Chat';
import MoodTracker from './components/MoodTracker';
import AdminDashboard from './components/admin/AdminDashboard';

// Enhanced Features
import EmergencyHelp from './components/EmergencyHelp';
import MindfulnessToolkit from './components/MindfulnessToolkit';
import SelfCareToolkit from './components/SelfCareToolkit';
import EventCalendar from './components/EventCalendar';
import Profile from './components/Profile';
import Settings from './components/Settings';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/emergency" element={<EmergencyHelp />} />
            
            {/* Protected Routes */}
            <Route path="/" element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="resources" element={<ResourceHub />} />
              <Route path="journal" element={<Journal />} />
              <Route path="forum" element={<Forum />} />
              <Route path="chat" element={<Chat />} />
              <Route path="mood-tracker" element={<MoodTracker />} />
              <Route path="mindfulness" element={<MindfulnessToolkit />} />
              <Route path="self-care" element={<SelfCareToolkit />} />
              <Route path="events" element={<EventCalendar />} />
              <Route path="profile" element={<Profile />} />
              <Route path="settings" element={<Settings />} />

              {/* Admin Routes */}
              <Route path="admin/*" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } />
            </Route>
            
            {/* 404 Route */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
          
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={true}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss={false}
            draggable={false}
            pauseOnHover={true}
            theme="light"
            limit={3}
            toastClassName="toast-compact"
            bodyClassName="toast-body-compact"
            progressClassName="toast-progress-compact"
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

