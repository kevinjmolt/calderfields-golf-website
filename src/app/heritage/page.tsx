"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const timeline = [
  {
    year: "1983",
    title: "The Beginning",
    description: "Calderfields Golf Club was established, creating a new home for golf in the Walsall area. The course was designed to challenge golfers of all abilities while showcasing the natural beauty of the West Midlands landscape.",
  },
  {
    year: "1990s",
    title: "Growing the Club",
    description: "Throughout the 1990s, the club continued to grow its membership and reputation. The parkland course matured beautifully, with trees establishing themselves and the character of each hole developing over time.",
  },
  {
    year: "2000s",
    title: "Expanding Facilities",
    description: "The club expanded its facilities to include enhanced clubhouse amenities, improved practice facilities, and better hospitality offerings for members and visitors alike.",
  },
  {
    year: "2010s",
    title: "Hotel & Events",
    description: "The addition of hotel accommodation transformed Calderfields into a true country club destination. The 20 modern rooms overlooking the 18th fairway provided a new dimension to the club's offerings.",
  },
  {
    year: "Today",
    title: "A Modern Classic",
    description: "Today, Calderfields stands as one of the premier golf destinations in the West Midlands. The club continues to invest in its facilities while maintaining the traditional values and welcoming atmosphere that have defined it for over 40 years.",
  },
];

export default function HeritagePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1920&q=80"
            alt="Calderfields Heritage"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-serif text-5xl lg:text-6xl mb-4">Our Heritage</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Over 40 years of golfing tradition in the West Midlands
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Since 1983
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                A Legacy of Golf
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                Calderfields Golf & Country Club has been a cornerstone of the Walsall golfing 
                community for over four decades. From our humble beginnings in 1983, we have 
                grown into one of the region's most respected golf destinations.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                Our mature parkland course has developed character and challenge over the years, 
                with each tree that has grown and each green that has matured adding to the 
                unique personality of Calderfields.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed">
                Throughout our history, we have remained committed to providing exceptional 
                golfing experiences, warm hospitality, and a welcoming atmosphere for golfers 
                of all abilities.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80"
                  alt="Golf Course History"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Our Journey
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                The Calderfields Story
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#c9a96e]/30 md:-translate-x-px" />

            {timeline.map((item, index) => (
              <ScrollReveal key={item.year} delay={index * 0.1}>
                <div className={`relative flex items-start mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-[#c9a96e] rounded-full mt-2 md:-translate-x-1.5" />
                  
                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <span className="text-[#c9a96e] font-serif text-2xl">{item.year}</span>
                    <h3 className="font-serif text-xl text-[#1a1a1a] mt-1 mb-2">{item.title}</h3>
                    <p className="text-[#6b6b6b] text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-32 bg-[#2d4a3e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Our Values
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-white mb-6">
                What We Stand For
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0}>
              <div className="text-center">
                <h3 className="font-serif text-2xl text-white mb-4">Tradition</h3>
                <p className="text-white/70">
                  We honour the traditions of golf while embracing modern amenities and service 
                  standards that today's golfers expect.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="text-center">
                <h3 className="font-serif text-2xl text-white mb-4">Community</h3>
                <p className="text-white/70">
                  Our members are the backbone of Calderfields. We foster a friendly, welcoming 
                  environment where lasting friendships are formed.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="text-center">
                <h3 className="font-serif text-2xl text-white mb-4">Excellence</h3>
                <p className="text-white/70">
                  From course maintenance to hospitality, we strive for excellence in everything 
                  we do to ensure every visit exceeds expectations.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Respect in Golf */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                England Golf
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Respect in Golf
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                Calderfields Golf and Country Club are pleased to announce that they are fully 
                committed to supporting England Golf's 'Respect in Golf' initiative.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                This commitment means we actively promote:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-3">
                  <span className="w-1.5 h-1.5 bg-[#c9a96e] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-[#6b6b6b]">Respect for the course and its maintenance</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-1.5 h-1.5 bg-[#c9a96e] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-[#6b6b6b]">Respect for fellow golfers</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-1.5 h-1.5 bg-[#c9a96e] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-[#6b6b6b]">Respect for the rules and spirit of the game</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-1.5 h-1.5 bg-[#c9a96e] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-[#6b6b6b]">Inclusivity and accessibility in golf</span>
                </li>
              </ul>
              <p className="text-[#6b6b6b] leading-relaxed">
                We believe that golf is a game for everyone, and we are dedicated to ensuring 
                that Calderfields remains a welcoming environment for all who wish to play.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1591491640784-3232eb6e1576?w=800&q=80"
                  alt="Respect in Golf"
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
