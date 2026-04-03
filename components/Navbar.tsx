'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Compass, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Rent', href: '/rent' },
    { name: 'Buy', href: '/buy' },
    { name: 'Containers', href: '/containers' },
    { name: 'How It Works', href: '/how-it-works' },
  ];

  return (
    <>
      <AnimatePresence>
        {showBanner && (
          <motion.div 
            initial={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-orange-500 text-zinc-950 py-2 px-4 text-center text-sm font-medium flex items-center justify-center gap-2 relative z-50"
          >
            <Tag className="w-4 h-4" />
            <span>Limited Time: Get 15% off all summer rentals! Use code <strong>SUMMER26</strong></span>
            <button 
              onClick={() => setShowBanner(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-300 ${showBanner ? 'top-[36px]' : 'top-0'} ${
          isScrolled ? 'bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 z-50">
            <Compass className="w-8 h-8 text-orange-500" />
            <span className="font-heading font-bold text-xl tracking-tight">NOMADDRIVERTHINH</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-300 hover:text-orange-500 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="hidden lg:inline-flex">Log In</Button>
            <Button>Book Now</Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden z-50 p-2 text-zinc-300 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Mobile Nav */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-0 left-0 right-0 h-screen bg-zinc-950 flex flex-col items-center justify-center gap-8 pt-20"
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-2xl font-heading font-medium text-zinc-300 hover:text-orange-500 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="flex flex-col gap-4 w-full px-8 mt-8">
                  <Button variant="outline" className="w-full" onClick={() => setIsMobileMenuOpen(false)}>Log In</Button>
                  <Button className="w-full" onClick={() => setIsMobileMenuOpen(false)}>Book Now</Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
