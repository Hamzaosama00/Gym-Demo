'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { Instagram, Twitter, Facebook } from 'lucide-react';

interface Trainer {
  name: string;
  specialty: string;
  experience: string;
  image: string;
}

const trainers: Trainer[] = [
  {
    name: 'Ahmed Khan',
    specialty: 'Strength Coach',
    experience: '8 Years Experience',
    image: '/images/trainer-1.png',
  },
  {
    name: 'Omar Siddiqui',
    specialty: 'Fitness Trainer',
    experience: '6 Years Experience',
    image: '/images/trainer-2.png',
  },
  {
    name: 'Sara Malik',
    specialty: 'Yoga & Wellness',
    experience: '5 Years Experience',
    image: '/images/trainer-3.png',
  },
  {
    name: 'Bilal Raza',
    specialty: 'CrossFit Coach',
    experience: '7 Years Experience',
    image: '/images/trainer-1.png',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function TrainersSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="trainers" className="section-padding bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-gold text-sm font-semibold uppercase tracking-widest">
            Our Team
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mt-3 mb-4">
            Meet Our Expert{' '}
            <span className="gold-gradient-text">Trainers</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            Certified professionals dedicated to your fitness goals
          </p>
        </motion.div>

        {/* Trainer Cards Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {trainers.map((trainer) => (
            <motion.div
              key={trainer.name}
              variants={cardVariants}
              whileHover={{
                y: -6,
                transition: { duration: 0.3 },
              }}
              className="glass rounded-xl overflow-hidden group cursor-pointer hover:border-gold/40 transition-all duration-300"
            >
              {/* Trainer Image */}
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white group-hover:text-gold transition-colors duration-300">
                  {trainer.name}
                </h3>
                <p className="text-gold text-sm font-medium mt-1">
                  {trainer.specialty}
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  {trainer.experience}
                </p>

                {/* Social Icons */}
                <div className="flex items-center gap-3 mt-4">
                  <button
                    className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold/20 transition-colors cursor-pointer"
                    aria-label={`${trainer.name} Instagram`}
                  >
                    <Instagram className="h-4 w-4 text-gray-400 hover:text-gold" />
                  </button>
                  <button
                    className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold/20 transition-colors cursor-pointer"
                    aria-label={`${trainer.name} Twitter`}
                  >
                    <Twitter className="h-4 w-4 text-gray-400 hover:text-gold" />
                  </button>
                  <button
                    className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold/20 transition-colors cursor-pointer"
                    aria-label={`${trainer.name} Facebook`}
                  >
                    <Facebook className="h-4 w-4 text-gray-400 hover:text-gold" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
