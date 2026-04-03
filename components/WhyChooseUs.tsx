'use client';

import { motion } from 'motion/react';
import { Wallet, Clock, Wrench, Globe2 } from 'lucide-react';

export function WhyChooseUs() {
  const features = [
    {
      icon: <Wallet className="w-8 h-8 text-orange-500" />,
      title: 'Affordable Pricing',
      description: 'Transparent pricing with no hidden fees. Flexible options for both renting and buying.',
    },
    {
      icon: <Clock className="w-8 h-8 text-orange-500" />,
      title: 'Flexible Rental',
      description: 'Rent for a weekend or a month. Pick up and drop off at your convenience.',
    },
    {
      icon: <Wrench className="w-8 h-8 text-orange-500" />,
      title: 'Ready-to-go Setups',
      description: 'Fully equipped vans and containers. Just bring your clothes and sense of adventure.',
    },
    {
      icon: <Globe2 className="w-8 h-8 text-orange-500" />,
      title: 'Nationwide Support',
      description: '24/7 roadside assistance and customer support wherever your journey takes you.',
    },
  ];

  return (
    <section className="py-24 bg-zinc-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">Why Choose NOMADDRIVERTHINH</h2>
          <p className="text-zinc-400 text-lg">
            We don't just provide vehicles; we provide the foundation for your next great story. Here's why thousands of nomads trust us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800 hover:border-orange-500/50 transition-colors"
            >
              <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
