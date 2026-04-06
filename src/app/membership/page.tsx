"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Users, Calendar, Trophy } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const membershipTypes = [
  {
    name: "7-Day Membership",
    description: "Full access to the course seven days a week, including weekends and bank holidays.",
    features: [
      "Unlimited golf 7 days a week",
      "Advanced booking privileges",
      "Clubhouse access",
      "Pro shop discounts",
      "Guest privileges",
      "Participation in club competitions",
    ],
    popular: true,
  },
  {
    name: "5-Day Membership",
    description: "Perfect for those who prefer to play during the week. Monday to Friday access.",
    features: [
      "Unlimited golf Monday-Friday",
      "Advanced booking privileges",
      "Clubhouse access",
      "Pro shop discounts",
      "Guest privileges",
      "Weekend golf at visitor rates",
    ],
    popular: false,
  },
  {
    name: "Junior Membership",
    description: "For golfers under 18 years of age. A great way to start your golfing journey.",
    features: [
      "Access to course and facilities",
      "Junior coaching programmes",
      "Junior competitions",
      "Family-friendly environment",
      "Progression pathway",
      "Affordable rates",
    ],
    popular: false,
  },
];

const corporateBenefits = [
  "Networking opportunities with other local businesses",
  "Corporate golf days and events",
  "Branding opportunities at the club",
  "Employee membership benefits",
  "Conference and meeting room access",
  "Hospitality packages",
];

export default function MembershipPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1591491640784-3232eb6e1576?w=1920&q=80"
            alt="Golf Membership"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-serif text-5xl lg:text-6xl mb-4">Membership</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Join our friendly and welcoming club
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Join Our Club
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Become a Member
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                Calderfields continues to experience growth in their membership categories, 
                but we will always welcome newcomers. Our membership is the backbone of the 
                establishment and we are very grateful to our loyal and friendly regulars.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed">
                Whether you are a seasoned golfer or just starting out, we have membership 
                options to suit your needs and lifestyle.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Membership Types */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Membership Options
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Choose Your Membership
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {membershipTypes.map((type, index) => (
              <ScrollReveal key={type.name} delay={index * 0.1}>
                <div className={`bg-[#f8f6f1] rounded-lg p-8 h-full flex flex-col ${type.popular ? 'ring-2 ring-[#c9a96e]' : ''}`}>
                  {type.popular && (
                    <span className="bg-[#c9a96e] text-white text-xs tracking-wider uppercase px-3 py-1 rounded-full w-fit mb-4">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-serif text-2xl text-[#1a1a1a] mb-3">{type.name}</h3>
                  <p className="text-[#6b6b6b] mb-6">{type.description}</p>
                  <ul className="space-y-3 mb-8 flex-1">
                    {type.features.map((feature) => (
                      <li key={feature} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-[#4a7c59] flex-shrink-0 mt-0.5" />
                        <span className="text-[#6b6b6b] text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="w-full bg-[#2d4a3e] text-white text-center py-3 font-medium hover:bg-[#1a2e26] transition-colors"
                  >
                    Enquire Now
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Golf */}
      <section className="py-20 lg:py-32 bg-[#2d4a3e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Business Networking
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-white mb-6">
                Corporate Golf
              </h2>
              <p className="text-white/70 leading-relaxed mb-6">
                Corporate golf is one of the most underestimated marketing tools to a business. 
                We know golf is about camaraderie, and we know networking and relationship 
                building is vital to any business or organisation.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                Join our corporate partnership programme and enjoy exclusive benefits while 
                connecting with other local businesses.
              </p>
              <ul className="space-y-3 mb-8">
                {corporateBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-[#c9a96e] flex-shrink-0 mt-0.5" />
                    <span className="text-white/70">{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 bg-[#c9a96e] text-white px-8 py-4 text-sm font-medium hover:bg-[#b8985d] transition-colors duration-300"
              >
                <span>Become a Corporate Partner</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1564769625905-50e93615e769?w=800&q=80"
                  alt="Corporate Golf"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Member Benefits */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Member Benefits
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                More Than Just Golf
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0}>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#2d4a3e] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-serif text-xl text-[#1a1a1a] mb-3">Competitions</h3>
                <p className="text-[#6b6b6b]">
                  Regular club competitions, medals, and friendly matches throughout the year.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#2d4a3e] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-serif text-xl text-[#1a1a1a] mb-3">Social Events</h3>
                <p className="text-[#6b6b6b]">
                  A busy social calendar including dinners, parties, and special events.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#2d4a3e] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-serif text-xl text-[#1a1a1a] mb-3">Booking Priority</h3>
                <p className="text-[#6b6b6b]">
                  Advanced tee time booking privileges for members.
                </p>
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
              Ready to Join?
            </h2>
            <p className="text-[#6b6b6b] max-w-2xl mx-auto mb-8">
              Contact us today to discuss membership options and arrange a tour of our facilities.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="bg-[#c9a96e] text-white px-8 py-4 text-sm font-medium hover:bg-[#b8985d] transition-colors duration-300"
              >
                Enquire About Membership
              </Link>
              <a
                href="tel:01922632243"
                className="border border-[#2d4a3e] text-[#2d4a3e] px-8 py-4 text-sm font-medium hover:bg-[#2d4a3e] hover:text-white transition-colors duration-300"
              >
                Call 01922 632 243
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
