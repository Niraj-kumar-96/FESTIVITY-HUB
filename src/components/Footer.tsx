import React from 'react';
import { Crown, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, Sparkles, Heart } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  const quickLinks = [
    'About Us', 'Events', 'Contact', 'Privacy Policy', 'Terms of Service', 'FAQ'
  ];

  const eventCategories = [
    'Music Festivals', 'Tech Conferences', 'Food & Drink', 'Workshops', 'Sports Events', 'Art & Culture'
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-midnight-gradient text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-royal-900/20 to-transparent" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gold-gradient" />
      
      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-8 group">
              <div className="relative">
                <Crown className="h-10 w-10 text-gold-400 group-hover:text-gold-300 transition-colors duration-300" />
                <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-gold-300 animate-pulse" />
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-gold-300 via-gold-200 to-white bg-clip-text text-transparent">
                Festivity Hub
              </span>
            </div>
            <p className="text-gray-300 mb-8 leading-relaxed text-lg">
              Creating extraordinary experiences that inspire, connect, and celebrate the diversity of human interests.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-royal-800/50 hover:bg-royal-gradient p-4 rounded-xl transition-all duration-300 group hover:scale-110 shadow-lg"
                >
                  <social.icon className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-8 text-gold-300 flex items-center">
              <Crown className="h-5 w-5 mr-2" />
              Quick Links
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => {
                      const sectionMap: { [key: string]: string } = {
                        'About Us': 'about',
                        'Events': 'events',
                        'Contact': 'contact'
                      };
                      if (sectionMap[link]) {
                        scrollToSection(sectionMap[link]);
                      }
                    }}
                    className="text-gray-300 hover:text-gold-300 transition-all duration-300 text-left font-medium hover:translate-x-2 block"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Event Categories */}
          <div>
            <h3 className="text-xl font-bold mb-8 text-gold-300 flex items-center">
              <Sparkles className="h-5 w-5 mr-2" />
              Event Categories
            </h3>
            <ul className="space-y-4">
              {eventCategories.map((category, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-gold-300 transition-all duration-300 font-medium hover:translate-x-2 block"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-8 text-gold-300 flex items-center">
              <Heart className="h-5 w-5 mr-2" />
              Get In Touch
            </h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Mail className="h-6 w-6 text-gold-400 mt-1" />
                <div>
                  <p className="text-gray-300 font-medium">Email us</p>
                  <a 
                    href="mailto:hello@festivityhub.com"
                    className="text-white hover:text-gold-300 transition-colors duration-300 font-semibold"
                  >
                    hello@festivityhub.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="h-6 w-6 text-gold-400 mt-1" />
                <div>
                  <p className="text-gray-300 font-medium">Call us</p>
                  <a 
                    href="tel:+15551234567"
                    className="text-white hover:text-gold-300 transition-colors duration-300 font-semibold"
                  >
                    +1 (555) 123-4567
                  </a>
                </div>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="mt-10">
              <h4 className="font-bold mb-4 text-gold-300">Stay Updated</h4>
              <div className="flex rounded-xl overflow-hidden shadow-lg">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 bg-royal-800/50 border-2 border-royal-700 focus:outline-none focus:ring-2 focus:ring-gold-400 text-white placeholder-gray-400 font-medium"
                />
                <button className="bg-gold-gradient hover:shadow-lg px-6 py-3 transition-all duration-300 transform hover:scale-105">
                  <Mail className="h-5 w-5 text-midnight-900" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-royal-800/50 bg-midnight-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 font-medium flex items-center">
              © 2025 Festivity Hub. All rights reserved.
              <Heart className="h-4 w-4 text-red-400 mx-2 animate-pulse" />
              <span className="text-gold-300">Made with passion</span>
            </div>
            <div className="flex space-x-8 text-sm text-gray-300 font-medium">
              <a href="#" className="hover:text-gold-300 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-gold-300 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-gold-300 transition-colors duration-300">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;