import React, { useState, useEffect, useRef } from 'react';
import { Award, Music, Users, Globe } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const achievements = [
    {
      icon: Award,
      title: "Music Awards",
      value: "15+",
      description: "Recognition for outstanding contributions to East African music",
      color: "from-yellow-400 to-orange-500"
    },
    {
      icon: Music,
      title: "Chart Toppers",
      value: "8",
      description: "Number one hits across Uganda and East Africa",
      color: "from-purple-400 to-pink-500"
    },
    {
      icon: Users,
      title: "Fan Base",
      value: "5M+",
      description: "Dedicated fans across social media platforms",
      color: "from-blue-400 to-cyan-500"
    },
    {
      icon: Globe,
      title: "Countries",
      value: "25+",
      description: "Countries where music is actively played",
      color: "from-green-400 to-emerald-500"
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden" ref={sectionRef}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              About Pia
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A trailblazing artist from Uganda, breaking barriers and creating music that resonates across cultures
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Story Content */}
            <div className={`space-y-8 transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
            }`}>
              <div className="prose prose-invert max-w-none">
                <h3 className="text-3xl font-semibold text-white mb-4">The Journey</h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  Born and raised in Uganda, Pia Pounds discovered her passion for music at an early age. 
                  Her unique blend of Afrobeat, contemporary pop, and traditional Ugandan sounds has 
                  captivated audiences both locally and internationally.
                </p>
                
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  With her breakout hit "Twendetupate," she quickly rose to prominence in the East African 
                  music scene. Her authentic storytelling and powerful vocals have earned her a dedicated 
                  fanbase and critical acclaim.
                </p>

                <h3 className="text-3xl font-semibold text-white mb-4">Musical Style</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Pia's music is a celebration of African culture fused with modern production techniques. 
                  She seamlessly blends multiple languages and musical styles, creating a sound that is 
                  uniquely her own while remaining accessible to global audiences.
                </p>
              </div>

              {/* Quote */}
              <div className="relative">
                <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                  <div className="text-6xl text-purple-400/30 font-serif absolute top-2 left-4">"</div>
                  <blockquote className="text-xl text-white italic relative z-10 pl-8">
                    Music is the universal language that connects hearts across all boundaries. 
                    Through my songs, I want to share the beauty of Uganda with the world.
                  </blockquote>
                  <cite className="text-purple-400 font-semibold mt-4 block text-right">— Pia Pounds</cite>
                </div>
              </div>
            </div>

            {/* Achievements Grid */}
            <div className={`transition-all duration-1000 delay-500 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
            }`}>
              <h3 className="text-3xl font-semibold text-white mb-8 text-center">Achievements</h3>
              
              <div className="grid grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`relative group cursor-pointer transition-all duration-500 ${
                      activeCard === index ? 'scale-105' : 'hover:scale-105'
                    }`}
                    onMouseEnter={() => setActiveCard(index)}
                    onMouseLeave={() => setActiveCard(null)}
                  >
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
                      {/* Icon */}
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${achievement.color} flex items-center justify-center mb-4 transform transition-transform duration-300 ${
                        activeCard === index ? 'rotate-12' : 'group-hover:rotate-6'
                      }`}>
                        <achievement.icon className="w-8 h-8 text-white" />
                      </div>

                      {/* Content */}
                      <div className="space-y-3">
                        <h4 className="text-lg font-semibold text-white">{achievement.title}</h4>
                        <div className={`text-3xl font-bold bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent`}>
                          {achievement.value}
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed">
                          {achievement.description}
                        </p>
                      </div>

                      {/* Glow Effect */}
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-xl`}></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Info */}
              <div className="mt-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-white/10">
                <h4 className="text-xl font-semibold text-white mb-4">Latest Milestone</h4>
                <p className="text-gray-300">
                  Recently surpassed 5 million monthly listeners across all streaming platforms, 
                  making her one of the most-streamed Ugandan artists globally.
                </p>
                <div className="flex items-center mt-4 space-x-4">
                  <div className="flex-1 bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-400 to-pink-400 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  <span className="text-sm text-gray-400">85% to next milestone</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
