import React, { useState, useEffect } from 'react';
import { showToast } from '../utils/toast';

const Journal = () => {
  const [entries, setEntries] = useState([]);
  const [newEntry, setNewEntry] = useState({
    title: '',
    content: '',
    mood: 3,
    tags: []
  });
  const [isWriting, setIsWriting] = useState(false);

  const moodOptions = [
    { value: 1, emoji: '😢', label: 'Very Sad' },
    { value: 2, emoji: '😐', label: 'Neutral' },
    { value: 3, emoji: '😊', label: 'Good' },
    { value: 4, emoji: '😄', label: 'Happy' },
    { value: 5, emoji: '🤩', label: 'Excellent' }
  ];

  const tagOptions = ['gratitude', 'anxiety', 'work', 'relationships', 'goals', 'reflection', 'therapy', 'progress'];

  useEffect(() => {
    // Load existing entries from localStorage
    const savedEntries = localStorage.getItem('journalEntries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
  }, []);

  const handleSaveEntry = () => {
    if (!newEntry.title.trim() || !newEntry.content.trim()) {
      showToast.validation('Please fill in both title and content');
      return;
    }

    const entry = {
      id: Date.now(),
      ...newEntry,
      date: new Date().toISOString(),
      wordCount: newEntry.content.trim().split(/\s+/).length
    };

    const updatedEntries = [entry, ...entries];
    setEntries(updatedEntries);
    localStorage.setItem('journalEntries', JSON.stringify(updatedEntries));

    setNewEntry({ title: '', content: '', mood: 3, tags: [] });
    setIsWriting(false);
    showToast.saved('Journal entry');
  };

  const handleTagToggle = (tag) => {
    setNewEntry(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-primary">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="card mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">📝 Journal</h1>
              <p className="text-gray-600">
                Express your thoughts and feelings in a safe, private space.
              </p>
            </div>
            <button
              onClick={() => setIsWriting(!isWriting)}
              className="btn btn-primary"
            >
              {isWriting ? 'Cancel' : 'New Entry'}
            </button>
          </div>
        </div>

        {/* Write New Entry */}
        {isWriting && (
          <div className="card mb-8 fade-in">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Write New Entry</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={newEntry.title}
                  onChange={(e) => setNewEntry(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="How are you feeling today?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your thoughts
                </label>
                <textarea
                  value={newEntry.content}
                  onChange={(e) => setNewEntry(prev => ({ ...prev, content: e.target.value }))}
                  rows={8}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Write about your day, feelings, or anything on your mind..."
                />
                <p className="text-sm text-gray-500 mt-1">
                  Words: {newEntry.content.trim() ? newEntry.content.trim().split(/\s+/).length : 0}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  How are you feeling?
                </label>
                <div className="flex space-x-3">
                  {moodOptions.map((mood) => (
                    <button
                      key={mood.value}
                      onClick={() => setNewEntry(prev => ({ ...prev, mood: mood.value }))}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        newEntry.mood === mood.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      title={mood.label}
                    >
                      <div className="text-2xl">{mood.emoji}</div>
                      <div className="text-xs mt-1">{mood.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags (optional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {tagOptions.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleTagToggle(tag)}
                      className={`px-3 py-1 rounded-full text-sm transition-colors ${
                        newEntry.tags.includes(tag)
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setIsWriting(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEntry}
                  className="btn btn-primary"
                >
                  Save Entry
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Recent Entries */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Entries</h2>

          {entries.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No journal entries yet</h3>
              <p className="text-gray-600 mb-4">Start writing to see your entries here.</p>
              <button
                onClick={() => setIsWriting(true)}
                className="btn btn-primary"
              >
                Write Your First Entry
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {entries.map((entry) => (
                <div key={entry.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{entry.title}</h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">
                        {moodOptions.find(m => m.value === entry.mood)?.emoji}
                      </span>
                      <span className="text-sm text-gray-500">{formatDate(entry.date)}</span>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{entry.content}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {entry.tags.map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{entry.wordCount} words</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Journal;
