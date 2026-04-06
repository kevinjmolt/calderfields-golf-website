"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flag, Droplets, Trees, Ruler } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const holeHighlights = [
  {
    hole: "8th",
    name: "The Signature",
    description: "Just 376 yards, but requires crossing water twice. A long straight drive is essential to make par.",
    par: 4,
    yards: 376,
  },
  {
    hole: "18th",
    name: "The Finish",
    description: "A dramatic closing hole with the clubhouse and hotel overlooking the fairway.",
    par: 4,
    yards: 410,
  },
];

const courseFeatures = [
  {
    icon: Flag,
    title: "18 Holes",
    description: "Championship parkland course",
  },
  {
    icon: Ruler,
    title: "6,509 Yards",
    description: "From the white tees",
  },
  {
    icon: Droplets,
    title: "Water Hazards",
    description: "On 5 challenging holes",
  },
  {
    icon: Trees,
    title: "Mature Parkland",
    description: "Established 1983",
  },
];

export default function CoursePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1920&q=80"
            alt="Calderfields Golf Course"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-serif text-5xl lg:text-6xl mb-4">The Course</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            A mature parkland course that challenges and rewards in equal measure
          </p>
        </div>
      </section>

      {/* Course Overview */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Championship Golf
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                A True Test of Skill
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                From the first tee, the course at Calderfields will question and test your golfing skills. 
                Each hole challenges your ability and increases your determination to improve your skill further.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed mb-6">
                Long undulating greens and water hazards on no fewer than five holes characterise this 
                mature parkland course. At 6,509 yards and par 73 from the white tees, it offers a 
                stern but fair examination of your game.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed">
                The reasonably open terrain allows you to attack from the tee, but strategic positioning 
                is required to navigate the water hazards successfully.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {courseFeatures.map((feature) => (
                  <div key={feature.title} className="bg-white p-6 rounded-lg shadow-sm">
                    <feature.icon className="w-8 h-8 text-[#2d4a3e] mb-4" />
                    <h3 className="font-serif text-lg text-[#1a1a1a] mb-1">{feature.title}</h3>
                    <p className="text-[#6b6b6b] text-sm">{feature.description}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Scorecard */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Course Details
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Scorecard
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#2d4a3e] text-white">
                    <th className="p-4 font-serif">Tee</th>
                    <th className="p-4 font-serif">Par</th>
                    <th className="p-4 font-serif">SSS</th>
                    <th className="p-4 font-serif">Yards</th>
                    <th className="p-4 font-serif">Slope</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#f8f6f1]">
                    <td className="p-4 font-medium">White</td>
                    <td className="p-4">73</td>
                    <td className="p-4">73</td>
                    <td className="p-4">6,509</td>
                    <td className="p-4">126</td>
                  </tr>
                  <tr className="border-b border-[#f8f6f1]">
                    <td className="p-4 font-medium">Yellow</td>
                    <td className="p-4">72</td>
                    <td className="p-4">70</td>
                    <td className="p-4">6,123</td>
                    <td className="p-4">123</td>
                  </tr>
                  <tr className="border-b border-[#f8f6f1]">
                    <td className="p-4 font-medium">Red</td>
                    <td className="p-4">72</td>
                    <td className="p-4">72</td>
                    <td className="p-4">5,458</td>
                    <td className="p-4">128</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Signature Holes */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Highlights
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Signature Holes
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {holeHighlights.map((hole, index) => (
              <ScrollReveal key={hole.hole} delay={index * 0.1}>
                <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                  <div className="relative aspect-video">
                    <Image
                      src={`https://images.unsplash.com/photo-${index === 0 ? "1535131749006-b7f58c99034b" : "1591491640784-3232eb6e1576"}?w=800&q=80`}
                      alt={`Hole ${hole.hole}`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-[#c9a96e] text-white px-4 py-2 font-serif text-lg">
                      Hole {hole.hole}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-2xl text-[#1a1a1a] mb-2">{hole.name}</h3>
                    <div className="flex space-x-4 mb-4 text-sm text-[#6b6b6b]">
                      <span>Par {hole.par}</span>
                      <span>{hole.yards} yards</span>
                    </div>
                    <p className="text-[#6b6b6b] leading-relaxed">{hole.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32 bg-[#2d4a3e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-4xl lg:text-5xl text-white mb-6">
              Ready to Play?
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto mb-8">
              Book your tee time online or contact us to arrange your visit to Calderfields.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="https://www.brsgolf.com/calderfields/visitor_menu.php"
                target="_blank"
                className="bg-[#c9a96e] text-white px-8 py-4 text-sm font-medium hover:bg-[#b8985d] transition-colors duration-300 flex items-center space-x-2"
              >
                <span>Book a Tee Time</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/visit"
                className="border border-white text-white px-8 py-4 text-sm font-medium hover:bg-white hover:text-[#2d4a3e] transition-colors duration-300"
              >
                Visitor Information
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
