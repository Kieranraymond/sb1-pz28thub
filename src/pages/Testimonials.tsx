import React from 'react';
import { Star, ArrowRight, TrendingUp, Heart, Target } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      age: 32,
      location: "New York, NY",
      achievement: "Lost 30 lbs in 4 months",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      quote: "Working with Alex has been life-changing. I went from struggling with basic exercises to completing my first 5K run. The personalized approach and constant support made all the difference. I finally have a sustainable relationship with fitness!",
      results: {
        weightLost: "30 lbs",
        muscleGained: "8 lbs",
        bodyFatReduced: "12%"
      },
      program: "12-Month Transformation Package"
    },
    {
      id: 2,
      name: "Mike Chen",
      age: 28,
      location: "San Francisco, CA",
      achievement: "Gained 15 lbs of muscle",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      quote: "I was a complete beginner when I started. Alex's patient guidance and expert programming helped me build the strength and confidence I never thought I'd have. The nutrition coaching was especially valuable - I learned how to fuel my body properly.",
      results: {
        muscleGained: "15 lbs",
        strengthIncrease: "85%",
        bodyFatReduced: "8%"
      },
      program: "6-Month Muscle Building Program"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      age: 35,
      location: "Austin, TX",
      achievement: "Complete lifestyle transformation",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      quote: "After trying countless diets and workout programs, I finally found something that works. Alex helped me understand that fitness isn't about perfection - it's about consistency and finding what works for YOUR life. I'm stronger and happier than ever.",
      results: {
        weightLost: "25 lbs",
        energyIncrease: "200%",
        confidenceBoost: "Immeasurable"
      },
      program: "Lifestyle Transformation Coaching"
    },
    {
      id: 4,
      name: "David Thompson",
      age: 45,
      location: "Chicago, IL",
      achievement: "Overcame chronic back pain",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      quote: "As someone who spent years dealing with back pain, I was skeptical about starting a fitness program. Alex's corrective exercise approach not only eliminated my pain but made me stronger than I was in my 20s. The attention to proper form and mobility work was exactly what I needed.",
      results: {
        painReduction: "95%",
        mobilityImproved: "150%",
        strengthGained: "40%"
      },
      program: "Corrective Exercise & Strength Training"
    },
    {
      id: 5,
      name: "Jessica Adams",
      age: 29,
      location: "Miami, FL",
      achievement: "Postpartum fitness recovery",
      image: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      quote: "After having my second child, I felt completely disconnected from my body. Alex's postpartum-specific program helped me safely rebuild my strength and confidence. The flexible scheduling and understanding of a busy mom's needs made all the difference.",
      results: {
        coreStrength: "300% improved",
        energyLevels: "Significantly higher",
        selfConfidence: "Restored"
      },
      program: "Postpartum Recovery & Strength"
    },
    {
      id: 6,
      name: "Robert Kim",
      age: 52,
      location: "Seattle, WA",
      achievement: "Reversed pre-diabetes",
      image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      quote: "My doctor told me I was pre-diabetic and needed to make serious lifestyle changes. Alex created a comprehensive program that included both exercise and nutrition guidance. Six months later, my blood work came back completely normal. I literally changed my life trajectory.",
      results: {
        weightLost: "35 lbs",
        bloodSugar: "Normalized",
        medication: "Avoided"
      },
      program: "Medical Fitness Program"
    }
  ];

  const stats = [
    { number: "500+", label: "Lives Transformed", icon: <Heart className="h-6 w-6" /> },
    { number: "2,500+", label: "Pounds Lost Collectively", icon: <TrendingUp className="h-6 w-6" /> },
    { number: "95%", label: "Client Success Rate", icon: <Target className="h-6 w-6" /> },
    { number: "4.9/5", label: "Average Rating", icon: <Star className="h-6 w-6" /> }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Client Success Stories
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real transformations from real people. These stories represent the dedication, 
            hard work, and life-changing results our clients achieve every day.
          </p>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-12 mb-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4 shadow-lg">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="space-y-16">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <div className="flex items-center mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star 
                        key={star} 
                        className={`h-5 w-5 ${
                          star <= testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                        }`} 
                      />
                    ))}
                  </div>
                  
                  <blockquote className="text-lg text-gray-700 italic mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="border-t pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="font-semibold text-gray-900 text-lg">{testimonial.name}</div>
                        <div className="text-gray-600">{testimonial.age} • {testimonial.location}</div>
                        <div className="text-sm text-blue-600 font-medium mt-1">{testimonial.program}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">{testimonial.achievement}</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      {Object.entries(testimonial.results).map(([key, value]) => (
                        <div key={key} className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm font-bold text-blue-600">{value}</div>
                          <div className="text-xs text-gray-600 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="relative">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-96 object-cover rounded-2xl shadow-xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <div className="text-2xl font-bold">{testimonial.achievement}</div>
                    <div className="text-lg">{testimonial.name}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Testimonials Section */}
        <div className="mt-20 bg-gray-900 text-white rounded-3xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Hear Their Stories
            </h2>
            <p className="text-xl text-gray-300">
              Watch our clients share their transformation journeys in their own words
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((video) => (
              <div key={video} className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-colors duration-200 cursor-pointer">
                <div className="bg-gray-700 h-48 rounded-lg mb-4 flex items-center justify-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                    <ArrowRight className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">Sarah's 6-Month Journey</h3>
                <p className="text-gray-400 text-sm">From struggling with confidence to running her first 5K</p>
                <div className="mt-4 text-blue-400 text-sm font-medium">Watch Video →</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join hundreds of clients who have transformed their lives. Your journey to better health starts today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/booking"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 inline-flex items-center justify-center space-x-2"
            >
              <span>Start Your Transformation</span>
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="/services"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 inline-flex items-center justify-center space-x-2"
            >
              <span>View Programs</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;