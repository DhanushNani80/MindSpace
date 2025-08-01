import React, { useState, useEffect, useRef } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { showToast } from '../utils/toast';

const Layout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef(null);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navigationItems = [
    { path: '/dashboard', name: 'Dashboard', icon: '📊' },
    { path: '/journal', name: 'Journal', icon: '📝' },
    { path: '/mood-tracker', name: 'Mood Tracker', icon: '😊' },
    { path: '/resources', name: 'Resources', icon: '📚' },
    { path: '/forum', name: 'Forum', icon: '💬' },
    { path: '/chat', name: 'Chat', icon: '💭' },
    { path: '/mindfulness', name: 'Mindfulness', icon: '🧘‍♀️' },
    { path: '/self-care', name: 'Self-Care', icon: '🌟' },
    { path: '/events', name: 'Events', icon: '📅' },
    { path: '/emergency', name: 'Emergency Help', icon: '🆘' }
  ];

  const handleLogout = () => {
    const confirmLogout = window.confirm('Are you sure you want to logout?');
    if (confirmLogout) {
      logout();
      showToast.success('Successfully logged out. Take care! 👋');
      navigate('/');
    }
  };

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-primary">
        <Outlet />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-primary">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white shadow-md p-4 flex items-center justify-between">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-md hover:bg-gray-100 transition-colors"
        >
          <span className="text-xl">☰</span>
        </button>
        <h1 className="text-xl font-bold text-gradient">MindSpace</h1>
        <button
          onClick={handleLogout}
          className="p-2 rounded-md hover:bg-red-50 text-red-600 transition-colors"
          title="Logout"
        >
          <span className="text-lg">🚪</span>
        </button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:inset-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gradient">MindSpace</h2>
                <p className="text-xs text-gray-500">Mental Health Platform</p>
              </div>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-1 rounded-md hover:bg-gray-100 transition-colors"
            >
              <span className="text-lg">✕</span>
            </button>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-lg">
                  {user.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-semibold text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-600 capitalize">{user.role}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`nav-link ${isActivePath(item.path) ? 'active' : ''}`}
              >
                <span className="icon">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-gray-200 space-y-2">
            <Link
              to="/profile"
              onClick={() => setIsSidebarOpen(false)}
              className="nav-link"
            >
              <span className="icon">👤</span>
              Profile
            </Link>
            <Link
              to="/settings"
              onClick={() => setIsSidebarOpen(false)}
              className="nav-link"
            >
              <span className="icon">⚙️</span>
              Settings
            </Link>
            <button
              onClick={handleLogout}
              className="nav-link w-full text-left text-red-600 hover:bg-red-50"
            >
              <span className="icon">🚪</span>
              Logout
            </button>
          </div>
        </div>

        {/* Overlay for mobile */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1 lg:ml-0 flex flex-col min-h-screen">
          {/* Top Bar for Desktop */}
          <div className="hidden lg:block bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <h1 className="text-2xl font-bold text-gradient">
                    {navigationItems.find(item => item.path === location.pathname)?.name || 'MindSpace'}
                  </h1>
                  <div className="hidden md:flex items-center space-x-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {navigationItems.find(item => item.path === location.pathname)?.icon}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
                    <span>Welcome back,</span>
                    <span className="font-semibold text-gray-900">{user.name}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button className="p-2 rounded-full hover:bg-gray-100 relative transition-colors">
                      <span className="text-xl">🔔</span>
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
                    </button>

                    <div className="relative" ref={userMenuRef}>
                      <button
                        onClick={() => setShowUserMenu(!showUserMenu)}
                        className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {user.name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-gray-700 hidden md:block">
                          {user.name}
                        </span>
                        <span className="text-gray-400 hidden md:block">
                          {showUserMenu ? '▲' : '▼'}
                        </span>
                      </button>

                      {/* User Dropdown Menu */}
                      {showUserMenu && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                          <div className="px-4 py-2 border-b border-gray-200">
                            <p className="text-sm font-medium text-gray-900">{user.name}</p>
                            <p className="text-xs text-gray-600">{user.email}</p>
                          </div>

                          <Link
                            to="/profile"
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          >
                            <span className="mr-3">👤</span>
                            Profile Settings
                          </Link>

                          <Link
                            to="/settings"
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          >
                            <span className="mr-3">⚙️</span>
                            App Settings
                          </Link>

                          <div className="border-t border-gray-200 mt-2 pt-2">
                            <button
                              onClick={() => {
                                setShowUserMenu(false);
                                handleLogout();
                              }}
                              className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <span className="mr-3">🚪</span>
                              Logout
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Page Content */}
          <main className="flex-1">
            <Outlet />
          </main>

          {/* Footer */}
          <footer className="bg-white border-t border-gray-200 mt-auto">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="flex items-center space-x-2 mb-2 md:mb-0">
                  <span className="text-sm text-gray-600">© 2024 MindSpace</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-600">Mental Health Platform</span>
                </div>

                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
                  <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
                  <a href="#" className="hover:text-blue-600 transition-colors">Support</a>
                  <Link to="/emergency" className="text-red-600 hover:text-red-700 font-medium transition-colors">
                    🆘 Emergency Help
                  </Link>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Layout;
