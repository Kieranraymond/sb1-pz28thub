import React, { useState } from 'react';
import { 
  User, 
  Calendar, 
  TrendingUp, 
  Target, 
  MessageSquare, 
  FileText,
  Award,
  Clock,
  Dumbbell,
  Heart,
  CheckCircle,
  Plus,
  Eye,
  Download,
  Settings,
  LogOut
} from 'lucide-react';

const ClientPortal = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });

  // Mock client data
  const clientData = {
    name: "Sarah Johnson",
    email: "sarah@example.com",
    memberSince: "March 2024",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100",
    currentGoal: "Lose 20 lbs and build strength",
    trainer: "Alex Thompson",
    nextSession: "January 20, 2025 at 10:00 AM",
    progress: {
      weightLost: "12 lbs",
      workoutsCompleted: 48,
      goalProgress: 60,
      streakDays: 14
    }
  };

  const upcomingSessions = [
    {
      id: 1,
      type: "Personal Training",
      date: "January 20, 2025",
      time: "10:00 AM",
      trainer: "Alex Thompson",
      location: "Main Gym"
    },
    {
      id: 2,
      type: "Nutrition Consultation",
      date: "January 22, 2025",
      time: "2:00 PM",
      trainer: "Alex Thompson",
      location: "Office"
    },
    {
      id: 3,
      type: "Personal Training",
      date: "January 24, 2025",
      time: "9:00 AM",
      trainer: "Alex Thompson",
      location: "Main Gym"
    }
  ];

  const workoutPlans = [
    {
      id: 1,
      name: "Upper Body Strength",
      date: "Week of Jan 15",
      exercises: 8,
      duration: "45 min",
      completed: false,
      difficulty: "Intermediate"
    },
    {
      id: 2,
      name: "Lower Body Power",
      date: "Week of Jan 15",
      exercises: 6,
      duration: "40 min",
      completed: true,
      difficulty: "Advanced"
    },
    {
      id: 3,
      name: "Core & Cardio",
      date: "Week of Jan 15",
      exercises: 5,
      duration: "30 min",
      completed: true,
      difficulty: "Beginner"
    },
    {
      id: 4,
      name: "Full Body Circuit",
      date: "Week of Jan 22",
      exercises: 10,
      duration: "50 min",
      completed: false,
      difficulty: "Intermediate"
    }
  ];

  const progressData = [
    { 
      metric: "Weight", 
      current: "158 lbs", 
      previous: "170 lbs", 
      change: "-12 lbs",
      trend: "down",
      target: "150 lbs"
    },
    { 
      metric: "Body Fat", 
      current: "22%", 
      previous: "28%", 
      change: "-6%",
      trend: "down",
      target: "18%"
    },
    { 
      metric: "Muscle Mass", 
      current: "115 lbs", 
      previous: "110 lbs", 
      change: "+5 lbs",
      trend: "up",
      target: "120 lbs"
    },
    { 
      metric: "Cardio Endurance", 
      current: "25 min", 
      previous: "15 min", 
      change: "+10 min",
      trend: "up",
      target: "30 min"
    }
  ];

  const messages = [
    {
      id: 1,
      from: "Alex Thompson",
      subject: "Great progress this week!",
      preview: "I noticed you've been crushing your workouts lately. Keep up the amazing work!",
      date: "2 hours ago",
      unread: true,
      type: "praise"
    },
    {
      id: 2,
      from: "Alex Thompson",
      subject: "Updated meal plan attached",
      preview: "Based on our last consultation, I've updated your meal plan to include more protein options.",
      date: "1 day ago",
      unread: false,
      type: "plan"
    },
    {
      id: 3,
      from: "System",
      subject: "Workout reminder",
      preview: "Don't forget your scheduled workout tomorrow at 10:00 AM.",
      date: "2 days ago",
      unread: false,
      type: "reminder"
    }
  ];

  const resources = [
    {
      id: 1,
      title: "Beginner's Guide to Strength Training",
      type: "PDF",
      size: "2.4 MB",
      category: "Training"
    },
    {
      id: 2,
      title: "Healthy Meal Prep Ideas",
      type: "PDF",
      size: "1.8 MB",
      category: "Nutrition"
    },
    {
      id: 3,
      title: "Recovery and Sleep Optimization",
      type: "PDF",
      size: "3.1 MB",
      category: "Recovery"
    },
    {
      id: 4,
      title: "Home Workout Routines",
      type: "Video",
      size: "45 min",
      category: "Training"
    }
  ];

  const achievements = [
    {
      id: 1,
      title: "First Workout Complete",
      description: "Completed your first training session",
      date: "March 15, 2024",
      earned: true
    },
    {
      id: 2,
      title: "Weight Loss Milestone",
      description: "Lost your first 10 pounds",
      date: "December 20, 2024",
      earned: true
    },
    {
      id: 3,
      title: "Consistency Champion",
      description: "Complete 30 workouts",
      date: "Not yet achieved",
      earned: false
    },
    {
      id: 4,
      title: "Strength Builder",
      description: "Increase bench press by 25%",
      date: "Not yet achieved",
      earned: false
    }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <TrendingUp className="h-5 w-5" /> },
    { id: 'workouts', label: 'Workouts', icon: <Dumbbell className="h-5 w-5" /> },
    { id: 'progress', label: 'Progress', icon: <Target className="h-5 w-5" /> },
    { id: 'schedule', label: 'Schedule', icon: <Calendar className="h-5 w-5" /> },
    { id: 'messages', label: 'Messages', icon: <MessageSquare className="h-5 w-5" /> },
    { id: 'resources', label: 'Resources', icon: <FileText className="h-5 w-5" /> }
  ];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Client Portal</h2>
            <p className="text-gray-600">Sign in to access your personalized fitness dashboard</p>
          </div>
          
          <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-lg space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={loginData.email}
                onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors"
                placeholder="Enter your email"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                required
                value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors"
                placeholder="Enter your password"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                  Remember me
                </label>
              </div>
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                Forgot password?
              </a>
            </div>
            
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center"
            >
              Sign In
            </button>
          </form>
          
          <div className="text-center text-sm text-gray-600">
            Don't have an account? 
            <a href="/booking" className="text-blue-600 hover:text-blue-700 ml-1 font-medium">
              Book a consultation
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-gray-900">Client Portal</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <img
                  src={clientData.avatar}
                  alt={clientData.name}
                  className="w-8 h-8 rounded-full"
                />
                <div className="text-sm">
                  <div className="font-medium text-gray-900">{clientData.name}</div>
                  <div className="text-gray-500">Member since {clientData.memberSince}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                  <Settings className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <div className="text-center mb-6">
                <img
                  src={clientData.avatar}
                  alt={clientData.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4"
                />
                <h3 className="text-lg font-semibold text-gray-900">{clientData.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{clientData.currentGoal}</p>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Your Trainer</div>
                  <div className="font-medium text-blue-600">{clientData.trainer}</div>
                </div>
              </div>
              
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors duration-200 ${
                      activeTab === tab.id
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Dashboard */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Weight Lost</h3>
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="text-3xl font-bold text-green-600">{clientData.progress.weightLost}</div>
                    <div className="text-sm text-gray-600">Goal: 20 lbs</div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Workouts</h3>
                      <Dumbbell className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="text-3xl font-bold text-blue-600">{clientData.progress.workoutsCompleted}</div>
                    <div className="text-sm text-gray-600">Sessions completed</div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Goal Progress</h3>
                      <Target className="h-6 w-6 text-orange-600" />
                    </div>
                    <div className="text-3xl font-bold text-orange-600">{clientData.progress.goalProgress}%</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-orange-600 h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${clientData.progress.goalProgress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Streak</h3>
                      <Heart className="h-6 w-6 text-red-600" />
                    </div>
                    <div className="text-3xl font-bold text-red-600">{clientData.progress.streakDays}</div>
                    <div className="text-sm text-gray-600">Days active</div>
                  </div>
                </div>

                {/* Next Session */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Next Session</h3>
                      <p className="text-blue-100">{clientData.nextSession}</p>
                      <p className="text-blue-100">with {clientData.trainer}</p>
                    </div>
                    <div className="text-right">
                      <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Upcoming Sessions */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-6">Upcoming Sessions</h3>
                    <div className="space-y-4">
                      {upcomingSessions.slice(0, 3).map((session) => (
                        <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <div className="flex items-center space-x-4">
                            <div className="bg-blue-100 p-3 rounded-lg">
                              <Calendar className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">{session.type}</div>
                              <div className="text-sm text-gray-600">{session.date} at {session.time}</div>
                            </div>
                          </div>
                          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                            Reschedule
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Messages */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Messages</h3>
                    <div className="space-y-4">
                      {messages.slice(0, 3).map((message) => (
                        <div key={message.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <div className={`p-2 rounded-full ${
                            message.type === 'praise' ? 'bg-green-100' :
                            message.type === 'plan' ? 'bg-blue-100' : 'bg-yellow-100'
                          }`}>
                            <MessageSquare className={`h-4 w-4 ${
                              message.type === 'praise' ? 'text-green-600' :
                              message.type === 'plan' ? 'text-blue-600' : 'text-yellow-600'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <div className="font-semibold text-gray-900 text-sm">{message.subject}</div>
                              <div className="text-xs text-gray-500">{message.date}</div>
                            </div>
                            <div className="text-xs text-gray-600 mb-2">From: {message.from}</div>
                            <div className="text-sm text-gray-700">{message.preview}</div>
                          </div>
                          {message.unread && (
                            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Achievements</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.filter(a => a.earned).map((achievement) => (
                      <div key={achievement.id} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                        <div className="bg-yellow-100 p-3 rounded-full">
                          <Award className="h-6 w-6 text-yellow-600" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{achievement.title}</div>
                          <div className="text-sm text-gray-600">{achievement.description}</div>
                          <div className="text-xs text-gray-500">Earned {achievement.date}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Workouts */}
            {activeTab === 'workouts' && (
              <div className="space-y-8">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-gray-900">Workout Plans</h3>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                      Request New Plan
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {workoutPlans.map((plan) => (
                      <div key={plan.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-lg font-semibold text-gray-900">{plan.name}</h4>
                          {plan.completed ? (
                            <CheckCircle className="h-6 w-6 text-green-600" />
                          ) : (
                            <Clock className="h-6 w-6 text-orange-600" />
                          )}
                        </div>
                        
                        <div className="space-y-2 mb-4">
                          <div className="text-sm text-gray-600">{plan.date}</div>
                          <div className="text-sm text-gray-600">{plan.exercises} exercises • {plan.duration}</div>
                          <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                            plan.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                            plan.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {plan.difficulty}
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors flex items-center justify-center">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </button>
                          {!plan.completed && (
                            <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                              Start
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Workout History */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Workouts</h3>
                  <div className="space-y-4">
                    {workoutPlans.filter(p => p.completed).map((workout) => (
                      <div key={workout.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="bg-green-100 p-3 rounded-lg">
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">{workout.name}</div>
                            <div className="text-sm text-gray-600">Completed {workout.date}</div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-600">{workout.duration}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Progress */}
            {activeTab === 'progress' && (
              <div className="space-y-8">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Progress Tracking</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {progressData.map((item, index) => (
                      <div key={index} className="bg-gray-50 p-6 rounded-lg">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-lg font-semibold text-gray-900">{item.metric}</h4>
                          <div className={`text-sm font-medium px-2 py-1 rounded-full ${
                            item.trend === 'up' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                          }`}>
                            {item.change}
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Current:</span>
                            <span className="font-medium">{item.current}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Starting:</span>
                            <span className="font-medium">{item.previous}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Target:</span>
                            <span className="font-medium text-blue-600">{item.target}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress Photos */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-gray-900">Progress Photos</h3>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                      Upload Photo
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((photo) => (
                      <div key={photo} className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors cursor-pointer">
                        <Plus className="h-8 w-8 text-gray-400" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Body Measurements */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Body Measurements</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600 mb-1">32"</div>
                      <div className="text-sm text-gray-600">Waist</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600 mb-1">42"</div>
                      <div className="text-sm text-gray-600">Chest</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600 mb-1">38"</div>
                      <div className="text-sm text-gray-600">Hips</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Schedule */}
            {activeTab === 'schedule' && (
              <div className="space-y-8">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-gray-900">Session Schedule</h3>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                      Book New Session
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {upcomingSessions.map((session) => (
                      <div key={session.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="bg-blue-100 p-3 rounded-lg">
                              <Calendar className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900">{session.type}</h4>
                              <div className="text-sm text-gray-600">{session.date} at {session.time}</div>
                              <div className="text-sm text-gray-600">with {session.trainer} • {session.location}</div>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                              Reschedule
                            </button>
                            <button className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                              Cancel
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Calendar View */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Calendar View</h3>
                  <div className="bg-gray-100 rounded-lg p-8 text-center">
                    <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Interactive calendar view will be displayed here</p>
                    <p className="text-sm text-gray-500 mt-2">Integration with popular calendar apps coming soon</p>
                  </div>
                </div>
              </div>
            )}

            {/* Messages */}
            {activeTab === 'messages' && (
              <div className="space-y-8">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-gray-900">Messages</h3>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                      New Message
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div key={message.id} className={`border rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer ${
                        message.unread ? 'border-blue-300 bg-blue-50' : 'border-gray-200'
                      }`}>
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-4">
                            <div className={`p-3 rounded-full ${
                              message.type === 'praise' ? 'bg-green-100' :
                              message.type === 'plan' ? 'bg-blue-100' : 'bg-yellow-100'
                            }`}>
                              <MessageSquare className={`h-5 w-5 ${
                                message.type === 'praise' ? 'text-green-600' :
                                message.type === 'plan' ? 'text-blue-600' : 'text-yellow-600'
                              }`} />
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900">{message.subject}</h4>
                              <div className="text-sm text-gray-600">From: {message.from}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="text-sm text-gray-500">{message.date}</div>
                            {message.unread && (
                              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                            )}
                          </div>
                        </div>
                        <div className="text-gray-700">{message.preview}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button className="p-4 bg-blue-50 rounded-lg text-left hover:bg-blue-100 transition-colors">
                      <div className="flex items-center space-x-3">
                        <MessageSquare className="h-6 w-6 text-blue-600" />
                        <div>
                          <div className="font-semibold text-gray-900">Ask a Question</div>
                          <div className="text-sm text-gray-600">Get help from your trainer</div>
                        </div>
                      </div>
                    </button>
                    <button className="p-4 bg-green-50 rounded-lg text-left hover:bg-green-100 transition-colors">
                      <div className="flex items-center space-x-3">
                        <Heart className="h-6 w-6 text-green-600" />
                        <div>
                          <div className="font-semibold text-gray-900">Share Progress</div>
                          <div className="text-sm text-gray-600">Celebrate your achievements</div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Resources */}
            {activeTab === 'resources' && (
              <div className="space-y-8">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Training Resources</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {resources.map((resource) => (
                      <div key={resource.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="bg-blue-100 p-2 rounded-lg">
                              <FileText className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{resource.title}</h4>
                              <div className="text-sm text-gray-600">{resource.category}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-600">{resource.type}</div>
                            <div className="text-xs text-gray-500">{resource.size}</div>
                          </div>
                        </div>
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors flex items-center justify-center">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Achievements</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.map((achievement) => (
                      <div key={achievement.id} className={`border rounded-lg p-6 ${
                        achievement.earned 
                          ? 'border-yellow-300 bg-gradient-to-r from-yellow-50 to-orange-50' 
                          : 'border-gray-200 bg-gray-50'
                      }`}>
                        <div className="flex items-center space-x-4">
                          <div className={`p-3 rounded-full ${
                            achievement.earned ? 'bg-yellow-100' : 'bg-gray-100'
                          }`}>
                            <Award className={`h-6 w-6 ${
                              achievement.earned ? 'text-yellow-600' : 'text-gray-400'
                            }`} />
                          </div>
                          <div>
                            <h4 className={`font-semibold ${
                              achievement.earned ? 'text-gray-900' : 'text-gray-500'
                            }`}>
                              {achievement.title}
                            </h4>
                            <div className={`text-sm ${
                              achievement.earned ? 'text-gray-600' : 'text-gray-400'
                            }`}>
                              {achievement.description}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              {achievement.earned ? `Earned ${achievement.date}` : achievement.date}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientPortal;