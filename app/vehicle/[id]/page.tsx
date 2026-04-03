'use client';

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import Image from 'next/image';
import { Users, BedDouble, Fuel, Settings, Check, Calendar as CalendarIcon, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

// Mock data
const vehicle = {
  id: 'v1',
  name: 'Nomad Explorer Pro',
  type: 'Camper Van',
  description: 'The Nomad Explorer Pro is our flagship camper van, designed for ultimate comfort and off-grid capabilities. Features a full kitchen, indoor shower, and solar power setup. Perfect for long road trips or remote camping.',
  images: [
    'https://picsum.photos/seed/van1_1/1200/800',
    'https://picsum.photos/seed/van1_2/800/600',
    'https://picsum.photos/seed/van1_3/800/600',
    'https://picsum.photos/seed/van1_4/800/600',
  ],
  priceRent: 120,
  priceBuy: 45000,
  specs: { seats: 4, beds: 2, fuel: 'Diesel', transmission: 'Automatic' },
  features: [
    'Queen Size Bed', 'Indoor Shower & Toilet', '2-Burner Gas Stove', 
    '130L Fridge', '400W Solar Panels', '200Ah Lithium Battery', 
    'Heater & AC', 'Awning'
  ]
};

export default function VehiclePage() {
  const [activeImage, setActiveImage] = useState(0);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Simple calculation
  const days = (startDate && endDate) ? Math.max(1, Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24))) : 0;
  const totalRent = days * vehicle.priceRent;

  return (
    <main className="min-h-screen bg-zinc-950 pt-24">
      <Navbar />
      
      <div className="container mx-auto px-4 md:px-6 py-8">
        <Link href="/" className="inline-flex items-center text-zinc-400 hover:text-orange-500 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Vehicles
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Images & Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden border border-zinc-800"
              >
                <Image
                  src={vehicle.images[activeImage]}
                  alt={vehicle.name}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="grid grid-cols-4 gap-4">
                {vehicle.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`relative h-24 md:h-32 rounded-xl overflow-hidden border-2 transition-colors ${activeImage === idx ? 'border-orange-500' : 'border-transparent hover:border-zinc-700'}`}
                  >
                    <Image src={img} alt={`Thumbnail ${idx}`} fill className="object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              <div className="mb-6">
                <p className="text-orange-500 font-medium mb-2">{vehicle.type}</p>
                <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">{vehicle.name}</h1>
                <p className="text-zinc-400 text-lg leading-relaxed">{vehicle.description}</p>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-y border-zinc-800 mb-8">
                <div className="flex flex-col items-center justify-center p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                  <Users className="w-6 h-6 text-orange-500 mb-2" />
                  <span className="text-sm text-zinc-400">Seats</span>
                  <span className="font-bold">{vehicle.specs.seats}</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                  <BedDouble className="w-6 h-6 text-orange-500 mb-2" />
                  <span className="text-sm text-zinc-400">Beds</span>
                  <span className="font-bold">{vehicle.specs.beds}</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                  <Fuel className="w-6 h-6 text-orange-500 mb-2" />
                  <span className="text-sm text-zinc-400">Fuel</span>
                  <span className="font-bold">{vehicle.specs.fuel}</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                  <Settings className="w-6 h-6 text-orange-500 mb-2" />
                  <span className="text-sm text-zinc-400">Trans</span>
                  <span className="font-bold">{vehicle.specs.transmission}</span>
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="font-heading text-2xl font-bold mb-6">Key Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {vehicle.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 text-orange-500" />
                      </div>
                      <span className="text-zinc-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Booking/Buying Widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8">
              <div className="flex justify-between items-end mb-8 pb-8 border-b border-zinc-800">
                <div>
                  <p className="text-zinc-400 mb-1">Rent from</p>
                  <p className="font-heading text-4xl font-bold">${vehicle.priceRent}<span className="text-lg text-zinc-500 font-normal">/day</span></p>
                </div>
                <div className="text-right">
                  <p className="text-zinc-400 mb-1">Buy for</p>
                  <p className="font-heading text-2xl font-bold text-zinc-300">${vehicle.priceBuy.toLocaleString()}</p>
                </div>
              </div>

              <h3 className="font-heading text-xl font-bold mb-4">Book Your Dates</h3>
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Pick-up Date</label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                    <input 
                      type="date" 
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                      style={{ colorScheme: 'dark' }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Drop-off Date</label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                    <input 
                      type="date" 
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      min={startDate}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                      style={{ colorScheme: 'dark' }}
                    />
                  </div>
                </div>
              </div>

              {days > 0 && (
                <div className="bg-zinc-950 rounded-xl p-4 mb-8 border border-zinc-800">
                  <div className="flex justify-between mb-2">
                    <span className="text-zinc-400">${vehicle.priceRent} x {days} days</span>
                    <span>${totalRent}</span>
                  </div>
                  <div className="flex justify-between mb-4">
                    <span className="text-zinc-400">Insurance & Fees</span>
                    <span>$50</span>
                  </div>
                  <div className="flex justify-between pt-4 border-t border-zinc-800 font-bold text-lg">
                    <span>Total</span>
                    <span className="text-orange-500">${totalRent + 50}</span>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <Button className="w-full h-14 text-lg">Book Now</Button>
                <Button variant="outline" className="w-full h-14 text-lg">Request Info to Buy</Button>
              </div>
              
              <p className="text-center text-xs text-zinc-500 mt-4">
                You won't be charged yet. Free cancellation up to 48 hours before pick-up.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
