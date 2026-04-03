'use client';

import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-24 bg-orange-500 relative overflow-hidden">
      {/* Abstract background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-zinc-950 mb-6 tracking-tight">
            Ready to Start Your Next Adventure?
          </h2>
          <p className="text-xl text-zinc-900 mb-10 max-w-2xl mx-auto font-medium">
            Join thousands of nomads exploring the world on their own terms. Your dream vehicle is waiting.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto bg-zinc-950 text-white hover:bg-zinc-800 group">
              Book Now
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-zinc-950 text-zinc-950 hover:bg-zinc-950 hover:text-white">
              Contact Us
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
