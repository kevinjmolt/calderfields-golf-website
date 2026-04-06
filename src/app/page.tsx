"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Users, Utensils, Hotel, Trophy, MapPin } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import WeatherWidget from "@/components/WeatherWidget";
import CourseStatus from "@/components/CourseStatus";

const features = [
  {
    icon: Trophy,
    title: "Championship Course",
    description: "18 holes of mature parkland golf on our par 73 championship course spanning 6,509 yards.",
  },
  {
    icon: Hotel,
    title: "Hotel Accommodation",
    description: "20 modern rooms overlooking the 18th fairway, perfect for golfers and wedding guests.",
  },
  {
    icon: Utensils,
    title: "Fine Dining",
    description: "The Lakeview Restaurant offers exceptional cuisine from breakfast through to evening meals.",
  },
  {
    icon: Calendar,
    title: "Weddings & Events",
    description: "A stunning venue for your special day, with dedicated staff to ensure everything runs smoothly.",
  },
];

const stats = [
  { number: "1983", label: "Established" },
  { number: "18", label: "Holes" },
  { number: "6,509", label: "Yards" },
  { number: "73", label: "Par" },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1920&q=80"
            alt="Calderfields Golf Course"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase mb-4"
          >
            Established 1983
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl mb-6"
          >
            Calderfields
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl text-white/90 mb-4 font-light"
          >
            Golf & Country Club
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/70 max-w-2xl mx-auto mb-8"
          >
            An exceptional parkland course in the heart of the West Midlands, 
            offering championship golf, luxury accommodation, and outstanding hospitality.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="https://www.brsgolf.com/calderfields/visitor_menu.php"
              target="_blank"
              className="bg-[#c9a96e] text-white px-8 py-4 text-sm font-medium hover:bg-[#b8985d] transition-colors duration-300 flex items-center space-x-2"
            >
              <span>Book a Tee Time</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/course"
              className="border border-white text-white px-8 py-4 text-sm font-medium hover:bg-white hover:text-[#1a1a1a] transition-colors duration-300"
            >
              Explore the Course
            </Link>
          </motion.div>

          {/* Weather & Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <WeatherWidget />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#2d4a3e] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 0.1}>
                <div className="text-center">
                  <div className="font-serif text-4xl lg:text-5xl text-[#c9a96e] mb-2">
                    {stat.number}
                  </div>
                  <div className="text-white/70 text-sm tracking-wider uppercase">
                    {stat.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                More Than Golf
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                A Complete Country Club Experience
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed">
                Whether you are here for the championship golf, a relaxing stay, 
                a special celebration, or simply great food with stunning views, 
                Calderfields offers an exceptional experience.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 0.1}>
                <div className="group">
                  <div className="w-14 h-14 bg-[#2d4a3e] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#c9a96e] transition-colors duration-300">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1a1a1a] mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[#6b6b6b] text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Course Preview Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80"
                  alt="Calderfields Golf Course"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                The Course
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                A True Test of Golf
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                From the first tee, Calderfields will question and test your golfing skills. 
                Each hole challenges your ability and increases your determination to improve.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed mb-8">
                Long undulating greens and water hazards on no fewer than five holes 
                characterise this mature parkland course. Our signature 8th hole is just 
                376 yards, but requires crossing water twice to reach the green.
              </p>
              <Link
                href="/course"
                className="inline-flex items-center space-x-2 text-[#2d4a3e] font-medium hover:text-[#c9a96e] transition-colors"
              >
                <span>Explore the Course</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Membership CTA */}
      <section className="py-20 lg:py-32 bg-[#2d4a3e] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1591491640784-3232eb6e1576?w=1920&q=80"
            alt="Golf background"
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <ScrollReveal>
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Join Our Club
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-white mb-6">
                Become a Member
              </h2>
              <p className="text-white/70 leading-relaxed mb-8">
                Calderfields continues to experience growth in membership, but we always 
                welcome newcomers. Our members are the backbone of the club, and we are 
                grateful to our loyal and friendly regulars.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/membership"
                  className="bg-[#c9a96e] text-white px-8 py-4 text-sm font-medium hover:bg-[#b8985d] transition-colors duration-300"
                >
                  View Membership Options
                </Link>
                <Link
                  href="/contact"
                  className="border border-white text-white px-8 py-4 text-sm font-medium hover:bg-white hover:text-[#2d4a3e] transition-colors duration-300"
                >
                  Enquire Now
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Find Us
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Visit Calderfields
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed">
                Conveniently located on Aldridge Road in Walsall, we are easily accessible 
                from the M6 and surrounding areas.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="aspect-[21/9] relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2420.5584090423!2d-1.9639!3d52.5853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4870a1c5e0e1e1e1%3A0x1e1e1e1e1e1e1e1e!2sCalderfields%20Golf%20%26%20Country%20Club!5e0!3m2!1sen!2suk!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, position: "absolute", top: 0, left: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Calderfields Location"
                />
              </div>
              <div className="p-8">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[#c9a96e] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-lg text-[#1a1a1a] mb-2">Address</h3>
                    <p className="text-[#6b6b6b]">
                      Lake View, Aldridge Road<br />
                      Walsall, West Midlands<br />
                      WS4 2JS
                    </p>
                    <p className="text-[#6b6b6b] mt-2 text-sm">
                      What3Words: loud.junior.button
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
