import React, { useState } from 'react';

const ResourceHub = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Resources', icon: '📚' },
    { id: 'articles', name: 'Articles', icon: '📄' },
    { id: 'videos', name: 'Videos', icon: '🎥' },
    { id: 'podcasts', name: 'Podcasts', icon: '🎧' },
    { id: 'tools', name: 'Tools', icon: '🛠️' },
    { id: 'books', name: 'Books', icon: '📖' },
    { id: 'apps', name: 'Apps', icon: '📱' }
  ];

  const resources = [
    {
      id: 1,
      title: 'Understanding Anxiety: A Complete Guide',
      description: 'Learn about anxiety symptoms, causes, and effective coping strategies.',
      category: 'articles',
      type: 'Article',
      duration: '10 min read',
      rating: 4.8,
      tags: ['anxiety', 'coping', 'mental-health'],
      featured: true
    },
    {
      id: 2,
      title: 'Mindfulness Meditation for Beginners',
      description: 'A step-by-step guide to starting your mindfulness practice.',
      category: 'videos',
      type: 'Video',
      duration: '15 min',
      rating: 4.9,
      tags: ['mindfulness', 'meditation', 'beginners'],
      featured: true
    },
    {
      id: 3,
      title: 'The Mental Health Podcast',
      description: 'Weekly discussions on mental health topics with experts.',
      category: 'podcasts',
      type: 'Podcast',
      duration: 'Weekly',
      rating: 4.7,
      tags: ['podcast', 'experts', 'weekly'],
      featured: false
    },
    {
      id: 4,
      title: 'Breathing Exercise Tool',
      description: 'Interactive breathing exercises for stress relief.',
      category: 'tools',
      type: 'Interactive Tool',
      duration: '5-10 min',
      rating: 4.6,
      tags: ['breathing', 'stress-relief', 'interactive'],
      featured: false
    },
    {
      id: 5,
      title: 'The Body Keeps the Score',
      description: 'Understanding trauma and its effects on the mind and body.',
      category: 'books',
      type: 'Book',
      duration: '464 pages',
      rating: 4.9,
      tags: ['trauma', 'psychology', 'healing'],
      featured: true
    },
    {
      id: 6,
      title: 'Headspace: Meditation & Sleep',
      description: 'Popular meditation app with guided sessions.',
      category: 'apps',
      type: 'Mobile App',
      duration: 'Daily use',
      rating: 4.5,
      tags: ['meditation', 'sleep', 'mobile'],
      featured: false
    },
    {
      id: 7,
      title: 'Dealing with Depression',
      description: 'Comprehensive guide to understanding and managing depression.',
      category: 'articles',
      type: 'Article',
      duration: '12 min read',
      rating: 4.7,
      tags: ['depression', 'management', 'support'],
      featured: false
    },
    {
      id: 8,
      title: 'Sleep Hygiene Essentials',
      description: 'Tips and techniques for better sleep quality.',
      category: 'videos',
      type: 'Video',
      duration: '8 min',
      rating: 4.4,
      tags: ['sleep', 'hygiene', 'wellness'],
      featured: false
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredResources = resources.filter(resource => resource.featured);

  const getCategoryIcon = (category) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.icon : '📚';
  };

  const getRatingStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push('⭐');
    }
    if (hasHalfStar) {
      stars.push('⭐');
    }
    return stars.join('');
  };

  return (
    <div className="min-h-screen bg-gradient-primary">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="card mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📚 Resource Hub</h1>
          <p className="text-gray-600">
            Discover helpful resources, tools, and content to support your mental health journey.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="card mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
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
        </div>

        {/* Featured Resources */}
        {selectedCategory === 'all' && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">✨ Featured Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredResources.map((resource) => (
                <div key={resource.id} className="card hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-2xl">{getCategoryIcon(resource.category)}</div>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                      Featured
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
                  <p className="text-gray-600 mb-4">{resource.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{resource.type}</span>
                    <span>{resource.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <span>{getRatingStars(resource.rating)}</span>
                      <span className="text-sm text-gray-600">({resource.rating})</span>
                    </div>
                    <button className="btn btn-primary text-sm">
                      View Resource
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Resources */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {selectedCategory === 'all' ? 'All Resources' : categories.find(c => c.id === selectedCategory)?.name}
            <span className="text-lg font-normal text-gray-600 ml-2">
              ({filteredResources.length} resources)
            </span>
          </h2>

          {filteredResources.length === 0 ? (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <div key={resource.id} className="card hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-2xl">{getCategoryIcon(resource.category)}</div>
                    {resource.featured && (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
                  <p className="text-gray-600 mb-4">{resource.description}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {resource.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{resource.type}</span>
                    <span>{resource.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <span>{getRatingStars(resource.rating)}</span>
                      <span className="text-sm text-gray-600">({resource.rating})</span>
                    </div>
                    <button className="btn btn-primary text-sm">
                      View Resource
                    </button>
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

export default ResourceHub;
