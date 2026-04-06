"use client";

import { MapPin, Phone, Mail, Clock, Globe } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-[#2d4a3e]">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-serif text-5xl lg:text-6xl mb-4">Contact Us</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            We would love to hear from you
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Details */}
            <ScrollReveal>
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Get in Touch
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-8">
                Contact Information
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed mb-8">
                Thank you for looking around our website. If you have any questions and would 
                like to speak to a member of our staff, please feel free to contact us via any 
                of the methods below.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#2d4a3e] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-[#1a1a1a] mb-1">Phone</h3>
                    <a href="tel:01922632243" className="text-[#6b6b6b] hover:text-[#c9a96e] transition-colors">
                      01922 632 243
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#2d4a3e] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-[#1a1a1a] mb-1">Email</h3>
                    <a href="mailto:bookings@calderfieldsgolfclub.co.uk" className="text-[#6b6b6b] hover:text-[#c9a96e] transition-colors block">
                      bookings@calderfieldsgolfclub.co.uk
                    </a>
                    <a href="mailto:golf@calderfieldsgolfclub.co.uk" className="text-[#6b6b6b] hover:text-[#c9a96e] transition-colors block">
                      golf@calderfieldsgolfclub.co.uk
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#2d4a3e] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-[#1a1a1a] mb-1">Address</h3>
                    <p className="text-[#6b6b6b]">
                      Lake View, Aldridge Road<br />
                      Walsall, West Midlands<br />
                      WS4 2JS
                    </p>
                    <p className="text-[#6b6b6b] text-sm mt-1">
                      What3Words: loud.junior.button
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#2d4a3e] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-[#1a1a1a] mb-1">Opening Hours</h3>
                    <div className="text-[#6b6b6b] space-y-1">
                      <p>Course: 7:00 AM - Dusk daily</p>
                      <p>Clubhouse: 8:00 AM - 11:00 PM daily</p>
                      <p>Restaurant: 12:00 PM - 9:00 PM daily</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-10">
                <h3 className="font-serif text-lg text-[#1a1a1a] mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  <a
                    href="https://www.facebook.com/Calderfields/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#2d4a3e] rounded-lg flex items-center justify-center text-white hover:bg-[#c9a96e] transition-colors"
                    aria-label="Facebook"
                  >
                    <Globe className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.instagram.com/calderfields_golf_club/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#2d4a3e] rounded-lg flex items-center justify-center text-white hover:bg-[#c9a96e] transition-colors"
                    aria-label="Instagram"
                  >
                    <Globe className="w-5 h-5" />
                  </a>
                  <a
                    href="https://twitter.com/CalderfieldsGCC"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#2d4a3e] rounded-lg flex items-center justify-center text-white hover:bg-[#c9a96e] transition-colors"
                    aria-label="Twitter"
                  >
                    <Globe className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal delay={0.2}>
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="font-serif text-2xl text-[#1a1a1a] mb-6">Send Us a Message</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-[#1a1a1a] mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d4a3e] focus:border-transparent"
                        placeholder="Your first name"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-[#1a1a1a] mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d4a3e] focus:border-transparent"
                        placeholder="Your last name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1a1a1a] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d4a3e] focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#1a1a1a] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d4a3e] focus:border-transparent"
                      placeholder="Your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="enquiryType" className="block text-sm font-medium text-[#1a1a1a] mb-2">
                      Enquiry Type
                    </label>
                    <select
                      id="enquiryType"
                      name="enquiryType"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d4a3e] focus:border-transparent"
                    >
                      <option value="">Select an option</option>
                      <option value="membership">Membership Enquiry</option>
                      <option value="tee-time">Tee Time Booking</option>
                      <option value="society">Society Booking</option>
                      <option value="wedding">Wedding Enquiry</option>
                      <option value="events">Private Event</option>
                      <option value="hotel">Hotel Booking</option>
                      <option value="general">General Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#1a1a1a] mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d4a3e] focus:border-transparent resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#c9a96e] text-white py-4 font-medium hover:bg-[#b8985d] transition-colors duration-300"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Find Us
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Our Location
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="aspect-[21/9] rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2420.5584090423!2d-1.9639!3d52.5853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4870a1c5e0e1e1e1%3A0x1e1e1e1e1e1e1e1e!2sCalderfields%20Golf%20%26%20Country%20Club!5e0!3m2!1sen!2suk!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Calderfields Location"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
