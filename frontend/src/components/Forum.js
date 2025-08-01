import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { showToast } from '../utils/toast';

const Forum = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'general' });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isCreating, setIsCreating] = useState(false);

  const categories = [
    { id: 'all', name: 'All Posts', icon: '💬' },
    { id: 'general', name: 'General Support', icon: '🤝' },
    { id: 'anxiety', name: 'Anxiety', icon: '😰' },
    { id: 'depression', name: 'Depression', icon: '😔' },
    { id: 'stress', name: 'Stress Management', icon: '😤' },
    { id: 'relationships', name: 'Relationships', icon: '❤️' },
    { id: 'success', name: 'Success Stories', icon: '🎉' },
    { id: 'resources', name: 'Resources', icon: '📚' }
  ];

  useEffect(() => {
    // Load posts from localStorage
    const savedPosts = localStorage.getItem('forumPosts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      // Add some sample posts
      const samplePosts = [
        {
          id: 1,
          title: 'Starting my mental health journey',
          content: 'Hi everyone! I just wanted to share that I\'ve decided to prioritize my mental health. It\'s been a tough decision but I know it\'s the right one. Any advice for someone just starting out?',
          author: 'Anonymous User',
          category: 'general',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          replies: 5,
          likes: 12,
          tags: ['journey', 'beginning', 'advice']
        },
        {
          id: 2,
          title: 'Breathing exercises that actually work',
          content: 'I\'ve been struggling with anxiety attacks and found that the 4-7-8 breathing technique really helps. Inhale for 4, hold for 7, exhale for 8. Hope this helps someone else too!',
          author: 'Helpful Friend',
          category: 'anxiety',
          timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          replies: 8,
          likes: 24,
          tags: ['breathing', 'anxiety', 'techniques']
        },
        {
          id: 3,
          title: 'One year therapy anniversary!',
          content: 'Today marks one year since I started therapy. It\'s been challenging but so worth it. To anyone hesitating - take that first step. You deserve to feel better.',
          author: 'Proud Survivor',
          category: 'success',
          timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
          replies: 15,
          likes: 45,
          tags: ['therapy', 'anniversary', 'success']
        }
      ];
      setPosts(samplePosts);
      localStorage.setItem('forumPosts', JSON.stringify(samplePosts));
    }
  }, []);

  const handleCreatePost = () => {
    if (!newPost.title.trim() || !newPost.content.trim()) {
      showToast.validation('Please fill in both title and content');
      return;
    }

    const post = {
      id: Date.now(),
      ...newPost,
      author: user?.name || 'Anonymous User',
      timestamp: new Date().toISOString(),
      replies: 0,
      likes: 0,
      tags: []
    };

    const updatedPosts = [post, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('forumPosts', JSON.stringify(updatedPosts));

    setNewPost({ title: '', content: '', category: 'general' });
    setIsCreating(false);
    showToast.success('Post created successfully!');
  };

  const handleLikePost = (postId) => {
    const updatedPosts = posts.map(post =>
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    );
    setPosts(updatedPosts);
    localStorage.setItem('forumPosts', JSON.stringify(updatedPosts));
  };

  const filteredPosts = posts.filter(post =>
    selectedCategory === 'all' || post.category === selectedCategory
  );

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffInHours = Math.floor((now - postTime) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.icon : '💬';
  };

  return (
    <div className="min-h-screen bg-gradient-primary">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="card mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">💬 Peer Support Forum</h1>
              <p className="text-gray-600">
                Connect with others, share experiences, and find support in our safe community.
              </p>
            </div>
            <button
              onClick={() => setIsCreating(!isCreating)}
              className="btn btn-primary"
            >
              {isCreating ? 'Cancel' : 'New Post'}
            </button>
          </div>
        </div>

        {/* Community Guidelines */}
        <div className="card mb-8 bg-blue-50 border-l-4 border-blue-500">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Community Guidelines</h3>
          <ul className="text-blue-800 text-sm space-y-1">
            <li>• Be respectful and supportive to all members</li>
            <li>• Share experiences, not medical advice</li>
            <li>• Maintain anonymity and privacy</li>
            <li>• Report inappropriate content</li>
          </ul>
        </div>

        {/* Create New Post */}
        {isCreating && (
          <div className="card mb-8 fade-in">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Create New Post</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={newPost.category}
                  onChange={(e) => setNewPost(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {categories.filter(c => c.id !== 'all').map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.icon} {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="What would you like to discuss?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content
                </label>
                <textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                  rows={6}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Share your thoughts, experiences, or questions..."
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setIsCreating(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreatePost}
                  className="btn btn-primary"
                >
                  Create Post
                </button>
              </div>
            </div>
          </div>
        )}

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

        {/* Posts */}
        <div className="space-y-6">
          {filteredPosts.length === 0 ? (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-600 mb-4">Be the first to start a conversation!</p>
              <button
                onClick={() => setIsCreating(true)}
                className="btn btn-primary"
              >
                Create First Post
              </button>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <div key={post.id} className="card hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{getCategoryIcon(post.category)}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{post.title}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <span>by {post.author}</span>
                        <span>•</span>
                        <span>{formatTimeAgo(post.timestamp)}</span>
                        <span>•</span>
                        <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                          {categories.find(c => c.id === post.category)?.name}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-4">{post.content}</p>

                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleLikePost(post.id)}
                      className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors"
                    >
                      <span>❤️</span>
                      <span>{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-500 transition-colors">
                      <span>💬</span>
                      <span>{post.replies}</span>
                    </button>
                  </div>
                  <button className="btn btn-secondary text-sm">
                    View Discussion
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Forum;
