import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Calendar, Users, Star, Ticket } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  const slides = [
    {
      id: 1,
      title: "Summer Music Festival 2025",
      description: "Join us for three days of incredible music, food, and memories under the stars",
      date: "July 15-17, 2025",
      location: "Central Park, NYC",
      attendees: "15K+",
      image: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080",
      category: "Music Festival",
      price: "$89",
      rating: 4.9
    },
    {
      id: 2,
      title: "Tech Innovation Summit",
      description: "Explore the future of technology with industry leaders and innovators",
      date: "August 22, 2025",
      location: "Silicon Valley, CA",
      attendees: "5K+",
      image: "https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080",
      category: "Conference",
      price: "$149",
      rating: 4.8
    },
    {
      id: 3,
      title: "Artisan Food & Wine Fair",
      description: "Taste exceptional cuisine and fine wines from local artisans and chefs",
      date: "September 10, 2025",
      location: "Napa Valley, CA",
      attendees: "3K+",
      image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080",
      category: "Food & Drink",
      price: "$65",
      rating: 4.7
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (isAutoPlay) {
      const interval = setInterval(nextSlide, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlay]);

  const handleReserveSpot = (event: any) => {
    setSelectedEvent(event);
    setShowTicketModal(true);
  };

  const handleLearnMore = (event: any) => {
    // Scroll to events section and filter by category
    const eventsSection = document.getElementById('events');
    if (eventsSection) {
      eventsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section id="home" className="relative h-screen overflow-hidden">
      {/* Slides */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
              index === currentSlide 
                ? 'translate-x-0' 
                : index < currentSlide 
                ? '-translate-x-full' 
                : 'translate-x-full'
            }`}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            {/* Modern Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-midnight-950/80 via-royal-900/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/50 via-transparent to-transparent" />
            
            {/* Content */}
            <div className="relative h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                  <div className="mb-6 flex items-center space-x-4">
                    <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-royal-600 to-royal-700 text-white text-sm font-semibold rounded-full shadow-lg">
                      {slide.category}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-gold-400 fill-current" />
                      <span className="text-gold-300 font-semibold">{slide.rating}</span>
                    </div>
                  </div>
                  <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold bg-gradient-to-r from-white via-gold-200 to-gold-300 bg-clip-text text-transparent mb-6 leading-tight animate-fade-in-up">
                    {slide.title}
                  </h1>
                  <p className="text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed animate-fade-in-up">
                    {slide.description}
                  </p>
                  
                  {/* Event Details */}
                  <div className="flex flex-wrap gap-6 mb-10 animate-slide-in-left">
                    <div className="flex items-center text-white bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                      <Calendar className="h-5 w-5 mr-2 text-gold-400" />
                      <span>{slide.date}</span>
                    </div>
                    <div className="flex items-center text-white bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                      <MapPin className="h-5 w-5 mr-2 text-gold-400" />
                      <span>{slide.location}</span>
                    </div>
                    <div className="flex items-center text-white bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                      <Users className="h-5 w-5 mr-2 text-gold-400" />
                      <span>{slide.attendees} Attendees</span>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 animate-slide-in-right">
                    <button 
                      onClick={() => handleReserveSpot(slide)}
                      className="group relative px-8 py-4 bg-gradient-to-r from-royal-600 via-royal-700 to-royal-800 hover:from-royal-500 hover:via-royal-600 hover:to-royal-700 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-gold-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative flex items-center justify-center space-x-2">
                        <Ticket className="h-5 w-5" />
                        <span>Reserve Your Spot</span>
                        <span className="ml-2 text-gold-300 font-bold">{slide.price}</span>
                      </div>
                    </button>
                    <button 
                      onClick={() => handleLearnMore(slide)}
                      className="px-8 py-4 border-2 border-white/80 text-white hover:bg-white hover:text-royal-900 font-bold rounded-xl transition-all duration-300 backdrop-blur-sm hover:shadow-xl"
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows
      <button
        onClick={prevSlide}
        onMouseEnter={() => setIsAutoPlay(false)}
        onMouseLeave={() => setIsAutoPlay(true)}
        className="absolute left-4 lg:left-8 top-1/2 transform -translate-y-1/2 p-4 bg-white/20 hover:bg-royal-600/80 text-white rounded-full transition-all duration-300 backdrop-blur-sm hover:scale-110 shadow-lg"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        onMouseEnter={() => setIsAutoPlay(false)}
        onMouseLeave={() => setIsAutoPlay(true)}
        className="absolute right-4 lg:right-8 top-1/2 transform -translate-y-1/2 p-4 bg-white/20 hover:bg-royal-600/80 text-white rounded-full transition-all duration-300 backdrop-blur-sm hover:scale-110 shadow-lg"
      >
        <ChevronRight className="h-6 w-6" />
      </button> */}

      {/* Slide Indicators */}
      {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-4 h-4 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-gradient-to-r from-gold-400 to-gold-500 scale-125' 
                : 'bg-white/50 hover:bg-white/70'
            } hover:scale-110`}
          />
        ))}
      </div> */}
    </section>

      {/* Ticket Booking Modal */}
      {showTicketModal && selectedEvent && (
        <div className="fixed inset-0 bg-midnight-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl animate-fade-in-up">
            <div className="text-center mb-6">
              <div className="bg-royal-gradient rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Ticket className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-midnight-900 mb-2">Reserve Your Spot</h3>
              <p className="text-midnight-600">{selectedEvent.title}</p>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center p-3 bg-royal-50 rounded-lg">
                <span className="text-midnight-700">Event Price</span>
                <span className="font-bold text-royal-600">{selectedEvent.price}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-royal-50 rounded-lg">
                <span className="text-midnight-700">Service Fee</span>
                <span className="font-bold text-royal-600">$5</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gold-50 rounded-lg border-2 border-gold-200">
                <span className="font-bold text-midnight-900">Total</span>
                <span className="font-bold text-gold-600 text-lg">
                  ${parseInt(selectedEvent.price.replace('$', '')) + 5}
                </span>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowTicketModal(false)}
                className="flex-1 px-4 py-3 border-2 border-midnight-300 text-midnight-700 hover:bg-midnight-50 rounded-xl transition-colors duration-300 font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowTicketModal(false);
                  // Here you would integrate with payment processing
                  // alert('Redirecting to payment...');
                }}
                className="flex-1 px-4 py-3 bg-royal-gradient text-white hover:shadow-lg rounded-xl transition-all duration-300 font-bold transform hover:scale-105"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Hero;