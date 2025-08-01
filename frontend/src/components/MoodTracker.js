import React, { useState, useEffect } from 'react';
import { showToast } from '../utils/toast';

const MoodTracker = () => {
  const [moodEntries, setMoodEntries] = useState([]);
  const [currentMood, setCurrentMood] = useState(null);
  const [note, setNote] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const moodOptions = [
    { value: 1, emoji: '😢', label: 'Very Sad', color: 'bg-red-500' },
    { value: 2, emoji: '😐', label: 'Neutral', color: 'bg-gray-500' },
    { value: 3, emoji: '😊', label: 'Good', color: 'bg-yellow-500' },
    { value: 4, emoji: '😄', label: 'Happy', color: 'bg-green-500' },
    { value: 5, emoji: '🤩', label: 'Excellent', color: 'bg-blue-500' }
  ];

  useEffect(() => {
    const savedMoods = localStorage.getItem('moodEntries');
    if (savedMoods) {
      setMoodEntries(JSON.parse(savedMoods));
    }
  }, []);

  const handleSaveMood = () => {
    if (!currentMood) {
      showToast.validation('Please select a mood');
      return;
    }

    const entry = {
      id: Date.now(),
      mood: currentMood,
      note: note.trim(),
      date: selectedDate,
      timestamp: new Date().toISOString()
    };

    const updatedEntries = [entry, ...moodEntries.filter(e => e.date !== selectedDate)];
    setMoodEntries(updatedEntries);
    localStorage.setItem('moodEntries', JSON.stringify(updatedEntries));

    setCurrentMood(null);
    setNote('');
    showToast.saved('Mood entry');
  };

  const getAverageMood = () => {
    if (moodEntries.length === 0) return 0;
    const sum = moodEntries.reduce((acc, entry) => acc + entry.mood, 0);
    return (sum / moodEntries.length).toFixed(1);
  };

  const getMoodForDate = (date) => {
    return moodEntries.find(entry => entry.date === date);
  };

  const getRecentDays = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-primary">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="card mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">😊 Mood Tracker</h1>
          <p className="text-gray-600">
            Track your daily mood and identify patterns to improve your mental wellness.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card text-center">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="text-lg font-semibold text-gray-900">Average Mood</h3>
            <p className="text-2xl font-bold text-blue-600">{getAverageMood()}/5</p>
          </div>

          <div className="card text-center">
            <div className="text-3xl mb-2">📅</div>
            <h3 className="text-lg font-semibold text-gray-900">Days Tracked</h3>
            <p className="text-2xl font-bold text-green-600">{moodEntries.length}</p>
          </div>

          <div className="card text-center">
            <div className="text-3xl mb-2">🔥</div>
            <h3 className="text-lg font-semibold text-gray-900">Current Streak</h3>
            <p className="text-2xl font-bold text-orange-600">7 days</p>
          </div>
        </div>

        {/* Weekly Overview */}
        <div className="card mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">This Week</h2>
          <div className="grid grid-cols-7 gap-2">
            {getRecentDays().map((date) => {
              const moodEntry = getMoodForDate(date);
              const mood = moodEntry ? moodOptions.find(m => m.value === moodEntry.mood) : null;

              return (
                <div key={date} className="text-center p-3 border rounded-lg">
                  <div className="text-xs text-gray-600 mb-2">{formatDate(date)}</div>
                  <div className="text-2xl">
                    {mood ? mood.emoji : '⚪'}
                  </div>
                  <div className="text-xs mt-1">
                    {mood ? mood.label : 'No data'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Log Today's Mood */}
        <div className="card mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Log Your Mood</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                How are you feeling?
              </label>
              <div className="grid grid-cols-5 gap-4">
                {moodOptions.map((mood) => (
                  <button
                    key={mood.value}
                    onClick={() => setCurrentMood(mood.value)}
                    className={`p-4 rounded-lg border-2 transition-all text-center ${
                      currentMood === mood.value
                        ? 'border-blue-500 bg-blue-50 scale-105'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">{mood.emoji}</div>
                    <div className="text-sm font-medium">{mood.label}</div>
                    <div className="text-xs text-gray-500">{mood.value}/5</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes (optional)
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="What influenced your mood today? Any thoughts or observations..."
              />
            </div>

            <button
              onClick={handleSaveMood}
              className="btn btn-primary w-full"
            >
              Save Mood Entry
            </button>
          </div>
        </div>

        {/* Recent Entries */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Entries</h2>

          {moodEntries.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">😊</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No mood entries yet</h3>
              <p className="text-gray-600">Start tracking your mood to see patterns and insights.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {moodEntries.slice(0, 10).map((entry) => {
                const mood = moodOptions.find(m => m.value === entry.mood);
                return (
                  <div key={entry.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="text-3xl">{mood.emoji}</div>
                      <div>
                        <div className="font-medium">{mood.label}</div>
                        <div className="text-sm text-gray-600">
                          {new Date(entry.date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </div>
                        {entry.note && (
                          <div className="text-sm text-gray-700 mt-1">{entry.note}</div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold">{entry.mood}/5</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;
