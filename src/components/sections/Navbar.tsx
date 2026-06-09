'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Membership', href: '#membership' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-strong shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.button
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="font-heading text-xl md:text-2xl font-bold gold-gradient-text tracking-wide">
              RAISE THE BAR
            </span>
          </motion.button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <motion.button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="relative px-3 py-2 text-sm font-medium text-gray-300 hover:text-gold transition-colors duration-300 cursor-pointer"
                whileHover={{ y: -1 }}
              >
                {item.label}
              </motion.button>
            ))}
            <Button
              onClick={() => handleNavClick('#membership')}
              className="ml-4 bg-gold text-white hover:bg-gold-light font-semibold cursor-pointer"
            >
              Join Now
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:text-gold cursor-pointer"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-black/95 backdrop-blur-xl border-red-800/30 w-72"
            >
              <div className="flex flex-col gap-2 mt-8">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-heading text-lg font-bold gold-gradient-text">
                    RAISE THE BAR
                  </span>
                </div>
                {navItems.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <button
                      onClick={() => handleNavClick(item.href)}
                      className="flex items-center px-4 py-3 text-gray-300 hover:text-gold hover:bg-gold/5 rounded-lg transition-all duration-300 text-left cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </SheetClose>
                ))}
                <div className="mt-4 px-4">
                  <Button
                    onClick={() => handleNavClick('#membership')}
                    className="w-full bg-gold text-white hover:bg-gold-light font-semibold cursor-pointer"
                  >
                    Join Now
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}
