"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, PoundSterling, Users, Car, Accessibility, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const greenFees = [
  { day: "Monday - Thursday", price: "£23.50", note: "Per round" },
  { day: "Friday", price: "£25.00", note: "Per round" },
  { day: "Weekend", price: "£30.00", note: "Per round" },
];

const societyPackages = [
  {
    name: "Bronze Package",
    includes: ["18 holes of golf", "Tea/coffee on arrival", "1-course meal"],
  },
  {
    name: "Silver Package",
    includes: ["18 holes of golf", "Tea/coffee on arrival", "2-course meal", "Range balls"],
  },
  {
    name: "Gold Package",
    includes: ["18 holes of golf", "Full English breakfast", "2-course meal", "Range balls", "Reserved parking"],
  },
];

export default function VisitPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1592919505780-30395071d481?w=1920&q=80"
            alt="Visit Calderfields"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-serif text-5xl lg:text-6xl mb-4">Visit Us</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Everything you need to know for your visit to Calderfields
          </p>
        </div>
      </section>

      {/* Green Fees */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Visitor Information
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Green Fees
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed">
                Visitors are welcome at Calderfields Golf & Country Club. 
                Please book your tee time in advance to secure your preferred slot.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {greenFees.map((fee, index) => (
              <ScrollReveal key={fee.day} delay={index * 0.1}>
                <div className="bg-white rounded-lg p-8 text-center shadow-sm">
                  <p className="text-[#6b6b6b] text-sm mb-2">{fee.day}</p>
                  <p className="font-serif text-4xl text-[#2d4a3e] mb-1">{fee.price}</p>
                  <p className="text-[#6b6b6b] text-sm">{fee.note}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.3}>
            <div className="text-center mt-8">
              <p className="text-[#6b6b6b] text-sm">
                Special offers occasionally available. Sign up to our newsletter to keep informed.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Society Packages */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Golf Societies
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Society Packages
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                We offer a variety of packages to suit all societies, from small groups to large 
                corporate outings. Our dedicated team will ensure your day runs smoothly from 
                arrival to departure.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed mb-8">
                All packages can be tailored to your specific requirements. Contact us to discuss 
                your needs and create the perfect society day.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 bg-[#2d4a3e] text-white px-8 py-4 text-sm font-medium hover:bg-[#1a2e26] transition-colors duration-300"
              >
                <span>Enquire About Societies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="space-y-6">
                {societyPackages.map((pkg) => (
                  <div key={pkg.name} className="bg-[#f8f6f1] rounded-lg p-6">
                    <h3 className="font-serif text-xl text-[#1a1a1a] mb-3">{pkg.name}</h3>
                    <ul className="space-y-2">
                      {pkg.includes.map((item) => (
                        <li key={item} className="flex items-center space-x-2 text-[#6b6b6b] text-sm">
                          <span className="w-1.5 h-1.5 bg-[#c9a96e] rounded-full" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Practical Information */}
      <section className="py-20 lg:py-32 bg-[#2d4a3e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Plan Your Visit
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-white mb-6">
                Practical Information
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ScrollReveal delay={0}>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Clock className="w-8 h-8 text-[#c9a96e] mb-4" />
                <h3 className="font-serif text-xl text-white mb-3">Opening Hours</h3>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li className="flex justify-between">
                    <span>Monday - Sunday</span>
                    <span>7:00 AM - Dusk</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Clubhouse</span>
                    <span>8:00 AM - 11:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Restaurant</span>
                    <span>12:00 PM - 9:00 PM</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <MapPin className="w-8 h-8 text-[#c9a96e] mb-4" />
                <h3 className="font-serif text-xl text-white mb-3">Location</h3>
                <p className="text-white/70 text-sm mb-4">
                  Lake View, Aldridge Road<br />
                  Walsall, West Midlands<br />
                  WS4 2JS
                </p>
                <p className="text-white/50 text-xs">
                  What3Words: loud.junior.button
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Car className="w-8 h-8 text-[#c9a96e] mb-4" />
                <h3 className="font-serif text-xl text-white mb-3">Parking</h3>
                <p className="text-white/70 text-sm">
                  Free on-site parking available for all visitors. Electric vehicle charging 
                  points available near the clubhouse entrance.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Accessibility className="w-8 h-8 text-[#c9a96e] mb-4" />
                <h3 className="font-serif text-xl text-white mb-3">Accessibility</h3>
                <p className="text-white/70 text-sm">
                  The clubhouse and restaurant are fully accessible. Buggy hire available 
                  for golfers with mobility requirements. Please contact us in advance.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Users className="w-8 h-8 text-[#c9a96e] mb-4" />
                <h3 className="font-serif text-xl text-white mb-3">Dress Code</h3>
                <p className="text-white/70 text-sm">
                  Smart casual golf attire required on the course. Golf shoes must be worn. 
                  No denim, football shirts, or trainers on the course.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <PoundSterling className="w-8 h-8 text-[#c9a96e] mb-4" />
                <h3 className="font-serif text-xl text-white mb-3">Payment</h3>
                <p className="text-white/70 text-sm">
                  The clubhouse is completely cashless. We accept all major credit and debit 
                  cards, contactless payments, and Apple Pay/Google Pay.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stay & Play */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
                  alt="Stay and Play"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Accommodation
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Stay & Play
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                Make the most of your visit with our Stay & Play packages. Our 20 modern hotel 
                rooms all overlook the 18th fairway, providing the perfect abode for golfers, 
                wedding guests, and weary travellers alike.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed mb-8">
                Enjoy dinner in our Lakeview Restaurant, play 18 holes of golf, and wake up to 
                stunning views across the course.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="bg-[#c9a96e] text-white px-8 py-4 text-sm font-medium hover:bg-[#b8985d] transition-colors duration-300 text-center"
                >
                  Enquire About Stay & Play
                </Link>
                <a
                  href="tel:01922632243"
                  className="border border-[#2d4a3e] text-[#2d4a3e] px-8 py-4 text-sm font-medium hover:bg-[#2d4a3e] hover:text-white transition-colors duration-300 text-center"
                >
                  Call to Book
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
              Book Your Round
            </h2>
            <p className="text-[#6b6b6b] max-w-2xl mx-auto mb-8">
              Ready to experience Calderfields? Book your tee time online or contact us for more information.
            </p>
            <Link
              href="https://www.brsgolf.com/calderfields/visitor_menu.php"
              target="_blank"
              className="inline-flex items-center space-x-2 bg-[#c9a96e] text-white px-8 py-4 text-sm font-medium hover:bg-[#b8985d] transition-colors duration-300"
            >
              <span>Book Online Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
