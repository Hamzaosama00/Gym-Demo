'use client';

import { Instagram, Facebook, Twitter, Youtube, Dumbbell } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
];

const membershipLinks = [
  { label: 'Basic', href: '#membership' },
  { label: 'Premium', href: '#membership' },
  { label: 'Elite', href: '#membership' },
];

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Column 1: Logo & Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell className="h-6 w-6 text-gold" />
              <span className="font-heading text-xl font-bold gold-gradient-text">
                RAISE THE BAR
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium fitness experience in the heart of Karachi. Transform your
              body and elevate your lifestyle with expert guidance.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold/20 transition-colors"
                  >
                    <Icon className="h-4 w-4 text-gray-400 hover:text-gold transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="text-gray-400 text-sm hover:text-gold transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Membership */}
          <div>
            <h4 className="text-white font-semibold mb-4">Membership</h4>
            <ul className="space-y-2">
              {membershipLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="text-gray-400 text-sm hover:text-gold transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm">
                +92 300 1234567
              </li>
              <li className="text-gray-400 text-sm">
                info@raisethebar.pk
              </li>
              <li className="text-gray-400 text-sm">
                DHA Phase 5, Karachi, Pakistan
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent my-8 md:my-10" />

        {/* Copyright */}
        <div className="text-center">
          <p className="text-gray-500 text-sm">
            © 2026 Raise The Bar Gym &amp; Fitness. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
