import React, { useState, useEffect } from 'react';
import { showToast } from '../utils/toast';

const SelfCareToolkit = () => {
  const [completedActivities, setCompletedActivities] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [dailyGoal, setDailyGoal] = useState(3);
  const [todayCompleted, setTodayCompleted] = useState(0);

  const categories = [
    { id: 'all', name: 'All Activities', icon: '🌟' },
    { id: 'physical', name: 'Physical', icon: '💪' },
    { id: 'mental', name: 'Mental', icon: '🧠' },
    { id: 'emotional', name: 'Emotional', icon: '❤️' },
    { id: 'social', name: 'Social', icon: '👥' },
    { id: 'spiritual', name: 'Spiritual', icon: '🙏' },
    { id: 'creative', name: 'Creative', icon: '🎨' }
  ];

  const activities = [
    // Physical
    { id: 1, title: 'Take a 10-minute walk', category: 'physical', duration: '10 min', difficulty: 'Easy', icon: '🚶‍♀️' },
    { id: 2, title: 'Do 5 minutes of stretching', category: 'physical', duration: '5 min', difficulty: 'Easy', icon: '🤸‍♀️' },
    { id: 3, title: 'Drink a glass of water', category: 'physical', duration: '1 min', difficulty: 'Easy', icon: '💧' },
    { id: 4, title: 'Take a relaxing bath', category: 'physical', duration: '20 min', difficulty: 'Easy', icon: '🛁' },
    
    // Mental
    { id: 5, title: 'Practice deep breathing', category: 'mental', duration: '5 min', difficulty: 'Easy', icon: '🫁' },
    { id: 6, title: 'Read for 15 minutes', category: 'mental', duration: '15 min', difficulty: 'Easy', icon: '📚' },
    { id: 7, title: 'Do a puzzle or brain game', category: 'mental', duration: '10 min', difficulty: 'Medium', icon: '🧩' },
    { id: 8, title: 'Learn something new', category: 'mental', duration: '20 min', difficulty: 'Medium', icon: '🎓' },
    
    // Emotional
    { id: 9, title: 'Write in a gratitude journal', category: 'emotional', duration: '10 min', difficulty: 'Easy', icon: '📝' },
    { id: 10, title: 'Practice self-compassion', category: 'emotional', duration: '5 min', difficulty: 'Medium', icon: '🤗' },
    { id: 11, title: 'Listen to calming music', category: 'emotional', duration: '15 min', difficulty: 'Easy', icon: '🎵' },
    { id: 12, title: 'Watch a funny video', category: 'emotional', duration: '10 min', difficulty: 'Easy', icon: '😄' },
    
    // Social
    { id: 13, title: 'Call a friend or family member', category: 'social', duration: '15 min', difficulty: 'Easy', icon: '📞' },
    { id: 14, title: 'Send a kind message to someone', category: 'social', duration: '5 min', difficulty: 'Easy', icon: '💌' },
    { id: 15, title: 'Join an online community', category: 'social', duration: '20 min', difficulty: 'Medium', icon: '👥' },
    { id: 16, title: 'Practice active listening', category: 'social', duration: '10 min', difficulty: 'Medium', icon: '👂' },
    
    // Spiritual
    { id: 17, title: 'Meditate for 10 minutes', category: 'spiritual', duration: '10 min', difficulty: 'Medium', icon: '🧘‍♀️' },
    { id: 18, title: 'Spend time in nature', category: 'spiritual', duration: '20 min', difficulty: 'Easy', icon: '🌳' },
    { id: 19, title: 'Practice mindful eating', category: 'spiritual', duration: '15 min', difficulty: 'Medium', icon: '🍎' },
    { id: 20, title: 'Watch a sunrise or sunset', category: 'spiritual', duration: '15 min', difficulty: 'Easy', icon: '🌅' },
    
    // Creative
    { id: 21, title: 'Draw or doodle', category: 'creative', duration: '15 min', difficulty: 'Easy', icon: '✏️' },
    { id: 22, title: 'Write creatively', category: 'creative', duration: '20 min', difficulty: 'Medium', icon: '✍️' },
    { id: 23, title: 'Listen to music and dance', category: 'creative', duration: '10 min', difficulty: 'Easy', icon: '💃' },
    { id: 24, title: 'Try a new recipe', category: 'creative', duration: '30 min', difficulty: 'Medium', icon: '👨‍🍳' }
  ];

  useEffect(() => {
    const saved = localStorage.getItem('completedActivities');
    if (saved) {
      setCompletedActivities(JSON.parse(saved));
    }
    
    const savedGoal = localStorage.getItem('dailyGoal');
    if (savedGoal) {
      setDailyGoal(parseInt(savedGoal));
    }
    
    updateTodayCompleted();
  }, []);

  const updateTodayCompleted = () => {
    const today = new Date().toDateString();
    const saved = localStorage.getItem('completedActivities');
    if (saved) {
      const completed = JSON.parse(saved);
      const todayCount = completed.filter(activity => 
        new Date(activity.completedAt).toDateString() === today
      ).length;
      setTodayCompleted(todayCount);
    }
  };

  const completeActivity = (activity) => {
    const completion = {
      ...activity,
      completedAt: new Date().toISOString(),
      id: Date.now()
    };
    
    const updated = [...completedActivities, completion];
    setCompletedActivities(updated);
    localStorage.setItem('completedActivities', JSON.stringify(updated));
    
    updateTodayCompleted();
    showToast.success(`Great job completing: ${activity.title}! 🎉`);
  };

  const updateDailyGoal = (newGoal) => {
    setDailyGoal(newGoal);
    localStorage.setItem('dailyGoal', newGoal.toString());
  };

  const filteredActivities = activities.filter(activity => 
    selectedCategory === 'all' || activity.category === selectedCategory
  );

  const getProgressPercentage = () => {
    return Math.min((todayCompleted / dailyGoal) * 100, 100);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStreakCount = () => {
    // Simple streak calculation - could be enhanced
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();
    
    const todayActivities = completedActivities.filter(activity => 
      new Date(activity.completedAt).toDateString() === today
    );
    
    const yesterdayActivities = completedActivities.filter(activity => 
      new Date(activity.completedAt).toDateString() === yesterday
    );
    
    if (todayActivities.length >= dailyGoal && yesterdayActivities.length >= dailyGoal) {
      return 2; // Simplified - in real app, would calculate full streak
    } else if (todayActivities.length >= dailyGoal) {
      return 1;
    }
    return 0;
  };

  return (
    <div className="min-h-screen bg-gradient-primary">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="card mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🌟 Self-Care Toolkit</h1>
          <p className="text-gray-600">
            Take care of yourself with daily self-care activities across different wellness dimensions.
          </p>
        </div>

        {/* Progress Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <div className="text-3xl mb-2">🎯</div>
            <h3 className="text-lg font-semibold text-gray-900">Today's Goal</h3>
            <p className="text-2xl font-bold text-blue-600">{todayCompleted}/{dailyGoal}</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${getProgressPercentage()}%` }}
              ></div>
            </div>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl mb-2">🔥</div>
            <h3 className="text-lg font-semibold text-gray-900">Streak</h3>
            <p className="text-2xl font-bold text-orange-600">{getStreakCount()} days</p>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="text-lg font-semibold text-gray-900">Total Completed</h3>
            <p className="text-2xl font-bold text-green-600">{completedActivities.length}</p>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl mb-2">⚙️</div>
            <h3 className="text-lg font-semibold text-gray-900">Daily Goal</h3>
            <select 
              value={dailyGoal} 
              onChange={(e) => updateDailyGoal(parseInt(e.target.value))}
              className="mt-2 p-2 border border-gray-300 rounded-lg text-center"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <option key={num} value={num}>{num} activities</option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter */}
        <div className="card mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category.icon} {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Activities Grid */}
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {selectedCategory === 'all' ? 'All Activities' : categories.find(c => c.id === selectedCategory)?.name}
            <span className="text-lg font-normal text-gray-600 ml-2">
              ({filteredActivities.length} activities)
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredActivities.map((activity) => (
              <div key={activity.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{activity.icon}</div>
                  <span className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(activity.difficulty)}`}>
                    {activity.difficulty}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{activity.title}</h3>
                
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <span>⏱️ {activity.duration}</span>
                  <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                    {categories.find(c => c.id === activity.category)?.name}
                  </span>
                </div>
                
                <button
                  onClick={() => completeActivity(activity)}
                  className="btn btn-primary w-full text-sm"
                >
                  Complete Activity
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Completions */}
        {completedActivities.length > 0 && (
          <div className="card mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Completions</h2>
            
            <div className="space-y-3">
              {completedActivities.slice(-5).reverse().map((completion) => (
                <div key={completion.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{completion.icon}</div>
                    <div>
                      <p className="font-medium text-gray-900">{completion.title}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(completion.completedAt).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-green-600 text-xl">✅</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SelfCareToolkit;
