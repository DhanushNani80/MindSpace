import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const [currentMood, setCurrentMood] = useState(null);
  const [stats, setStats] = useState({
    journalEntries: 12,
    moodScore: 8.2,
    sessions: 5,
    streak: 7
  });

  const moodEmojis = [
    { emoji: '😢', label: 'Very Sad', value: 1 },
    { emoji: '😐', label: 'Neutral', value: 2 },
    { emoji: '😊', label: 'Good', value: 3 },
    { emoji: '😄', label: 'Happy', value: 4 },
    { emoji: '🤩', label: 'Excellent', value: 5 }
  ];

  const handleMoodSelect = (mood) => {
    setCurrentMood(mood);
    console.log('Mood selected:', mood);
  };

  const quickActions = [
    { title: 'Write Journal', icon: '📝', link: '/journal', color: 'bg-blue-500' },
    { title: 'Track Mood', icon: '😊', link: '/mood-tracker', color: 'bg-green-500' },
    { title: 'Mindfulness', icon: '🧘', link: '/mindfulness', color: 'bg-purple-600' },
    { title: 'Chat Support', icon: '💬', link: '/chat', color: 'bg-red-500' },
    { title: 'Resources', icon: '📚', link: '/resources', color: 'bg-blue-600' },
    { title: 'Forum', icon: '👥', link: '/forum', color: 'bg-green-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-primary">
      <div className="max-w-6xl mx-auto p-6">
        {/* Welcome Section */}
        <div className="card mb-8 fade-in">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="text-gray-600 mb-6">
            How are you feeling today? Let's take care of your mental wellness together.
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-blue-500 rounded-lg p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100">Journal Entries</p>
                  <p className="text-2xl font-bold">{stats.journalEntries}</p>
                </div>
                <div className="text-3xl">📝</div>
              </div>
            </div>

            <div className="bg-green-500 rounded-lg p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">Mood Score</p>
                  <p className="text-2xl font-bold">{stats.moodScore}</p>
                </div>
                <div className="text-3xl">😊</div>
              </div>
            </div>

            <div className="bg-purple-600 rounded-lg p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100">Sessions</p>
                  <p className="text-2xl font-bold">{stats.sessions}</p>
                </div>
                <div className="text-3xl">🧘</div>
              </div>
            </div>

            <div className="bg-red-500 rounded-lg p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100">Streak</p>
                  <p className="text-2xl font-bold">{stats.streak} days</p>
                </div>
                <div className="text-3xl">🔥</div>
              </div>
            </div>
          </div>

          {/* Quick Mood Check-in */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Quick Mood Check-in</h3>
            <p className="text-gray-600 mb-4">How are you feeling right now?</p>
            <div className="flex space-x-4">
              {moodEmojis.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => handleMoodSelect(mood)}
                  className={`text-3xl p-2 rounded-lg transition-all hover:scale-110 ${
                    currentMood?.value === mood.value ? 'bg-blue-100 scale-110' : 'hover:bg-gray-100'
                  }`}
                  title={mood.label}
                >
                  {mood.emoji}
                </button>
              ))}
            </div>
            {currentMood && (
              <p className="mt-3 text-green-600 font-medium">
                Thanks for sharing! You're feeling {currentMood.label.toLowerCase()} today.
              </p>
            )}
          </div>

          {/* Quick Actions */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {quickActions.map((action, index) => (
                <Link
                  key={index}
                  to={action.link}
                  className={`${action.color} text-white p-4 rounded-lg text-center hover:opacity-90 transition-opacity`}
                >
                  <div className="text-2xl mb-2">{action.icon}</div>
                  <div className="text-sm font-medium">{action.title}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Today's Goals & Upcoming Events */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Today's Goal</h3>
            <p className="text-gray-600 mb-4">Practice mindfulness for 10 minutes</p>
            <button className="btn btn-primary">
              Start Now
            </button>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Upcoming Events</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Counseling Session</p>
                  <p className="text-sm text-gray-600">Today at 3:00 PM</p>
                </div>
                <button className="btn btn-secondary text-sm">View</button>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Group Therapy</p>
                  <p className="text-sm text-gray-600">Tomorrow at 10:00 AM</p>
                </div>
                <button className="btn btn-secondary text-sm">View</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
