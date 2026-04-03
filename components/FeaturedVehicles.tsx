'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Users, BedDouble, Fuel, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const vehicles = [
  {
    id: 'v1',
    name: 'Nomad Explorer Pro',
    type: 'Camper Van',
    image: 'https://picsum.photos/seed/van1/800/600',
    priceRent: '$120',
    priceBuy: '$45,000',
    specs: { seats: 4, beds: 2, fuel: 'Diesel' },
    tags: ['Popular', 'Automatic'],
  },
  {
    id: 'v2',
    name: 'Adventure Basecamp',
    type: 'Camping Container',
    image: 'https://picsum.photos/seed/container1/800/600',
    priceRent: '$80',
    priceBuy: '$15,000',
    specs: { seats: 0, beds: 4, fuel: 'N/A' },
    tags: ['Eco-Friendly', 'Spacious'],
  },
  {
    id: 'v3',
    name: 'Wanderlust Mini',
    type: 'Compact Van',
    image: 'https://picsum.photos/seed/van2/800/600',
    priceRent: '$95',
    priceBuy: '$32,000',
    specs: { seats: 2, beds: 2, fuel: 'Electric' },
    tags: ['EV', 'City Friendly'],
  },
];

export function FeaturedVehicles() {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">Featured Vehicles</h2>
            <p className="text-zinc-400 text-lg">
              Discover our top-rated camper vans and containers. Ready for your next adventure, whether you're renting for a weekend or buying for a lifetime.
            </p>
          </div>
          <Button variant="outline" className="shrink-0 group">
            View All Vehicles
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:border-orange-500/50 transition-colors"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {vehicle.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-zinc-950/80 backdrop-blur-md text-xs font-medium rounded-full border border-zinc-800">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-orange-500 text-sm font-medium mb-1">{vehicle.type}</p>
                    <h3 className="font-heading text-xl font-bold">{vehicle.name}</h3>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 py-4 border-y border-zinc-800 mb-6">
                  <div className="flex flex-col items-center gap-1">
                    <Users className="w-5 h-5 text-zinc-400" />
                    <span className="text-xs text-zinc-400">{vehicle.specs.seats} Seats</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 border-x border-zinc-800">
                    <BedDouble className="w-5 h-5 text-zinc-400" />
                    <span className="text-xs text-zinc-400">{vehicle.specs.beds} Beds</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Fuel className="w-5 h-5 text-zinc-400" />
                    <span className="text-xs text-zinc-400">{vehicle.specs.fuel}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-zinc-400">From</p>
                    <p className="font-heading text-2xl font-bold">{vehicle.priceRent}<span className="text-sm font-normal text-zinc-400">/day</span></p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-zinc-400">Buy for</p>
                    <p className="font-heading text-lg font-bold text-zinc-300">{vehicle.priceBuy}</p>
                  </div>
                </div>

                <Link href={`/vehicle/${vehicle.id}`} className="block">
                  <Button className="w-full">View Details</Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
