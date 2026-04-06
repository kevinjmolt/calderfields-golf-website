"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/course", label: "The Course" },
  { href: "/membership", label: "Membership" },
  { href: "/visit", label: "Visit" },
  { href: "/clubhouse", label: "Clubhouse" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#f8f6f1]/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <span
                className={`font-serif text-xl sm:text-2xl font-semibold transition-colors duration-300 ${
                  isScrolled ? "text-[#2d4a3e]" : "text-white"
                }`}
              >
                Calderfields
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-300 hover:text-[#c9a96e] ${
                    isScrolled ? "text-[#1a1a1a]" : "text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA & Phone */}
            <div className="hidden lg:flex items-center space-x-6">
              <a
                href="tel:01922632243"
                className={`flex items-center space-x-2 text-sm transition-colors duration-300 ${
                  isScrolled ? "text-[#1a1a1a]" : "text-white"
                }`}
              >
                <Phone className="w-4 h-4" />
                <span>01922 632 243</span>
              </a>
              <Link
                href="https://www.brsgolf.com/calderfields/visitor_menu.php"
                target="_blank"
                className="bg-[#c9a96e] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#b8985d] transition-colors duration-300"
              >
                Book Tee Time
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 transition-colors duration-300 ${
                isScrolled ? "text-[#1a1a1a]" : "text-white"
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#2d4a3e] pt-24 lg:hidden"
          >
            <nav className="flex flex-col items-center space-y-6 py-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white text-xl font-serif hover:text-[#c9a96e] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:01922632243"
                className="flex items-center space-x-2 text-white mt-4"
              >
                <Phone className="w-5 h-5" />
                <span>01922 632 243</span>
              </a>
              <Link
                href="https://www.brsgolf.com/calderfields/visitor_menu.php"
                target="_blank"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-[#c9a96e] text-white px-8 py-3 text-base font-medium hover:bg-[#b8985d] transition-colors mt-4"
              >
                Book Tee Time
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
