import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Heart, Download, Share2, MoreHorizontal } from 'lucide-react';

const Music = () => {
  const [currentlyPlaying, setCurrentlyPlaying] = useState(null);
  const [likedTracks, setLikedTracks] = useState(new Set());
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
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

  const songs = [
    {
      id: 1,
      title: "Twendetupate",
      artist: "Pia Pounds",
      album: "Breakthrough",
      duration: "3:24",
      plays: "2,100,000",
      releaseDate: "2023",
      genre: "Afrobeat",
      cover: "bg-gradient-to-br from-purple-500 to-pink-500",
      featured: true
    },
    {
      id: 2,
      title: "Wampisa",
      artist: "Pia Pounds",
      album: "Rising Star",
      duration: "3:45",
      plays: "1,800,000",
      releaseDate: "2023",
      genre: "Afropop",
      cover: "bg-gradient-to-br from-blue-500 to-purple-500",
      featured: true
    },
    {
      id: 3,
      title: "Tupaate",
      artist: "Pia Pounds",
      album: "Rising Star",
      duration: "4:12",
      plays: "1,500,000",
      releaseDate: "2022",
      genre: "Afrobeat",
      cover: "bg-gradient-to-br from-pink-500 to-red-500",
      featured: false
    },
    {
      id: 4,
      title: "Bankuza",
      artist: "Pia Pounds",
      album: "Debut",
      duration: "3:18",
      plays: "1,200,000",
      releaseDate: "2022",
      genre: "Dancehall",
      cover: "bg-gradient-to-br from-green-500 to-teal-500",
      featured: false
    },
    {
      id: 5,
      title: "Omwooyo",
      artist: "Pia Pounds",
      album: "Breakthrough",
      duration: "3:55",
      plays: "980,000",
      releaseDate: "2023",
      genre: "RnB",
      cover: "bg-gradient-to-br from-orange-500 to-yellow-500",
      featured: false
    },
    {
      id: 6,
      title: "Kyoyina Omanya",
      artist: "Pia Pounds",
      album: "Debut",
      duration: "4:03",
      plays: "750,000",
      releaseDate: "2021",
      genre: "Afrobeat",
      cover: "bg-gradient-to-br from-indigo-500 to-purple-500",
      featured: false
    }
  ];

  const albums = [
    {
      title: "Breakthrough",
      year: "2023",
      tracks: 8,
      cover: "bg-gradient-to-br from-purple-600 to-pink-600",
      description: "Latest album featuring chart-topping hits"
    },
    {
      title: "Rising Star",
      year: "2022",
      tracks: 6,
      cover: "bg-gradient-to-br from-blue-600 to-purple-600",
      description: "The album that launched her to stardom"
    },
    {
      title: "Debut",
      year: "2021",
      tracks: 5,
      cover: "bg-gradient-to-br from-green-600 to-teal-600",
      description: "Where it all began - her debut collection"
    }
  ];

  const filters = [
    { id: 'all', label: 'All Songs' },
    { id: 'featured', label: 'Featured' },
    { id: 'afrobeat', label: 'Afrobeat' },
    { id: 'afropop', label: 'Afropop' },
    { id: 'rnb', label: 'R&B' }
  ];

  const togglePlay = (songId) => {
    setCurrentlyPlaying(currentlyPlaying === songId ? null : songId);
  };

  const toggleLike = (songId) => {
    setLikedTracks(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(songId)) {
        newLiked.delete(songId);
      } else {
        newLiked.add(songId);
      }
      return newLiked;
    });
  };

  const filteredSongs = songs.filter(song => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'featured') return song.featured;
    return song.genre.toLowerCase() === activeFilter;
  });

  return (
    <section id="music" className="py-20 relative overflow-hidden" ref={sectionRef}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-20 w-80 h-80 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Music
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover the sounds that have captivated millions across East Africa and beyond
            </p>
          </div>

          {/* Albums Section */}
          <div className={`mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h3 className="text-3xl font-semibold text-white mb-8 text-center">Albums</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {albums.map((album, index) => (
                <div
                  key={index}
                  className="group cursor-pointer transform transition-all duration-500 hover:scale-105"
                >
                  <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className={`w-full h-48 rounded-2xl ${album.cover} mb-6 relative overflow-hidden group-hover:shadow-2xl transition-shadow duration-300`}>
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Play className="w-12 h-12 text-white" />
                      </div>
                      <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-sm text-white">
                        {album.tracks} tracks
                      </div>
                    </div>
                    <h4 className="text-xl font-semibold text-white mb-2">{album.title}</h4>
                    <p className="text-gray-400 mb-2">{album.year}</p>
                    <p className="text-gray-500 text-sm">{album.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Songs Section */}
          <div className={`transition-all duration-1000 delay-400 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
              <h3 className="text-3xl font-semibold text-white mb-4 md:mb-0">Top Tracks</h3>
              
              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeFilter === filter.id
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Songs List */}
            <div className="space-y-4">
              {filteredSongs.map((song, index) => (
                <div
                  key={song.id}
                  className={`group bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:border-white/20 transition-all duration-300 hover:bg-white/10 ${
                    currentlyPlaying === song.id ? 'bg-purple-500/10 border-purple-500/30' : ''
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    {/* Album Cover */}
                    <div className="relative">
                      <div className={`w-16 h-16 rounded-xl ${song.cover} flex items-center justify-center cursor-pointer group-hover:shadow-lg transition-shadow duration-300`}>
                        <button
                          onClick={() => togglePlay(song.id)}
                          className="text-white hover:scale-110 transition-transform duration-200"
                        >
                          {currentlyPlaying === song.id ? (
                            <Pause className="w-6 h-6" />
                          ) : (
                            <Play className="w-6 h-6" />
                          )}
                        </button>
                      </div>
                      {currentlyPlaying === song.id && (
                        <div className="absolute inset-0 rounded-xl bg-white/20 animate-pulse"></div>
                      )}
                    </div>

                    {/* Song Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-semibold truncate group-hover:text-purple-300 transition-colors duration-200">
                        {song.title}
                      </h4>
                      <p className="text-gray-400 text-sm truncate">
                        {song.artist} • {song.album}
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-xs text-gray-500">{song.genre}</span>
                        <span className="text-xs text-gray-500">{song.plays} plays</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={() => toggleLike(song.id)}
                        className={`p-2 rounded-full transition-colors duration-200 ${
                          likedTracks.has(song.id)
                            ? 'text-red-400 hover:text-red-300'
                            : 'text-gray-400 hover:text-red-400'
                        }`}
                      >
                        <Heart className={`w-5 h-5 ${likedTracks.has(song.id) ? 'fill-current' : ''}`} />
                      </button>
                      <button className="p-2 rounded-full text-gray-400 hover:text-white transition-colors duration-200">
                        <Download className="w-5 h-5" />
                      </button>
                      <button className="p-2 rounded-full text-gray-400 hover:text-white transition-colors duration-200">
                        <Share2 className="w-5 h-5" />
                      </button>
                      <button className="p-2 rounded-full text-gray-400 hover:text-white transition-colors duration-200">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Duration */}
                    <div className="text-gray-400 text-sm font-mono">
                      {song.duration}
                    </div>
                  </div>

                  {/* Progress Bar (shown when playing) */}
                  {currentlyPlaying === song.id && (
                    <div className="mt-4">
                      <div className="w-full bg-gray-700 rounded-full h-1">
                        <div className="h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse" style={{ width: '35%' }}></div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Streaming Platforms */}
          <div className={`mt-16 text-center transition-all duration-1000 delay-600 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h3 className="text-2xl font-semibold text-white mb-8">Listen on Your Favorite Platform</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['Spotify', 'Apple Music', 'YouTube Music', 'Deezer', 'Tidal'].map((platform) => (
                <button
                  key={platform}
                  className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:scale-105"
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Music;