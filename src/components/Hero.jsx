import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, Heart, Share2 } from 'lucide-react';

const Hero = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [progress, setProgress] = useState(0);
  const [likes, setLikes] = useState(2100000);
  const [isLiked, setIsLiked] = useState(false);

  const featuredTracks = [
    { 
      title: "Twendetupate", 
      duration: "3:24", 
      color: "from-purple-500 to-pink-500",
      plays: "2.1M"
    },
    { 
      title: "Wampisa", 
      duration: "3:45", 
      color: "from-blue-500 to-purple-500",
      plays: "1.8M"
    },
    { 
      title: "Tupaate", 
      duration: "4:12", 
      color: "from-pink-500 to-red-500",
      plays: "1.5M"
    }
  ];

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setCurrentTrack(current => (current + 1) % featuredTracks.length);
            return 0;
          }
          return prev + 0.5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, featuredTracks.length]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  const scrollToMusic = () => {
    document.getElementById('music')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-pink-600/10 to-red-600/10 rounded-full blur-2xl animate-bounce"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Artist Image */}
          <div className="mb-8 relative inline-block">
            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 p-1 animate-spin-slow">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-900 to-black flex items-center justify-center">
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-4xl font-bold text-black">
                  PP
                </div>
              </div>
            </div>
            {/* Pulse Ring */}
            <div className="absolute inset-0 rounded-full bg-purple-400/20 animate-ping"></div>
          </div>

          {/* Title */}
          <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent animate-pulse">
            PIA POUNDS
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-2">
            Ugandan Music Sensation
          </p>
          
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            From the heart of Uganda to the world stage, creating music that moves souls and breaks boundaries
          </p>

          {/* Featured Track Player */}
          <div className="max-w-md mx-auto mb-8 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-center space-x-4 mb-4">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${featuredTracks[currentTrack].color} flex items-center justify-center animate-pulse`}>
                <Volume2 className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-white">{featuredTracks[currentTrack].title}</h3>
                <p className="text-sm text-gray-400">{featuredTracks[currentTrack].plays} plays</p>
              </div>
              <div className="text-sm text-gray-400">{featuredTracks[currentTrack].duration}</div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-700 rounded-full h-1 mb-4">
              <div 
                className={`h-1 rounded-full bg-gradient-to-r ${featuredTracks[currentTrack].color} transition-all duration-100`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
              <button
                onClick={handleLike}
                className={`flex items-center space-x-1 transition-all duration-300 ${
                  isLiked ? 'text-red-400' : 'text-gray-400 hover:text-red-400'
                }`}
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                <span className="text-sm">{likes.toLocaleString()}</span>
              </button>

              <button
                onClick={togglePlay}
                className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                {isPlaying ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-white ml-1" />}
              </button>

              <button className="text-gray-400 hover:text-white transition-colors duration-300">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={scrollToMusic}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-purple-500/25"
            >
              Listen Now
            </button>
            
            <button 
              onClick={() => document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border-2 border-purple-400 text-purple-400 rounded-full font-semibold hover:bg-purple-400 hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              Tour Dates
            </button>
          </div>

          {/* Social Stats */}
          <div className="grid grid-cols-3 gap-8 mt-12 max-w-md mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">5M+</div>
              <div className="text-sm text-gray-400">Monthly Listeners</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">12</div>
              <div className="text-sm text-gray-400">Hit Singles</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">50+</div>
              <div className="text-sm text-gray-400">Live Shows</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-purple-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-purple-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;