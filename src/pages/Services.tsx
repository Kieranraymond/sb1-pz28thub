import React from 'react';
import { ProductCard } from '../components/ProductCard';
import { STRIPE_PRODUCTS } from '../stripe-config';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { 
  User, 
  Users, 
  Monitor, 
  Heart, 
  Calendar,
  CheckCircle,
  Star,
  ArrowRight,
  Clock,
  Target,
  Zap
} from 'lucide-react';

const Services = () => {
  const { user } = useAuth();

  const handlePurchase = async (productId: string) => {
    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = '/login';
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/stripe-checkout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId,
          userId: user.id,
          successUrl: `${window.location.origin}/success`,
          cancelUrl: `${window.location.origin}/services`,
        }),
      });

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Error creating checkout session:', error);
    }
  };

  const services = [
    {
      id: 'personal',
      icon: <User className="h-8 w-8" />,
      title: '1-on-1 Personal Training',
      price: '$89',
      duration: 'per session',
      popular: false,
      features: [
        'Personalized workout plans',
        'Real-time form correction',
        'Flexible scheduling',
        'Progress tracking',
        'Nutrition guidance',
        'Goal-specific programming'
      ],
      description: 'Get the full attention of your trainer with completely customized workouts designed specifically for your goals, fitness level, and preferences.',
      color: 'blue'
    },
    {
      id: 'group',
      icon: <Users className="h-8 w-8" />,
      title: 'Small Group Training',
      price: '$39',
      duration: 'per class',
      popular: true,
      features: [
        'Maximum 6 people per class',
        'Motivating group environment',
        'Varied workout styles',
        'Cost-effective training',
        'Social support system',
        'Beginner-friendly'
      ],
      description: 'Experience the energy of group fitness with the attention of personal training. Perfect for motivation and making fitness friends.',
      color: 'green'
    },
    {
      id: 'online',
      icon: <Monitor className="h-8 w-8" />,
      title: 'Online Coaching',
      price: '$199',
      duration: 'per month',
      popular: false,
      features: [
        'Custom workout programs',
        'Detailed video demonstrations',
        'Weekly progress check-ins',
        'Nutrition meal planning',
        'Direct messaging support',
        'Exercise form videos'
      ],
      description: 'Get professional coaching from anywhere in the world. Perfect for busy schedules or those who prefer to work out at home.',
      color: 'purple'
    }
  ];

  const additionalServices = [
    {
      icon: <Heart className="h-6 w-6" />,
      title: 'Nutrition Coaching',
      description: 'Personalized meal planning and nutrition education',
      price: 'From $149/month'
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: 'Body Composition Analysis',
      description: 'Detailed body fat and muscle mass measurements',
      price: '$49 per session'
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Metabolic Testing',
      description: 'Discover your exact caloric needs and metabolic rate',
      price: '$129 per test'
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'Fitness Assessments',
      description: 'Comprehensive fitness evaluation and goal setting',
      price: '$79 per assessment'
    }
  ];

  const packages = [
    {
      title: 'Starter Package',
      sessions: '4 Sessions',
      price: '$320',
      originalPrice: '$356',
      savings: '$36',
      features: ['Perfect for beginners', 'Basic nutrition guidance', 'Progress tracking']
    },
    {
      title: 'Transformation Package',
      sessions: '12 Sessions',
      price: '$960',
      originalPrice: '$1068',
      savings: '$108',
      popular: true,
      features: ['Most popular choice', 'Comprehensive meal plan', 'Bi-weekly check-ins']
    },
    {
      title: 'Elite Package',
      sessions: '24 Sessions',
      price: '$1800',
      originalPrice: '$2136',
      savings: '$336',
      features: ['Maximum results', 'Full nutrition coaching', 'Weekly body composition']
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Training Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect training option for your lifestyle, goals, and budget. 
            All services include personalized attention and proven results.
          </p>
        </div>

        {/* Stripe Products */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Premium Services
            </h2>
            <p className="text-xl text-gray-600">
              Professional training services with secure online booking
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <ProductCard 
              product={STRIPE_PRODUCTS.boxing_session} 
              onPurchase={() => handlePurchase('boxing_session')} 
            />
            <ProductCard 
              product={STRIPE_PRODUCTS.fitness_diet_plan} 
              onPurchase={() => handlePurchase('fitness_diet_plan')} 
            />
          </div>
        </div>

        {/* Main Services */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service) => (
            <div 
              key={service.id}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 ${
                service.popular ? 'ring-2 ring-blue-500 transform scale-105' : ''
              }`}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className={`bg-${service.color}-100 w-16 h-16 rounded-xl flex items-center justify-center text-${service.color}-600 mb-6`}>
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold text-gray-900">{service.price}</span>
                  <span className="text-gray-500 ml-2">{service.duration}</span>
                </div>
              </div>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link
                to="/booking"
                className={`w-full bg-${service.color}-600 hover:bg-${service.color}-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2`}
              >
                <Calendar className="h-5 w-5" />
                <span>Book Now</span>
              </Link>
            </div>
          ))}
        </div>

        {/* Package Deals */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Package Deals
            </h2>
            <p className="text-xl text-gray-600">
              Save money with our multi-session packages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div 
                key={index}
                className={`bg-white rounded-xl shadow-lg p-8 ${
                  pkg.popular ? 'ring-2 ring-blue-500 transform scale-105' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                    Best Value
                  </div>
                )}
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.title}</h3>
                <div className="text-gray-600 mb-4">{pkg.sessions}</div>
                
                <div className="mb-6">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-bold text-blue-600">{pkg.price}</span>
                    <span className="text-gray-400 line-through">{pkg.originalPrice}</span>
                  </div>
                  <div className="text-green-600 font-medium">Save {pkg.savings}</div>
                </div>
                
                <ul className="space-y-2 mb-6">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  to="/booking"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors duration-200 text-center block"
                >
                  Choose Package
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Services */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Additional Services
            </h2>
            <p className="text-xl text-gray-600">
              Complementary services to enhance your fitness journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="bg-gray-100 w-12 h-12 rounded-lg flex items-center justify-center text-gray-600 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                <div className="text-blue-600 font-semibold">{service.price}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-12 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Your journey to better health in four simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Free Consultation</h3>
              <p className="text-gray-600 text-sm">
                We discuss your goals, assess your current fitness level, and determine the best approach.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Custom Plan</h3>
              <p className="text-gray-600 text-sm">
                I create a personalized workout and nutrition plan tailored specifically to you.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Start Training</h3>
              <p className="text-gray-600 text-sm">
                Begin your transformation with expert guidance and constant support.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Track Progress</h3>
              <p className="text-gray-600 text-sm">
                Monitor your improvements and adjust the plan as you reach new milestones.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gray-900 text-white rounded-3xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Book your free consultation today and take the first step towards achieving your fitness goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/booking"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 inline-flex items-center justify-center space-x-2"
            >
              <Calendar className="h-5 w-5" />
              <span>Book Free Consultation</span>
            </Link>
            <Link
              to="/testimonials"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 inline-flex items-center justify-center space-x-2"
            >
              <span>See Success Stories</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;