import React, { useState } from 'react';
import { Calendar, Clock, User, ArrowRight, Search, Tag } from 'lucide-react';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Posts' },
    { id: 'fitness', name: 'Fitness Tips' },
    { id: 'nutrition', name: 'Nutrition' },
    { id: 'lifestyle', name: 'Lifestyle' },
    { id: 'success', name: 'Success Stories' }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "10 Essential Exercises Every Beginner Should Master",
      excerpt: "Starting your fitness journey can be overwhelming. These fundamental exercises will build a strong foundation for your long-term success.",
      image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "fitness",
      author: "Alex Thompson",
      date: "January 15, 2025",
      readTime: "5 min read",
      tags: ["beginner", "exercises", "fundamentals"]
    },
    {
      id: 2,
      title: "The Science Behind Protein: How Much Do You Really Need?",
      excerpt: "Protein requirements vary based on your goals, activity level, and body composition. Let's dive into the research to find your optimal intake.",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "nutrition",
      author: "Alex Thompson",
      date: "January 12, 2025",
      readTime: "8 min read",
      tags: ["protein", "nutrition", "science"]
    },
    {
      id: 3,
      title: "Building Sustainable Habits: The 1% Better Principle",
      excerpt: "Small, consistent improvements compound over time. Learn how to build lasting fitness habits that stick without overwhelming yourself.",
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "lifestyle",
      author: "Alex Thompson",
      date: "January 10, 2025",
      readTime: "6 min read",
      tags: ["habits", "consistency", "mindset"]
    },
    {
      id: 4,
      title: "From Couch to 5K: Sarah's Incredible Transformation",
      excerpt: "Follow Sarah's inspiring journey from being completely sedentary to completing her first 5K race in just 12 weeks.",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "success",
      author: "Alex Thompson",
      date: "January 8, 2025",
      readTime: "4 min read",
      tags: ["transformation", "running", "inspiration"]
    },
    {
      id: 5,
      title: "Meal Prep Like a Pro: 5 Time-Saving Strategies",
      excerpt: "Busy schedule? No problem. These meal prep strategies will help you eat healthy without spending hours in the kitchen every day.",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "nutrition",
      author: "Alex Thompson",
      date: "January 5, 2025",
      readTime: "7 min read",
      tags: ["meal prep", "nutrition", "time management"]
    },
    {
      id: 6,
      title: "The Truth About Cardio vs. Strength Training",
      excerpt: "Both cardio and strength training have their place in a well-rounded fitness program. Here's how to balance them for your goals.",
      image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "fitness",
      author: "Alex Thompson",
      date: "January 3, 2025",
      readTime: "6 min read",
      tags: ["cardio", "strength training", "programming"]
    },
    {
      id: 7,
      title: "Sleep and Recovery: The Missing Piece of Your Fitness Puzzle",
      excerpt: "Your results don't happen in the gym—they happen during recovery. Learn why sleep is crucial for your fitness goals.",
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "lifestyle",
      author: "Alex Thompson",
      date: "December 30, 2024",
      readTime: "5 min read",
      tags: ["sleep", "recovery", "health"]
    },
    {
      id: 8,
      title: "Hydration: The Underrated Performance Enhancer",
      excerpt: "Proper hydration affects everything from energy levels to exercise performance. Here's how to optimize your water intake.",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "nutrition",
      author: "Alex Thompson",
      date: "December 28, 2024",
      readTime: "4 min read",
      tags: ["hydration", "performance", "health"]
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPosts[0];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Fitness & Wellness Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert insights, practical tips, and inspiring stories to help you on your fitness journey. 
            Evidence-based advice you can trust.
          </p>
        </div>

        {/* Featured Post */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="p-12 text-white">
                <div className="inline-block bg-orange-500 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                  Featured Article
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                  {featuredPost.title}
                </h2>
                <p className="text-xl text-blue-100 mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center space-x-6 mb-6">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span className="text-blue-100">{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span className="text-blue-100">{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span className="text-blue-100">{featuredPost.readTime}</span>
                  </div>
                </div>
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 inline-flex items-center space-x-2">
                  <span>Read Full Article</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
              <div className="lg:block hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600 border border-gray-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredPosts.slice(1).map((post) => (
            <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    post.category === 'fitness' ? 'bg-blue-100 text-blue-800' :
                    post.category === 'nutrition' ? 'bg-green-100 text-green-800' :
                    post.category === 'lifestyle' ? 'bg-purple-100 text-purple-800' :
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {categories.find(cat => cat.id === post.category)?.name}
                  </span>
                  <span className="text-sm text-gray-500">{post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="flex items-center space-x-1 text-xs text-gray-500">
                      <Tag className="h-3 w-3" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
                
                <button className="text-blue-600 hover:text-blue-700 font-semibold flex items-center space-x-2 transition-colors duration-200">
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Never Miss a Post
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get the latest fitness tips, nutrition advice, and success stories delivered 
            straight to your inbox every week.
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-orange-500 focus:outline-none"
            />
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105">
              Subscribe
            </button>
          </div>
          <p className="text-sm text-blue-200 mt-4">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Blog;