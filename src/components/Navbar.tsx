"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Briefcase, ChevronRight } from "lucide-react";
import { SantaHat } from "@/components/ChristmasTheme";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, targetId: string) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(`#${targetId}`, { offset: -90 });
      } else {
        const element = document.getElementById(targetId);
        if (element) {
          const headerOffset = 90; // Adjust for sticky header height + padding
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      }
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/5 transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" onClick={handleLogoClick} className="flex items-center shrink-0 group">
            <span className="relative inline-block">
              <SantaHat className="absolute top-0 -left-1 z-10 h-7 w-7 -rotate-12 pointer-events-none drop-shadow-md" />
              <Image
                src="/logo.png"
                alt="CarVibes.lk Logo"
                width={210}
                height={60}
                className="h-[60px] w-auto object-contain transition-transform group-hover:scale-[1.02]"
                priority
              />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              href="/#branches"
              onClick={(e) => handleScroll(e, "branches")}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Branches
            </Link>
            <Link
              href="/#facility"
              onClick={(e) => handleScroll(e, "facility")}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Studio
            </Link>
            <Link
              href="/#services"
              onClick={(e) => handleScroll(e, "services")}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Services
            </Link>
            <Link
              href="/#pricing"
              onClick={(e) => handleScroll(e, "pricing")}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Prices
            </Link>
            <a
              href="https://wa.me/94717188814?text=Hi%20CarVibes!%20I%20am%20interested%20in%20joining%20your%20team."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary/95 hover:scale-[1.03] orange-glow"
            >
              <Briefcase className="h-4 w-4" />
              Join Us
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden rounded-lg p-2 text-gray-400 hover:text-white focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden border-t border-white/5 bg-black/95 backdrop-blur-lg"
          >
            <div className="space-y-4 px-4 py-6">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="block text-base font-medium text-gray-300 hover:text-white py-2 border-b border-white/5"
              >
                Home
              </Link>
              <Link
                href="/#branches"
                onClick={(e) => {
                  setIsOpen(false);
                  handleScroll(e, "branches");
                }}
                className="block text-base font-medium text-gray-300 hover:text-white py-2 border-b border-white/5"
              >
                Branches
              </Link>
              <Link
                href="/#facility"
                onClick={(e) => {
                  setIsOpen(false);
                  handleScroll(e, "facility");
                }}
                className="block text-base font-medium text-gray-300 hover:text-white py-2 border-b border-white/5"
              >
                Studio
              </Link>
              <Link
                href="/#services"
                onClick={(e) => {
                  setIsOpen(false);
                  handleScroll(e, "services");
                }}
                className="block text-base font-medium text-gray-300 hover:text-white py-2 border-b border-white/5"
              >
                Services
              </Link>
              <Link
                href="/#pricing"
                onClick={(e) => {
                  setIsOpen(false);
                  handleScroll(e, "pricing");
                }}
                className="block text-base font-medium text-gray-300 hover:text-white py-2 border-b border-white/5"
              >
                Prices
              </Link>
              <a
                href="https://wa.me/94717188814?text=Hi%20CarVibes!%20I%20am%20interested%20in%20joining%20your%20team."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-base font-semibold text-white transition-all hover:bg-primary/95"
              >
                <Briefcase className="h-5 w-5" />
                Join Us
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
