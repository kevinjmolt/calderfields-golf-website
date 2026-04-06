"use client";

import Image from "next/image";
import Link from "next/link";
import { Utensils, Wine, Tv, Wifi, ArrowRight, Clock } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const diningOptions = [
  {
    name: "Lakeview Restaurant",
    description: "Fine dining with stunning views across the course. Perfect for special occasions and relaxed meals alike.",
    hours: "12:00 PM - 9:00 PM daily",
  },
  {
    name: "Alan's Sports Lounge",
    description: "Casual dining and drinks with Sky Sports. The perfect place to relax after your round.",
    hours: "11:00 AM - 11:00 PM daily",
  },
  {
    name: "Bar",
    description: "Fully stocked bar serving local ales, premium spirits, and an extensive wine list.",
    hours: "11:00 AM - 11:00 PM daily",
  },
];

const facilities = [
  {
    icon: Tv,
    title: "Sky Sports",
    description: "Live sports coverage in Alan's Sports Lounge",
  },
  {
    icon: Wifi,
    title: "Free WiFi",
    description: "Complimentary high-speed internet throughout",
  },
  {
    icon: Wine,
    title: "Fully Licensed",
    description: "Extensive drinks menu and wine selection",
  },
  {
    icon: Utensils,
    title: "Cashless",
    description: "Contactless payments only, no cash accepted",
  },
];

export default function ClubhousePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
            alt="Calderfields Clubhouse"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-serif text-5xl lg:text-6xl mb-4">Clubhouse</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Fine dining, relaxed atmosphere, and stunning views
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Dining & Hospitality
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                The Heart of Calderfields
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                From the perfect breakfast to start your day, through that special celebration, 
                to fine dining in the evening, Calderfields is the place to enjoy great food 
                whatever the occasion.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                Our clubhouse offers a warm welcome to members, visitors, and guests alike. 
                Whether you are looking for a casual drink after your round, a business lunch, 
                or a celebratory dinner, our team is here to make your experience memorable.
              </p>
              <div className="bg-[#2d4a3e]/10 rounded-lg p-4 flex items-start space-x-3">
                <Clock className="w-5 h-5 text-[#2d4a3e] flex-shrink-0 mt-0.5" />
                <p className="text-[#6b6b6b] text-sm">
                  <strong>Cashless Clubhouse:</strong> Please note that our bar and restaurant 
                  facilities are completely cashless. We accept all major cards and contactless payments.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                  alt="Restaurant"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Dining Options */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Food & Drink
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Dining Options
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {diningOptions.map((option, index) => (
              <ScrollReveal key={option.name} delay={index * 0.1}>
                <div className="bg-[#f8f6f1] rounded-lg p-8 h-full">
                  <h3 className="font-serif text-2xl text-[#1a1a1a] mb-4">{option.name}</h3>
                  <p className="text-[#6b6b6b] mb-6">{option.description}</p>
                  <div className="flex items-center space-x-2 text-sm text-[#2d4a3e]">
                    <Clock className="w-4 h-4" />
                    <span>{option.hours}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 lg:py-32 bg-[#2d4a3e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Amenities
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-white mb-6">
                Clubhouse Facilities
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilities.map((facility, index) => (
              <ScrollReveal key={facility.title} delay={index * 0.1}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#c9a96e] rounded-full flex items-center justify-center mx-auto mb-4">
                    <facility.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-serif text-xl text-white mb-2">{facility.title}</h3>
                  <p className="text-white/70 text-sm">{facility.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Private Events */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80"
                  alt="Private Events"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Events & Functions
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Private Hire
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                Our clubhouse and function rooms are available for private hire. Whether you are 
                planning a business meeting, a family celebration, or a corporate event, we have 
                the perfect space for you.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed mb-8">
                We have a number of rooms available for your conference, team meetings, or company 
                gatherings. Our dedicated events team will work with you to create the perfect occasion.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 bg-[#2d4a3e] text-white px-8 py-4 text-sm font-medium hover:bg-[#1a2e26] transition-colors duration-300"
              >
                <span>Enquire About Events</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Weddings */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Special Occasions
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Weddings at Calderfields
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                Whether you are getting married here, or are just using our country club for your 
                reception, we will make sure your special day runs smoothly, and that it is one 
                you and your guests will remember for a lifetime.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed mb-8">
                Our stunning venue, combined with our experienced events team and exceptional catering, 
                makes Calderfields the perfect choice for your wedding celebration.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="bg-[#c9a96e] text-white px-8 py-4 text-sm font-medium hover:bg-[#b8985d] transition-colors duration-300 text-center"
                >
                  Wedding Enquiries
                </Link>
                <a
                  href="tel:01922632243"
                  className="border border-[#2d4a3e] text-[#2d4a3e] px-8 py-4 text-sm font-medium hover:bg-[#2d4a3e] hover:text-white transition-colors duration-300 text-center"
                >
                  Call 01922 632 243
                </a>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80"
                  alt="Wedding Venue"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
