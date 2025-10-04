import { Link } from "react-router-dom";

import  { useState, useEffect } from 'react';
import { Menu, X, Crown, Sparkles } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-royal-200/20' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <Crown className={`h-8 w-8 transition-all duration-300 ${
                isScrolled ? 'text-royal-600' : 'text-gold-400'
              } group-hover:scale-110`} />
              <Sparkles className={`absolute -top-1 -right-1 h-4 w-4 transition-all duration-300 ${
                isScrolled ? 'text-gold-500' : 'text-gold-300'
              } group-hover:animate-pulse`} />
            </div>
            <span className={`text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent transition-all duration-300 ${
              isScrolled 
                ? 'from-royal-600 via-royal-700 to-midnight-800' 
                : 'from-gold-300 via-gold-200 to-white'
            }`} >
              Festivity Hub
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {['home', 'events', 'about', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`relative text-sm font-semibold capitalize transition-all duration-300 px-3 py-2 rounded-lg group ${
                  isScrolled 
                    ? 'text-midnight-700 hover:text-royal-600 hover:bg-royal-50' 
                    : 'text-white hover:text-gold-300 hover:bg-white/10'
                } before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-royal-500 before:to-gold-500 before:transition-all before:duration-300 hover:before:w-full`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-xl transition-all duration-300 ${
              isScrolled 
                ? 'text-midnight-700 hover:bg-royal-50 hover:text-royal-600' 
                : 'text-white hover:bg-white/10 hover:text-gold-300'
            } hover:scale-110`}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${
        isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-white/95 backdrop-blur-xl border-t border-royal-200/30 shadow-lg">
          <nav className="px-4 py-4 space-y-2">
            {['home', 'events', 'about', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left px-4 py-3 text-midnight-700 capitalize hover:bg-royal-50 hover:text-royal-600 rounded-xl transition-all duration-300 font-medium hover:translate-x-2"
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;