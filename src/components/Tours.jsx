import React, { useState, useEffect, useRef } from 'react';
import { Calendar, MapPin, Clock, Ticket, ExternalLink, Star } from 'lucide-react';

const Tours = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const upcomingShows = [
    {
      id: 1,
      date: "2024-03-15",
      title: "Breakthrough Tour - Kampala",
      venue: "Kololo Airstrip",
      city: "Kampala",
      country: "Uganda",
      time: "8:00 PM",
      ticketsAvailable: true,
      soldOut: false,
      featured: true,
      price: "UGX 50,000",
      capacity: "15,000",
      description: "The biggest show of the year featuring special guests",
      image: "bg-gradient-to-br from-purple-600 to-pink-600"
    },
    {
      id: 2,
      date: "2024-03-22",
      title: "East Africa Music Festival",
      venue: "Uhuru Gardens",
      city: "Nairobi",
      country: "Kenya",
      time: "7:30 PM",
      ticketsAvailable: true,
      soldOut: false,
      featured: false,
      price: "KSH 3,500",
      capacity: "8,000",
      description: "Multi-artist festival celebrating East African music",
      image: "bg-gradient-to-br from-blue-600 to-purple-600"
    },
    {
      id: 3,
      date: "2024-04-05",
      title: "Pia Pounds Live",
      venue: "National Theatre",
      city: "Dar es Salaam",
      country: "Tanzania",
      time: "8:30 PM",
      ticketsAvailable: true,
      soldOut: true,
      featured: false,
      price: "TSH 25,000",
      capacity: "2,500",
      description: "Intimate acoustic performance",
      image: "bg-gradient-to-br from-green-600 to-teal-600"
    },
    {
      id: 4,
      date: "2024-04-18",
      title: "Spring Concert Series",
      venue: "BK Arena",
      city: "Kigali",
      country: "Rwanda",
      time: "7:00 PM",
      ticketsAvailable: true,
      soldOut: false,
      featured: false,
      price: "RWF 15,000",
      capacity: "10,000",
      description: "Part of the annual spring concert series",
      image: "bg-gradient-to-br from-orange-600 to-yellow-600"
    },
    {
      id: 5,
      date: "2024-05-10",
      title: "Afrobeat Night",
      venue: "Speke Resort Munyonyo",
      city: "Kampala",
      country: "Uganda",
      time: "9:00 PM",
      ticketsAvailable: false,
      soldOut: false,
      featured: false,
      price: "UGX 75,000",
      capacity: "3,000",
      description: "Exclusive lakeside performance",
      image: "bg-gradient-to-br from-indigo-600 to-purple-600"
    }
  ];

  const pastHighlights = [
    {
      title: "Kampala Music Festival 2023",
      attendance: "20,000+",
      rating: 4.9,
      highlight: "Highest-rated performance of the festival"
    },
    {
      title: "East African Awards Show",
      attendance: "5,000",
      rating: 4.8,
      highlight: "Standing ovation performance"
    },
    {
      title: "New Year's Eve Concert",
      attendance: "12,000",
      rating: 4.9,
      highlight: "Most memorable NYE show in Kampala"
    }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  const isUpcoming = (dateString) => {
    const showDate = new Date(dateString);
    const today = new Date();
    return showDate >= today;
  };

  return (
    <section id="tours" className="py-20 relative overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900" ref={sectionRef}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Tour Dates
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Join me on stage for unforgettable nights of music, energy, and connection across East Africa
            </p>
          </div>

          {/* Upcoming Shows */}
          <div className={`mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h3 className="text-3xl font-semibold text-white mb-8">Upcoming Shows</h3>
            
            <div className="space-y-6">
              {upcomingShows.filter(show => isUpcoming(show.date)).map((show, index) => (
                <div
                  key={show.id}
                  className={`group bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden ${
                    show.featured ? 'ring-2 ring-purple-500/50' : ''
                  } ${selectedDate === show.id ? 'scale-[1.02] bg-white/10' : 'hover:scale-[1.01]'}`}
                  onClick={() => setSelectedDate(selectedDate === show.id ? null : show.id)}
                >
                  <div className="p-6 cursor-pointer">
                    <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
                      {/* Date & Status */}
                      <div className="flex-shrink-0">
                        <div className={`w-24 h-24 rounded-2xl ${show.image} flex flex-col items-center justify-center text-white relative overflow-hidden`}>
                          <div className="text-xs font-medium mb-1">
                            {new Date(show.date).toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}
                          </div>
                          <div className="text-2xl font-bold">
                            {new Date(show.date).getDate()}
                          </div>
                        </div>
                        {show.featured && (
                          <div className="mt-2 text-center">
                            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-2 py-1 rounded-full text-xs font-semibold">
                              FEATURED
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Event Details */}
                      <div className="flex-grow min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="min-w-0">
                            <h4 className="text-2xl font-bold text-white mb-2 truncate">{show.title}</h4>
                            <div className="flex flex-wrap items-center gap-4 text-gray-300 mb-2">
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span className="text-sm">{show.venue}, {show.city}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span className="text-sm">{show.time}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Ticket className="w-4 h-4" />
                                <span className="text-sm">{show.capacity} capacity</span>
                              </div>
                            </div>
                            <p className="text-gray-400 text-sm">{show.description}</p>
                          </div>

                          {/* Ticket Info */}
                          <div className="flex-shrink-0 text-right">
                            <div className="text-2xl font-bold text-white mb-2">{show.price}</div>
                            {show.soldOut ? (
                              <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                                SOLD OUT
                              </span>
                            ) : show.ticketsAvailable ? (
                              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 text-sm font-semibold flex items-center gap-2">
                                Get Tickets
                                <ExternalLink className="w-4 h-4" />
                              </button>
                            ) : (
                              <span className="bg-gray-600 text-white px-4 py-2 rounded-full text-sm">
                                Coming Soon
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {selectedDate === show.id && (
                      <div className="mt-6 pt-6 border-t border-white/10 animate-fadeIn">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h5 className="text-white font-semibold mb-3">Event Details</h5>
                            <div className="space-y-2 text-gray-300 text-sm">
                              <div className="flex justify-between">
                                <span>Date:</span>
                                <span>{formatDate(show.date)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Doors Open:</span>
                                <span>7:00 PM</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Show Starts:</span>
                                <span>{show.time}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Expected End:</span>
                                <span>11:30 PM</span>
                              </div>
                            </div>
                          </div>
                          <div>
                            <h5 className="text-white font-semibold mb-3">Venue Information</h5>
                            <div className="space-y-2 text-gray-300 text-sm">
                              <div className="flex justify-between">
                                <span>Location:</span>
                                <span>{show.city}, {show.country}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Capacity:</span>
                                <span>{show.capacity}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Parking:</span>
                                <span>Available</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Age Limit:</span>
                                <span>18+</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Past Highlights */}
          <div className={`mb-16 transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h3 className="text-3xl font-semibold text-white mb-8">Recent Highlights</h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {pastHighlights.map((highlight, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 text-yellow-400" />
                      <span className="text-yellow-400 font-semibold">{highlight.rating}</span>
                    </div>
                    <span className="text-purple-400 font-semibold">{highlight.attendance}</span>
                  </div>
                  
                  <h4 className="text-white font-semibold mb-3 group-hover:text-purple-400 transition-colors duration-300">
                    {highlight.title}
                  </h4>
                  
                  <p className="text-gray-300 text-sm italic">"{highlight.highlight}"</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tour Statistics */}
          <div className={`mt-16 transition-all duration-1000 delay-400 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h3 className="text-3xl font-semibold text-white mb-8 text-center">Tour by Numbers</h3>
            
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { label: "Countries Toured", value: "15+", icon: "🌍" },
                { label: "Total Attendees", value: "500K+", icon: "👥" },
                { label: "Shows Performed", value: "85", icon: "🎤" },
                { label: "Average Rating", value: "4.9", icon: "⭐" }
              ].map((stat, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 text-center group hover:bg-white/10 transition-all duration-300">
                  <div className="text-3xl mb-3">{stat.icon}</div>
                  <div className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-300">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className={`mt-16 text-center transition-all duration-1000 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="max-w-2xl mx-auto bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-md rounded-3xl p-8 border border-white/10">
              <h3 className="text-2xl font-semibold text-white mb-4">Never Miss a Show</h3>
              <p className="text-gray-300 mb-6">
                Be the first to know about new tour dates, exclusive presales, and special events
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
              
              <p className="text-xs text-gray-400 mt-4">
                No spam, just the good stuff. Unsubscribe anytime.
              </p>
            </div>
          </div>

          {/* Fan Reviews */}
          <div className={`mt-16 transition-all duration-1000 delay-600 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h3 className="text-3xl font-semibold text-white mb-8 text-center">What Fans Say</h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "Sarah M.",
                  location: "Kampala",
                  review: "Best concert I've ever been to! The energy was incredible and Pia's voice is even better live.",
                  rating: 5,
                  avatar: "SM"
                },
                {
                  name: "David K.",
                  location: "Nairobi", 
                  review: "Amazing performance! The crowd was electric and every song was a hit. Can't wait for the next show.",
                  rating: 5,
                  avatar: "DK"
                },
                {
                  name: "Grace A.",
                  location: "Dar es Salaam",
                  review: "Pia is a true artist! Her stage presence and connection with the audience is unmatched.",
                  rating: 5,
                  avatar: "GA"
                }
              ].map((review, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 group">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-4">
                      {review.avatar}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold group-hover:text-purple-400 transition-colors duration-300">{review.name}</h4>
                      <p className="text-gray-400 text-sm">{review.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-gray-300 italic">"{review.review}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Tours;