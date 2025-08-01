import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuth();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: '🏠' },
    { name: 'Resources', href: '/resources', icon: '📚' },
    { name: 'Journal', href: '/journal', icon: '📝' },
    { name: 'Forum', href: '/forum', icon: '💬' },
    { name: 'Chat', href: '/chat', icon: '💭' },
    { name: 'Mood Tracker', href: '/mood-tracker', icon: '😊' },
    { name: 'Mindfulness', href: '/mindfulness', icon: '🧘' },
    { name: 'Self Care', href: '/self-care', icon: '💆' },
    { name: 'Events', href: '/events', icon: '📅' },
  ];

  if (user?.role === 'admin') {
    navigation.push({ name: 'Admin', href: '/admin', icon: '⚙️' });
  }

  return (
    <div className="w-64 bg-white shadow-sm h-screen">
      <nav className="mt-5 px-2">
        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`${
                  isActive
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                } group flex items-center px-2 py-2 text-sm font-medium rounded-md`}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
