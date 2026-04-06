"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&q=80",
    alt: "Golf Course Aerial View",
    category: "Course",
  },
  {
    src: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80",
    alt: "Fairway and Green",
    category: "Course",
  },
  {
    src: "https://images.unsplash.com/photo-1591491640784-3232eb6e1576?w=800&q=80",
    alt: "Golfers on the Course",
    category: "Golf",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    alt: "Clubhouse Exterior",
    category: "Clubhouse",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    alt: "Restaurant Interior",
    category: "Dining",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    alt: "Clubhouse Bar",
    category: "Clubhouse",
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    alt: "Wedding Venue",
    category: "Events",
  },
  {
    src: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
    alt: "Hotel Room",
    category: "Hotel",
  },
  {
    src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
    alt: "Conference Room",
    category: "Events",
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-[#2d4a3e]">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-serif text-5xl lg:text-6xl mb-4">Gallery</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Explore Calderfields through our photo gallery
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[#c9a96e] text-sm tracking-[0.2em] uppercase mb-4">
                Visual Tour
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
                Experience Calderfields
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed">
                Take a visual journey through our championship course, elegant clubhouse, 
                and exceptional facilities.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <ScrollReveal key={index} delay={index * 0.05}>
                <div className="group relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[#c9a96e] text-xs tracking-wider uppercase">
                      {image.category}
                    </span>
                    <h3 className="text-white font-serif text-lg">{image.alt}</h3>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
              See It For Yourself
            </h2>
            <p className="text-[#6b6b6b] max-w-2xl mx-auto mb-8">
              Pictures can only tell part of the story. We invite you to visit Calderfields 
              and experience our facilities firsthand.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:01922632243"
                className="bg-[#c9a96e] text-white px-8 py-4 text-sm font-medium hover:bg-[#b8985d] transition-colors duration-300"
              >
                Call to Arrange a Visit
              </a>
              <a
                href="https://www.brsgolf.com/calderfields/visitor_menu.php"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#2d4a3e] text-[#2d4a3e] px-8 py-4 text-sm font-medium hover:bg-[#2d4a3e] hover:text-white transition-colors duration-300"
              >
                Book a Round
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
