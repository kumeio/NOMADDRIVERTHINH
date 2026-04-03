'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export function Lifestyle() {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
              Wake Up to a New View Every Day
            </h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Experience the true meaning of freedom. Whether you're chasing the surf, exploring national parks, or finding a quiet spot to work remotely, our vehicles are built to take you there comfortably and reliably.
            </p>
            <ul className="space-y-4 mb-8">
              {['Off-grid capabilities for remote stays', 'Comfortable sleeping arrangements', 'Fully equipped kitchens for home-cooked meals anywhere', 'Ample storage for all your gear'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  </div>
                  <span className="text-zinc-300">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[500px] rounded-3xl overflow-hidden border border-zinc-800"
          >
            <Image
              src="https://picsum.photos/seed/lifestyle/800/1000"
              alt="Van life lifestyle"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
