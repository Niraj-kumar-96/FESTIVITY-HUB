import { useNavigate } from "react-router-dom";

import React, { useState } from "react";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Filter,
  Star,
  Heart,
  Share2,
  Ticket,
} from "lucide-react";

const UpcomingEvents = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [likedEvents, setLikedEvents] = useState<number[]>([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const navigate = useNavigate();

  const categories = [
    "All",
    "Music",
    "Tech",
    "Food & Drink",
    "Workshop",
    "Seminar",
    "Sports",
  ];

  const events = [
    {
      id: 1,
      title: "Jazz Under the Stars",
      description:
        "An intimate evening of smooth jazz with renowned artists in a beautiful outdoor setting.",
      date: "March 15, 2025",
      time: "7:00 PM",
      location: "Riverside Park Amphitheater",
      attendees: "500",
      price: "$45",
      category: "Music",
      image:
        "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      status: "Available",
      rating: 4.8,
      reviews: 124,
    },
    {
      id: 2,
      title: "AI & Future Workshop",
      description:
        "Learn about artificial intelligence applications and their impact on various industries.",
      date: "March 22, 2025",
      time: "2:00 PM",
      location: "Tech Center Downtown",
      attendees: "150",
      price: "$75",
      category: "Tech",
      image:
        "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      status: "Available",
      rating: 4.9,
      reviews: 89,
    },
    {
      id: 3,
      title: "Gourmet Street Food Festival",
      description:
        "Explore diverse culinary traditions from food trucks and local vendors.",
      date: "April 5, 2025",
      time: "11:00 AM",
      location: "City Square",
      attendees: "2000",
      price: "Free",
      category: "Food & Drink",
      image:
        "https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      status: "Available",
      rating: 4.7,
      reviews: 256,
    },
    {
      id: 4,
      title: "Digital Marketing Seminar",
      description:
        "Master the latest digital marketing strategies and tools for business growth.",
      date: "April 12, 2025",
      time: "9:00 AM",
      location: "Business Conference Center",
      attendees: "300",
      price: "$90",
      category: "Seminar",
      image:
        "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      status: "Nearly Full",
      rating: 4.6,
      reviews: 67,
    },
    {
      id: 5,
      title: "Photography Workshop",
      description:
        "Learn professional photography techniques from award-winning photographers.",
      date: "April 18, 2025",
      time: "10:00 AM",
      location: "Art Studio Complex",
      attendees: "50",
      price: "$120",
      category: "Workshop",
      image:
        "https://images.pexels.com/photos/1983037/pexels-photo-1983037.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      status: "Available",
      rating: 4.9,
      reviews: 43,
    },
    {
      id: 6,
      title: "Marathon City Run",
      description:
        "Join thousands of runners in our annual city marathon with scenic routes.",
      date: "May 10, 2025",
      time: "6:00 AM",
      location: "City Center Start Line",
      attendees: "5000",
      price: "$25",
      category: "Sports",
      image:
        "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      status: "Available",
      rating: 4.5,
      reviews: 312,
    },
    {
      id: 7,
      title: "Rock Concert Night",
      description:
        "Experience an electrifying night with top rock bands performing live.",
      date: "May 25, 2025",
      time: "8:00 PM",
      location: "Grand Arena",
      attendees: "1200",
      price: "$60",
      category: "Music",
      image:
        "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      status: "Available",
      rating: 4.7,
      reviews: 200,
    },
    {
      id: 8,
      title: "Startup Pitch Seminar",
      description:
        "Pitch your startup ideas to leading investors and get valuable feedback.",
      date: "June 5, 2025",
      time: "10:00 AM",
      location: "Innovation Hub",
      attendees: "250",
      price: "$50",
      category: "Seminar",
      image:
        "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      status: "Available",
      rating: 4.8,
      reviews: 95,
    },
    {
      id: 9,
      title: "Gourmet Dessert Workshop",
      description:
        "Learn to make gourmet desserts with a professional pastry chef.",
      date: "June 12, 2025",
      time: "1:00 PM",
      location: "Culinary Studio",
      attendees: "40",
      price: "$90",
      category: "Workshop",
      image:
        "https://images.pexels.com/photos/3026802/pexels-photo-3026802.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      status: "Available",
      rating: 4.9,
      reviews: 35,
    },
  ];

  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      selectedCategory === "All" || event.category === selectedCategory;
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Nearly Full":
        return "bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800 border-orange-300";
      case "Sold Out":
        return "bg-gradient-to-r from-red-100 to-red-200 text-red-800 border-red-300";
      default:
        return "bg-gradient-to-r from-green-100 to-green-200 text-green-800 border-green-300";
    }
  };

  const toggleLike = (eventId: number) => {
    setLikedEvents((prev) =>
      prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId]
    );
  };

  const handleRegister = (event: any) => {
    setSelectedEvent(event);
    setShowBookingModal(true);
  };

  const handleShare = (event: any) => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Event link copied to clipboard!");
    }
  };

  return (
    <>
      {/* Events Section */}
      <section
        id="events"
        className="py-20 bg-gradient-to-br from-royal-50 via-white to-gold-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-royal-600 via-royal-700 to-midnight-800 bg-clip-text text-transparent mb-6">
              Upcoming Events
            </h2>
            <p className="text-xl text-midnight-600 max-w-3xl mx-auto leading-relaxed">
              Discover amazing events happening near you. From concerts to
              workshops, there's something for everyone.
            </p>
          </div>

          {/* Search and Filter Bar */}
          <div className="mb-12">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-4 pr-10 py-4 border-2 border-royal-200 rounded-xl focus:ring-4 focus:ring-royal-200 focus:border-royal-500 transition-all duration-300 bg-white/80 backdrop-blur-sm shadow-lg"
                />
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-royal-500" />
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                        selectedCategory === category
                          ? "bg-royal-gradient text-white shadow-xl transform scale-105"
                          : "bg-white text-midnight-700 border-2 border-royal-200 hover:bg-royal-50 hover:border-royal-400 shadow-lg"
                      } hover:scale-105`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-royal-100 hover:border-royal-300"
              >
                {/* Event Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-4 py-2 rounded-full text-xs font-bold border-2 shadow-lg backdrop-blur-sm ${getStatusColor(
                        event.status
                      )}`}
                    >
                      {event.status}
                    </span>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute bottom-4 left-4">
                    <span className="px-4 py-2 bg-midnight-900/80 backdrop-blur-sm text-white text-xs font-bold rounded-full">
                      {event.category}
                    </span>
                  </div>

                  {/* Action Buttons Overlay */}
                  <div className="absolute top-4 left-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => toggleLike(event.id)}
                      className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                        likedEvents.includes(event.id)
                          ? "bg-red-500 text-white"
                          : "bg-white/80 text-midnight-700 hover:bg-red-500 hover:text-white"
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          likedEvents.includes(event.id) ? "fill-current" : ""
                        }`}
                      />
                    </button>
                    <button
                      onClick={() => handleShare(event)}
                      className="p-2 rounded-full bg-white/80 text-midnight-700 hover:bg-royal-500 hover:text-white backdrop-blur-sm transition-all duration-300"
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Event Content */}
                <div className="p-6">
                  {/* Rating */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-gold-500 fill-current" />
                      <span className="font-bold text-midnight-900">
                        {event.rating}
                      </span>
                      <span className="text-midnight-500 text-sm">
                        ({event.reviews} reviews)
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-royal-600">
                      {event.price}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-midnight-900 mb-3 line-clamp-2 group-hover:text-royal-600 transition-colors duration-300">
                    {event.title}
                  </h3>
                  <p className="text-midnight-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                    {event.description}
                  </p>

                  {/* Event Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-midnight-600 bg-royal-50 px-3 py-2 rounded-lg">
                      <Calendar className="h-4 w-4 mr-3 text-royal-500" />
                      <span>{event.date}</span>
                      <Clock className="h-4 w-4 ml-4 mr-2 text-royal-500" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center text-sm text-midnight-600 bg-royal-50 px-3 py-2 rounded-lg">
                      <MapPin className="h-4 w-4 mr-3 text-royal-500" />
                      <span className="truncate">{event.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-midnight-600 bg-royal-50 px-3 py-2 rounded-lg">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-3 text-royal-500" />
                        <span>{event.attendees} attending</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleRegister(event)}
                      className="flex-1 bg-royal-gradient hover:shadow-xl text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                    >
                      <Ticket className="h-4 w-4" />
                      <span>Register</span>
                    </button>
                    {/* <button className="px-6 py-3 border-2 border-royal-300 text-royal-700 hover:bg-royal-50 hover:border-royal-500 rounded-xl transition-all duration-300 font-semibold">
                      Details
                    </button> */}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Events Found */}
          {filteredEvents.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <Calendar className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-midnight-900 mb-2">
                No events found
              </h3>
              <p className="text-midnight-600">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Booking Modal */}
      {showBookingModal && selectedEvent && (
        <div className="fixed inset-0 bg-midnight-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl animate-fade-in-up">
            <div className="text-center mb-8">
              <div className="bg-royal-gradient rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Ticket className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-midnight-900 mb-2">
                Book Your Ticket
              </h3>
              <p className="text-midnight-600 text-lg">{selectedEvent.title}</p>
              <div className="flex items-center justify-center space-x-1 mt-2">
                <Star className="h-4 w-4 text-gold-500 fill-current" />
                <span className="font-bold text-midnight-900">
                  {selectedEvent.rating}
                </span>
                <span className="text-midnight-500">
                  ({selectedEvent.reviews} reviews)
                </span>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center p-4 bg-royal-50 rounded-xl">
                <span className="text-midnight-700 font-medium">
                  Ticket Price
                </span>
                <span className="font-bold text-royal-600 text-lg">
                  {selectedEvent.price}
                </span>
              </div>
              <div className="flex justify-between items-center p-4 bg-royal-50 rounded-xl">
                <span className="text-midnight-700 font-medium">
                  Service Fee
                </span>
                <span className="font-bold text-royal-600 text-lg">$8</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gold-gradient rounded-xl border-2 border-gold-300">
                <span className="font-bold text-midnight-900 text-lg">
                  Total Amount
                </span>
                <span className="font-bold text-midnight-900 text-2xl">
                  $
                  {selectedEvent.price === "Free"
                    ? 8
                    : parseInt(selectedEvent.price.replace("$", "")) + 8}
                </span>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setShowBookingModal(false)}
                className="flex-1 px-6 py-4 border-2 border-midnight-300 text-midnight-700 hover:bg-midnight-50 rounded-xl transition-all duration-300 font-bold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowBookingModal(false);
                  navigate("/booking", { state: { event: selectedEvent } });
                }}
                className="flex-1 px-6 py-4 bg-royal-gradient text-white hover:shadow-xl rounded-xl transition-all duration-300 font-bold transform hover:scale-105"
              >
                Proceed to Pay
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UpcomingEvents;
