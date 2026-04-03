'use client';

import Link from 'next/link';
import { Compass, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/50 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Compass className="w-8 h-8 text-orange-500" />
              <span className="font-heading font-bold text-xl tracking-tight">NOMADDRIVERTHINH</span>
            </Link>
            <p className="text-zinc-400 mb-6 max-w-sm">
              Your vehicle – your journey – your freedom. Premium camper vans and camping containers for the ultimate outdoor lifestyle.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Explore</h3>
            <ul className="space-y-4">
              <li><Link href="/rent" className="text-zinc-400 hover:text-orange-500 transition-colors">Rent a Van</Link></li>
              <li><Link href="/buy" className="text-zinc-400 hover:text-orange-500 transition-colors">Buy a Van</Link></li>
              <li><Link href="/containers" className="text-zinc-400 hover:text-orange-500 transition-colors">Camping Containers</Link></li>
              <li><Link href="/destinations" className="text-zinc-400 hover:text-orange-500 transition-colors">Destinations</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-zinc-400 hover:text-orange-500 transition-colors">About Us</Link></li>
              <li><Link href="/how-it-works" className="text-zinc-400 hover:text-orange-500 transition-colors">How It Works</Link></li>
              <li><Link href="/blog" className="text-zinc-400 hover:text-orange-500 transition-colors">Blog & Guides</Link></li>
              <li><Link href="/contact" className="text-zinc-400 hover:text-orange-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Newsletter</h3>
            <p className="text-zinc-400 mb-4">Subscribe for travel tips and exclusive offers.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-zinc-900 border border-zinc-800 rounded-full px-4 py-2 w-full focus:outline-none focus:border-orange-500 transition-colors text-sm"
              />
              <button type="submit" className="bg-orange-500 text-white rounded-full px-6 py-2 text-sm font-medium hover:bg-orange-600 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800/50 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>&copy; {new Date().getFullYear()} NOMADDRIVERTHINH. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-zinc-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-zinc-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
