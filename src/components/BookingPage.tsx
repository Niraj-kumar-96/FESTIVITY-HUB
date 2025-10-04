import { useLocation } from "react-router-dom";
import { Ticket, Star } from "lucide-react";

const BookingPage = () => {
  const location = useLocation();
  const event = location.state?.event;

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold text-royal-700">
          No event selected
        </h2>
        <p className="text-midnight-600 mt-2">
          Please go back and choose an event to book.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-royal-50">
      {/* Event Banner */}
      <div
        className="h-72 w-full bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506157786151-b8491531f063?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg">
            {event.title}
          </h1>
        </div>
      </div>

      {/* Booking Section */}
      <div className="flex-1 flex justify-center items-start py-12 px-4">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-10 border border-royal-100">
          {/* Event Info */}
          <div className="mb-10 text-center">
            <div className="bg-royal-gradient rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Ticket className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-midnight-900 mb-2">
              Confirm Your Booking
            </h2>
            <div className="flex items-center justify-center mt-2 space-x-2 text-midnight-600">
              <Star className="h-5 w-5 text-gold-500 fill-current" />
              <span className="font-semibold">{event.rating}</span>
              <span className="text-sm">({event.reviews} reviews)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="space-y-4 mb-10">
            <div className="flex justify-between items-center p-4 bg-royal-50 rounded-lg">
              <span className="text-midnight-700">Ticket Price</span>
              <span className="font-bold text-royal-700">{event.price}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-royal-50 rounded-lg">
              <span className="text-midnight-700">Service Fee</span>
              <span className="font-bold text-royal-700">$8</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-gold-gradient rounded-lg shadow-md">
              <span className="text-midnight-900 font-bold text-lg">Total</span>
              <span className="text-midnight-900 font-bold text-xl">
                $
                {event.price === "Free"
                  ? 8
                  : parseInt(event.price.replace("$", "")) + 8}
              </span>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-6">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-5 py-4 border-2 border-royal-200 rounded-xl focus:ring-4 focus:ring-royal-200 focus:border-royal-500"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-5 py-4 border-2 border-royal-200 rounded-xl focus:ring-4 focus:ring-royal-200 focus:border-royal-500"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full px-5 py-4 border-2 border-royal-200 rounded-xl focus:ring-4 focus:ring-royal-200 focus:border-royal-500"
            />

            <button
              type="submit"
              className="w-full py-4 bg-royal-gradient text-white font-bold text-lg rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Pay & Confirm
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
