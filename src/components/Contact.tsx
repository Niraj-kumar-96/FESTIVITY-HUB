import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check, Crown, Sparkles, MessageCircle,Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitted(true);
    setIsSubmitting(false);
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@festivityhub.com',
      link: 'mailto:hello@festivityhub.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: MapPin,
      label: 'Address',
      value: '123 Event Street, City Center, NY 10001',
      link: 'https://maps.google.com'
    }
  ];

  const subjects = [
    'General Inquiry',
    'Event Planning',
    'Partnership Opportunity',
    'Technical Support',
    'Media & Press',
    'Other'
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-royal-50 via-white to-gold-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <MessageCircle className="h-8 w-8 text-royal-600" />
            <h2 className="text-5xl font-bold bg-gradient-to-r from-royal-600 via-royal-700 to-midnight-800 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <Sparkles className="h-8 w-8 text-gold-500" />
          </div>
          <p className="text-xl text-midnight-600 max-w-4xl mx-auto leading-relaxed">
            Have questions about our events or want to organize something special? 
            We'd love to hear from you and help make it happen.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <h3 className="text-3xl font-bold text-midnight-900 mb-8 flex items-center">
              <Crown className="h-6 w-6 text-royal-600 mr-2" />
              Contact Information
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  className="flex items-start p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group border border-royal-100 hover:border-royal-300"
                >
                  <div className="bg-royal-gradient rounded-xl p-4 group-hover:shadow-lg transition-all duration-300 transform group-hover:scale-110">
                    <info.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-6">
                    <h4 className="text-lg font-bold text-midnight-900 group-hover:text-royal-600 transition-colors duration-300">{info.label}</h4>
                    <p className="text-midnight-600 mt-2 font-medium">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Office Hours */}
            <div className="mt-8 p-6 bg-white rounded-2xl shadow-lg border border-royal-100">
              <h4 className="text-xl font-bold text-midnight-900 mb-6 flex items-center">
                <Clock className="h-5 w-5 text-royal-600 mr-2" />
                Office Hours
              </h4>
              <div className="space-y-3 text-midnight-600">
                <div className="flex justify-between">
                  <span className="font-medium">Monday - Friday</span>
                  <span className="font-bold text-royal-600">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Saturday</span>
                  <span className="font-bold text-royal-600">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Sunday</span>
                  <span className="font-bold text-midnight-500">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-2xl p-10 border border-royal-100">
              {isSubmitted ? (
                <div className="text-center py-16">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Check className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-midnight-900 mb-4">Message Sent!</h3>
                  <p className="text-midnight-600 text-lg">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <h3 className="text-3xl font-bold text-midnight-900 mb-8 flex items-center">
                    <Send className="h-6 w-6 text-royal-600 mr-3" />
                    Send us a Message
                  </h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Name and Email Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label htmlFor="name" className="block text-sm font-bold text-midnight-700 mb-3">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-6 py-4 border-2 border-royal-200 rounded-xl focus:ring-4 focus:ring-royal-200 focus:border-royal-500 transition-all duration-300 bg-royal-50/30 font-medium"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-bold text-midnight-700 mb-3">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-6 py-4 border-2 border-royal-200 rounded-xl focus:ring-4 focus:ring-royal-200 focus:border-royal-500 transition-all duration-300 bg-royal-50/30 font-medium"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block text-sm font-bold text-midnight-700 mb-3">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-6 py-4 border-2 border-royal-200 rounded-xl focus:ring-4 focus:ring-royal-200 focus:border-royal-500 transition-all duration-300 bg-royal-50/30 font-medium"
                      >
                        <option value="">Select a subject</option>
                        {subjects.map((subject) => (
                          <option key={subject} value={subject}>{subject}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-bold text-midnight-700 mb-3">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="w-full px-6 py-4 border-2 border-royal-200 rounded-xl focus:ring-4 focus:ring-royal-200 focus:border-royal-500 transition-all duration-300 resize-vertical bg-royal-50/30 font-medium"
                        placeholder="Tell us about your inquiry or event idea..."
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-royal-gradient hover:shadow-2xl disabled:opacity-50 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center space-x-3 transform hover:scale-105 disabled:transform-none"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-6 w-6" />
                          <span>Send Message</span>
                          <Sparkles className="h-5 w-5" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;