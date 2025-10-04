import React, { useState, useEffect, useRef } from 'react';
import { Users, Award, Globe, Heart, Crown, Sparkles, Target, Zap } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, label: 'Events Organized', value: '500+', color: 'from-royal-500 to-royal-600' },
    { icon: Award, label: 'Years Experience', value: '5+', color: 'from-gold-500 to-gold-600' },
    { icon: Globe, label: 'Cities Worldwide', value: '25+', color: 'from-royal-600 to-midnight-700' },
    { icon: Heart, label: 'Happy Attendees', value: '100K+', color: 'from-gold-400 to-gold-500' }
  ];
// Counter Component
const Counter = ({ value }: { value: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [started, setStarted] = useState(false); // 👈 NEW

  // Split number + suffix (e.g. "100K+" -> 100 + "K+")
  const match = value.match(/^(\d+)([a-zA-Z+K]*)$/);
  const target = match ? parseInt(match[1]) : 0;
  const suffix = match ? match[2] : '';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible && !started) {   // 👈 only run once
      setStarted(true);            // 👈 mark as started
      let start = 0;
      const step = Math.ceil(target / 100); // smoother steps
      const timer = setInterval(() => {
        start += step;
        if (start >= target) {
          start = target;
          clearInterval(timer);
        }
        setCount(start);
      }, 20);
    }
  }, [isVisible, target, started]);

  return (
    <div ref={ref}>
      {count}
      {suffix}
    </div>
  );
};

  const features = [
    {
      icon: Crown,
      title: 'Curated Experiences',
      description: 'We handpick every event to ensure quality, uniqueness, and unforgettable memories.',
      image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400&h=300',
      gradient: 'from-royal-500 to-royal-600'
    },
    {
      icon: Target,
      title: 'Expert Planning',
      description: 'Our experienced team manages every detail so you can focus on enjoying the moment.',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=400&h=300',
      gradient: 'from-gold-500 to-gold-600'
    },
    {
      icon: Zap,
      title: 'Community Focused',
      description: 'Building connections and bringing people together through shared experiences and interests.',
      image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=400&h=300',
      gradient: 'from-midnight-600 to-midnight-700'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white via-royal-50/30 to-gold-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Crown className="h-8 w-8 text-royal-600" />
            <h2 className="text-5xl font-bold bg-gradient-to-r from-royal-600 via-royal-700 to-midnight-800 bg-clip-text text-transparent">
              About Festivity Hub
            </h2>
            <Sparkles className="h-8 w-8 text-gold-500" />
          </div>
          <p className="text-xl text-midnight-600 max-w-4xl mx-auto leading-relaxed">
            We're passionate about creating memorable experiences that bring people together. 
            From intimate workshops to large-scale festivals, we make every event extraordinary.
          </p>
        </div>

        {/* Stats Section */}
        <div className="mb-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className={`bg-gradient-to-r ${stat.color} rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110`}>
                  <stat.icon className="h-10 w-10 text-white" />
                </div>
<div className="text-4xl font-bold text-midnight-900 mb-2 group-hover:text-royal-600 transition-colors duration-300">
  <Counter value={stat.value} />
</div>
                <div className="text-midnight-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-8 overflow-hidden rounded-3xl shadow-xl group-hover:shadow-2xl transition-all duration-500">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/60 via-transparent to-transparent" />
                  <div className={`absolute top-6 left-6 bg-gradient-to-r ${feature.gradient} rounded-full w-12 h-12 flex items-center justify-center shadow-lg`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-midnight-900 mb-4 group-hover:text-royal-600 transition-colors duration-300">{feature.title}</h3>
                <p className="text-midnight-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <div className="relative bg-royal-gradient rounded-3xl p-12 lg:p-16 text-center overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-gold-500/10 to-transparent" />
          <div className="relative">
            <div className="flex items-center justify-center space-x-3 mb-8">
              <Heart className="h-8 w-8 text-gold-300" />
              <h3 className="text-4xl font-bold text-white">Our Mission</h3>
              <Heart className="h-8 w-8 text-gold-300" />
            </div>
            <p className="text-xl text-white/95 max-w-5xl mx-auto leading-relaxed mb-10">
            To create extraordinary experiences that inspire, connect, and celebrate the diversity of human interests. 
            We believe that the right event at the right moment can spark new friendships, ignite passions, 
            and create memories that last a lifetime.
          </p>
            <button className="group relative px-10 py-4 bg-white text-royal-600 font-bold rounded-xl hover:bg-gold-50 transition-all duration-300 transform hover:scale-105 shadow-xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-gold-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-center space-x-2">
                <Crown className="h-5 w-5" />
                <span>Join Our Community</span>
                <Sparkles className="h-5 w-5 group-hover:animate-pulse" />
              </div>
          </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;