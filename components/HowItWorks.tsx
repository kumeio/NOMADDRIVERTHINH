'use client';

import { motion } from 'motion/react';

export function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Choose Your Vehicle',
      description: 'Browse our curated selection of premium camper vans and camping containers tailored for your needs.',
    },
    {
      number: '02',
      title: 'Book or Buy',
      description: 'Select your dates for a rental, or start the purchase process online with our transparent pricing.',
    },
    {
      number: '03',
      title: 'Start Your Journey',
      description: 'Pick up your fully-equipped vehicle and hit the road. Your adventure begins now.',
    },
  ];

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">How It Works</h2>
          <p className="text-zinc-400 text-lg">
            Getting on the road has never been easier. Three simple steps to your next adventure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-zinc-800 via-orange-500/50 to-zinc-800"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-zinc-900 border-2 border-zinc-800 flex items-center justify-center mb-8 relative z-10 group hover:border-orange-500 transition-colors">
                <span className="font-heading text-3xl font-bold text-orange-500">{step.number}</span>
              </div>
              <h3 className="font-heading text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-zinc-400 leading-relaxed max-w-sm">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
