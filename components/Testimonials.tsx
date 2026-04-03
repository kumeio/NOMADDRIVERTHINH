'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      quote: "Renting a van from NOMADDRIVERTHINH was the best decision for our West Coast road trip. The van was immaculate and had everything we needed.",
      author: "Sarah Jenkins",
      role: "Digital Nomad",
      image: "https://picsum.photos/seed/user1/100/100"
    },
    {
      quote: "We bought our first camper van here. The process was transparent, and the after-sales support has been phenomenal. Highly recommend!",
      author: "Mike & Elena",
      role: "Weekend Explorers",
      image: "https://picsum.photos/seed/user2/100/100"
    },
    {
      quote: "The camping container we rented for our festival weekend was a game-changer. So comfortable and easy to set up.",
      author: "David Chen",
      role: "Outdoor Enthusiast",
      image: "https://picsum.photos/seed/user3/100/100"
    }
  ];

  return (
    <section className="py-24 bg-zinc-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">Stories from the Road</h2>
          <p className="text-zinc-400 text-lg">
            Don't just take our word for it. Hear from the nomads who have experienced the freedom of our vehicles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-orange-500 fill-orange-500" />
                  ))}
                </div>
                <p className="text-zinc-300 text-lg italic mb-8">"{testimonial.quote}"</p>
              </div>
              
              <div className="flex items-center gap-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.author}
                  width={50}
                  height={50}
                  className="rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-heading font-bold">{testimonial.author}</h4>
                  <p className="text-sm text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
