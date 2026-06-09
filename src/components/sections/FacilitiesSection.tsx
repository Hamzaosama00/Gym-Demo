'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Heart,
  Dumbbell,
  Move,
  UserCheck,
  Weight,
  Lock,
  Apple,
  Users,
} from 'lucide-react';

const facilities = [
  {
    icon: Heart,
    title: 'Cardio Area',
    description:
      'Treadmills, ellipticals, and bikes for effective cardiovascular training.',
  },
  {
    icon: Dumbbell,
    title: 'Strength Training Zone',
    description:
      'Comprehensive strength equipment for building muscle and endurance.',
  },
  {
    icon: Move,
    title: 'Functional Training Area',
    description:
      'Open space for functional movements, HIIT, and dynamic workouts.',
  },
  {
    icon: UserCheck,
    title: 'Personal Training',
    description:
      'Dedicated space for one-on-one coaching with expert trainers.',
  },
  {
    icon: Weight,
    title: 'Weightlifting Equipment',
    description:
      'Olympic bars, plates, and power racks for serious lifters.',
  },
  {
    icon: Lock,
    title: 'Locker Rooms',
    description:
      'Secure, clean locker rooms with showers and changing areas.',
  },
  {
    icon: Apple,
    title: 'Nutrition Guidance',
    description:
      'Expert nutrition counseling to complement your training program.',
  },
  {
    icon: Users,
    title: 'Group Classes',
    description:
      'Energizing group sessions including yoga, spin, and CrossFit.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function FacilitiesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="facilities" className="section-padding bg-[#111111]">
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
            Our Facilities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mt-3 mb-4">
            Our Premium{' '}
            <span className="gold-gradient-text">Facilities</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            Experience world-class fitness amenities designed for your success
          </p>
        </motion.div>

        {/* Facility Cards Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {facilities.map((facility) => {
            const Icon = facility.icon;
            return (
              <motion.div
                key={facility.title}
                variants={cardVariants}
                whileHover={{
                  scale: 1.03,
                  transition: { duration: 0.3 },
                }}
                className="glass rounded-xl p-6 group cursor-pointer hover:border-gold/40 transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors duration-300">
                  <Icon className="h-7 w-7 text-gold group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2 group-hover:text-gold transition-colors duration-300">
                  {facility.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {facility.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
