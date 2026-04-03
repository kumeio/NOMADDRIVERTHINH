'use client';

import { motion } from 'motion/react';
import { Star, Users, Map, ShieldCheck } from 'lucide-react';

export function TrustSignals() {
  const stats = [
    { icon: <Users className="w-6 h-6 text-orange-500" />, value: '10k+', label: 'Happy Nomads' },
    { icon: <Map className="w-6 h-6 text-orange-500" />, value: '500+', label: 'Vehicles Available' },
    { icon: <Star className="w-6 h-6 text-orange-500" />, value: '4.9/5', label: 'Average Rating' },
    { icon: <ShieldCheck className="w-6 h-6 text-orange-500" />, value: '100%', label: 'Fully Insured' },
  ];

  return (
    <section className="py-12 bg-zinc-950 border-b border-zinc-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center space-y-3"
            >
              <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800">
                {stat.icon}
              </div>
              <div>
                <h4 className="font-heading font-bold text-2xl md:text-3xl text-white">{stat.value}</h4>
                <p className="text-sm text-zinc-400 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
