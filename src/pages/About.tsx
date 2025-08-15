import React from 'react';
import { Award, Users, Target, Heart, CheckCircle, Star } from 'lucide-react';

const About = () => {
  const certifications = [
    "NASM Certified Personal Trainer",
    "Precision Nutrition Level 1",
    "Corrective Exercise Specialist",
    "Youth Exercise Specialist",
    "Senior Fitness Specialist"
  ];

  const achievements = [
    { icon: <Users className="h-6 w-6" />, text: "500+ Clients Transformed" },
    { icon: <Award className="h-6 w-6" />, text: "5 Years Experience" },
    { icon: <Star className="h-6 w-6" />, text: "4.9/5 Average Rating" },
    { icon: <Target className="h-6 w-6" />, text: "95% Success Rate" }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Meet Your
              <span className="block text-blue-600">Fitness Coach</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Hi, I'm Alex Thompson, a certified personal trainer with a passion for helping 
              people discover their strongest, healthiest selves. My journey in fitness began 
              over 8 years ago when I transformed my own relationship with health and wellness.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-2 text-blue-600">
                  {achievement.icon}
                  <span className="font-medium text-gray-700">{achievement.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Alex Thompson - Personal Trainer"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold">500+</div>
              <div className="text-blue-100">Happy Clients</div>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">My Story</h2>
            <div className="prose prose-lg mx-auto text-gray-600">
              <p className="mb-6">
                My fitness journey wasn't always smooth. Like many of my clients, I struggled with 
                consistency, motivation, and finding the right approach that worked for my lifestyle. 
                After years of trial and error, I discovered that sustainable fitness isn't about 
                extreme measures—it's about finding balance and creating habits that last.
              </p>
              <p className="mb-6">
                This realization led me to pursue certifications from the National Academy of Sports 
                Medicine (NASM) and Precision Nutrition. I wanted to understand not just the "what" 
                of fitness, but the "why" and "how" that makes it sustainable for each individual.
              </p>
              <p>
                Today, I combine evidence-based training methods with a personalized approach that 
                considers your unique goals, challenges, and lifestyle. My mission is to make fitness 
                accessible, enjoyable, and sustainable for everyone I work with.
              </p>
            </div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-12 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">My Training Philosophy</h2>
            <p className="text-xl text-gray-600">
              Three core principles that guide every training session
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center text-white mb-6 mx-auto">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Personalization First</h3>
              <p className="text-gray-600">
                Every program is tailored to your specific goals, fitness level, and lifestyle. 
                No cookie-cutter approaches here.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center text-white mb-6 mx-auto">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Sustainable Habits</h3>
              <p className="text-gray-600">
                Focus on building lasting habits rather than quick fixes. Real transformation 
                takes time and consistency.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center text-white mb-6 mx-auto">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Supportive Environment</h3>
              <p className="text-gray-600">
                Creating a judgment-free space where you feel comfortable challenging yourself 
                and celebrating victories.
              </p>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Certifications & Education</h2>
            <p className="text-xl text-gray-600">
              Continuous learning to provide you with the best possible guidance
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center space-x-3 bg-white p-6 rounded-lg shadow-md">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="bg-gray-900 text-white rounded-3xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Results That Speak</h2>
            <p className="text-xl text-gray-300">
              Success stories from clients who trusted the process
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-orange-400 mb-2">500+</div>
              <div className="text-gray-300 font-medium">Clients Transformed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">2,500+</div>
              <div className="text-gray-300 font-medium">Pounds Lost Collectively</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">95%</div>
              <div className="text-gray-300 font-medium">Client Retention Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;