"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-[#f8f6f1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Column 1: About */}
          <div>
            <h3 className="font-serif text-2xl mb-6">Calderfields</h3>
            <p className="text-[#f8f6f1]/70 text-sm leading-relaxed mb-6">
              Established in 1983, Calderfields Golf & Country Club offers an 
              exceptional 18-hole parkland course, hotel accommodation, and 
              outstanding hospitality in the heart of the West Midlands.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/Calderfields/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f8f6f1]/70 hover:text-[#c9a96e] transition-colors"
                aria-label="Facebook"
              >
                <Globe className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/calderfields_golf_club/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f8f6f1]/70 hover:text-[#c9a96e] transition-colors"
                aria-label="Instagram"
              >
                <Globe className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com/CalderfieldsGCC"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f8f6f1]/70 hover:text-[#c9a96e] transition-colors"
                aria-label="Twitter"
              >
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/course" className="text-[#f8f6f1]/70 text-sm hover:text-[#c9a96e] transition-colors">
                  The Course
                </Link>
              </li>
              <li>
                <Link href="/membership" className="text-[#f8f6f1]/70 text-sm hover:text-[#c9a96e] transition-colors">
                  Membership
                </Link>
              </li>
              <li>
                <Link href="/visit" className="text-[#f8f6f1]/70 text-sm hover:text-[#c9a96e] transition-colors">
                  Visitor Information
                </Link>
              </li>
              <li>
                <Link href="/clubhouse" className="text-[#f8f6f1]/70 text-sm hover:text-[#c9a96e] transition-colors">
                  Clubhouse & Dining
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#f8f6f1]/70 text-sm hover:text-[#c9a96e] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Facilities */}
          <div>
            <h4 className="font-serif text-lg mb-6">Facilities</h4>
            <ul className="space-y-3">
              <li>
                <span className="text-[#f8f6f1]/70 text-sm">18-Hole Championship Course</span>
              </li>
              <li>
                <span className="text-[#f8f6f1]/70 text-sm">Hotel Accommodation</span>
              </li>
              <li>
                <span className="text-[#f8f6f1]/70 text-sm">Lakeview Restaurant</span>
              </li>
              <li>
                <span className="text-[#f8f6f1]/70 text-sm">Wedding Venue</span>
              </li>
              <li>
                <span className="text-[#f8f6f1]/70 text-sm">Conference Facilities</span>
              </li>
              <li>
                <span className="text-[#f8f6f1]/70 text-sm">Pro Shop</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-serif text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#c9a96e] flex-shrink-0 mt-0.5" />
                <span className="text-[#f8f6f1]/70 text-sm">
                  Lake View, Aldridge Road<br />
                  Walsall, West Midlands<br />
                  WS4 2JS
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#c9a96e] flex-shrink-0" />
                <a href="tel:01922632243" className="text-[#f8f6f1]/70 text-sm hover:text-[#c9a96e] transition-colors">
                  01922 632 243
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#c9a96e] flex-shrink-0" />
                <a href="mailto:bookings@calderfieldsgolfclub.co.uk" className="text-[#f8f6f1]/70 text-sm hover:text-[#c9a96e] transition-colors">
                  bookings@calderfieldsgolfclub.co.uk
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#f8f6f1]/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#f8f6f1]/50 text-sm">
            © {new Date().getFullYear()} Calderfields Golf & Country Club. All rights reserved.
          </p>
          <p className="text-[#f8f6f1]/50 text-sm mt-2 md:mt-0">
            Built by <span className="text-[#c9a96e]">355 Solutions</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
