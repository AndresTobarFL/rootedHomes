'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteContent } from '@/lib/content';

interface HeaderProps {
  className?: string;
}

export default function Header({ className = '' }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu when clicking outside or pressing Escape
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`bg-white shadow-sm border-b border-brand-green-100 ${className}`} role="banner">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:ring-offset-2 rounded-lg">
            <Image
              src={siteContent.branding.logo.src}
              alt={siteContent.branding.logo.alt}
              width={siteContent.branding.logo.width}
              height={siteContent.branding.logo.height}
              className="w-8 h-8 lg:w-10 lg:h-10"
            />
            <span className="text-xl lg:text-2xl font-serif font-semibold text-brand-dark">
              {siteContent.branding.siteName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" role="navigation" aria-label="Main navigation">
            {siteContent.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-brand-dark hover:text-brand-green-600 transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:ring-offset-2 rounded px-2 py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-brand-green-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:ring-offset-2"
            aria-label={isMobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span
                className={`block w-5 h-0.5 bg-brand-dark transition-all duration-300 ${
                  isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-brand-dark transition-all duration-300 mt-1 ${
                  isMobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-brand-dark transition-all duration-300 mt-1 ${
                  isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          id="mobile-menu"
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen
              ? 'max-h-64 opacity-100 pb-4'
              : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <nav className="flex flex-col space-y-2 pt-4 border-t border-brand-green-100" role="navigation" aria-label="Mobile navigation">
            {siteContent.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="block px-4 py-3 text-brand-dark hover:text-brand-green-600 hover:bg-brand-green-50 rounded-lg transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:ring-offset-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}