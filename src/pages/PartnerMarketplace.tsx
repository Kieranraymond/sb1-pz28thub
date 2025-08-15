import React, { useState } from 'react';
import { 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Award, 
  Clock, 
  DollarSign,
  Filter,
  Search,
  Heart,
  MessageCircle,
  ExternalLink,
  ChevronDown,
  Users,
  Calendar,
  CheckCircle
} from 'lucide-react';

const PartnerMarketplace = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState(null);

  const categories = [
    { id: 'all', name: 'All Partners', count: 24 },
    { id: 'nutrition', name: 'Nutritionists', count: 8 },
    { id: 'massage', name: 'Massage Therapy', count: 6 },
    { id: 'supplements', name: 'Supplements', count: 4 },
    { id: 'mental', name: 'Mental Health', count: 3 },
    { id: 'recovery', name: 'Recovery', count: 3 }
  ];

  const partners = [
    {
      id: 1,
      name: "Dr. Sarah Mitchell",
      title: "Registered Dietitian",
      category: "nutrition",
      image: "https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.9,
      reviews: 127,
      location: "Downtown Clinic",
      distance: "0.5 miles",
      specialties: ["Weight Management", "Sports Nutrition", "Meal Planning"],
      price: "$150/session",
      availability: "Available Today",
      description: "Certified sports nutritionist with 10+ years experience helping athletes and fitness enthusiasts optimize their performance through personalized nutrition plans.",
      credentials: ["RD", "CSSD", "MS Nutrition"],
      experience: "10+ years",
      languages: ["English", "Spanish"],
      featured: true,
      verified: true
    },
    {
      id: 2,
      name: "Marcus Johnson",
      title: "Licensed Massage Therapist",
      category: "massage",
      image: "https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.8,
      reviews: 89,
      location: "Wellness Center",
      distance: "1.2 miles",
      specialties: ["Deep Tissue", "Sports Massage", "Recovery"],
      price: "$120/hour",
      availability: "Available Tomorrow",
      description: "Specializing in sports massage and injury recovery. Worked with professional athletes and fitness enthusiasts to enhance performance and speed recovery.",
      credentials: ["LMT", "NCTMB"],
      experience: "8 years",
      languages: ["English"],
      featured: false,
      verified: true
    },
    {
      id: 3,
      name: "Peak Performance Supplements",
      title: "Premium Supplement Store",
      category: "supplements",
      image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.7,
      reviews: 203,
      location: "Online & Retail",
      distance: "Local delivery",
      specialties: ["Protein", "Pre-workout", "Recovery"],
      price: "20% discount",
      availability: "Always Available",
      description: "High-quality supplements for serious athletes. All products are third-party tested and come with satisfaction guarantee.",
      credentials: ["FDA Approved", "GMP Certified"],
      experience: "15+ years",
      languages: ["English"],
      featured: true,
      verified: true
    },
    {
      id: 4,
      name: "Dr. Amanda Chen",
      title: "Sports Psychologist",
      category: "mental",
      image: "https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.9,
      reviews: 67,
      location: "Virtual Sessions",
      distance: "Online",
      specialties: ["Performance Anxiety", "Motivation", "Goal Setting"],
      price: "$180/session",
      availability: "Next Week",
      description: "Helping athletes and fitness enthusiasts overcome mental barriers and achieve peak performance through evidence-based psychological techniques.",
      credentials: ["PhD Psychology", "AASP Certified"],
      experience: "12 years",
      languages: ["English", "Mandarin"],
      featured: false,
      verified: true
    },
    {
      id: 5,
      name: "CryoRecovery Plus",
      title: "Recovery & Wellness Center",
      category: "recovery",
      image: "https://images.pexels.com/photos/3757954/pexels-photo-3757954.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.6,
      reviews: 134,
      location: "Recovery Center",
      distance: "2.1 miles",
      specialties: ["Cryotherapy", "Infrared Sauna", "Compression"],
      price: "$80/session",
      availability: "Available Today",
      description: "State-of-the-art recovery treatments including cryotherapy, infrared sauna, and NormaTec compression therapy.",
      credentials: ["Licensed Facility", "Trained Staff"],
      experience: "5 years",
      languages: ["English"],
      featured: false,
      verified: true
    },
    {
      id: 6,
      name: "Lisa Rodriguez, RDN",
      title: "Clinical Nutritionist",
      category: "nutrition",
      image: "https://images.pexels.com/photos/5327647/pexels-photo-5327647.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.8,
      reviews: 156,
      location: "Health Center",
      distance: "0.8 miles",
      specialties: ["Diabetes Management", "Heart Health", "Weight Loss"],
      price: "$140/session",
      availability: "Available This Week",
      description: "Clinical nutritionist specializing in medical nutrition therapy and chronic disease management through personalized dietary interventions.",
      credentials: ["RDN", "CDE", "MS Clinical Nutrition"],
      experience: "7 years",
      languages: ["English", "Spanish"],
      featured: false,
      verified: true
    }
  ];

  const filteredPartners = partners.filter(partner => {
    const matchesCategory = selectedCategory === 'all' || partner.category === selectedCategory;
    const matchesSearch = partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         partner.specialties.some(specialty => 
                           specialty.toLowerCase().includes(searchTerm.toLowerCase())
                         );
    return matchesCategory && matchesSearch;
  });

  const featuredPartners = partners.filter(partner => partner.featured);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Partner
            <span className="text-blue-600"> Marketplace</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Connect with our network of certified health and wellness professionals 
            to complement your fitness journey with expert nutrition, recovery, and mental health support.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, specialty, or service..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Partners */}
      {selectedCategory === 'all' && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Partners</h2>
              <p className="text-xl text-gray-600">
                Top-rated professionals in our network
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPartners.map((partner) => (
                <div key={partner.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border-2 border-yellow-200">
                  <div className="relative">
                    <img
                      src={partner.image}
                      alt={partner.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </div>
                    <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg">
                      <Heart className="h-5 w-5 text-gray-400 hover:text-red-500 cursor-pointer transition-colors" />
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{partner.name}</h3>
                      {partner.verified && (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      )}
                    </div>
                    <p className="text-gray-600 mb-4">{partner.title}</p>
                    
                    <div className="flex items-center mb-4">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(partner.rating) 
                                ? 'text-yellow-400 fill-current' 
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 ml-2">
                        {partner.rating} ({partner.reviews} reviews)
                      </span>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {partner.location} • {partner.distance}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <DollarSign className="h-4 w-4 mr-2" />
                        {partner.price}
                      </div>
                      <div className="flex items-center text-sm text-green-600">
                        <Clock className="h-4 w-4 mr-2" />
                        {partner.availability}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {partner.specialties.slice(0, 3).map((specialty, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                        Book Now
                      </button>
                      <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-lg transition-colors">
                        <MessageCircle className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Partners */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory === 'all' ? 'All Partners' : categories.find(c => c.id === selectedCategory)?.name}
              <span className="text-gray-500 font-normal ml-2">({filteredPartners.length} results)</span>
            </h2>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
            >
              <Filter className="h-5 w-5" />
              <span>Filters</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600">
                    <option>Any Price</option>
                    <option>Under $100</option>
                    <option>$100 - $150</option>
                    <option>$150 - $200</option>
                    <option>Over $200</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600">
                    <option>Any Time</option>
                    <option>Available Today</option>
                    <option>Available This Week</option>
                    <option>Available Next Week</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600">
                    <option>Any Rating</option>
                    <option>4.5+ Stars</option>
                    <option>4.0+ Stars</option>
                    <option>3.5+ Stars</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Distance</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600">
                    <option>Any Distance</option>
                    <option>Within 1 mile</option>
                    <option>Within 5 miles</option>
                    <option>Within 10 miles</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Partners Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPartners.map((partner) => (
              <div key={partner.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={partner.image}
                    alt={partner.name}
                    className="w-full h-48 object-cover"
                  />
                  {partner.featured && (
                    <div className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg">
                    <Heart className="h-5 w-5 text-gray-400 hover:text-red-500 cursor-pointer transition-colors" />
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{partner.name}</h3>
                    {partner.verified && (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    )}
                  </div>
                  <p className="text-gray-600 mb-4">{partner.title}</p>
                  
                  <div className="flex items-center mb-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(partner.rating) 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">
                      {partner.rating} ({partner.reviews} reviews)
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      {partner.location} • {partner.distance}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <DollarSign className="h-4 w-4 mr-2" />
                      {partner.price}
                    </div>
                    <div className="flex items-center text-sm text-green-600">
                      <Clock className="h-4 w-4 mr-2" />
                      {partner.availability}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {partner.specialties.slice(0, 3).map((specialty, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {partner.description}
                  </p>
                  
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                      Book Now
                    </button>
                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-lg transition-colors">
                      <MessageCircle className="h-5 w-5" />
                    </button>
                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-lg transition-colors">
                      <ExternalLink className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Load More Partners
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Partner Network?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              All partners are carefully vetted and selected to complement your fitness journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Verified Professionals</h3>
              <p className="text-gray-600">
                All partners are licensed, certified, and thoroughly vetted for quality and reliability.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Integrated Care</h3>
              <p className="text-gray-600">
                Seamless coordination between your trainer and partner professionals for optimal results.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Special Rates</h3>
              <p className="text-gray-600">
                Exclusive discounts and packages available through our partner network.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Expand Your Wellness Team?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Connect with certified professionals who share our commitment to your health and fitness success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-200">
              Browse All Partners
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200">
              Become a Partner
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PartnerMarketplace;