'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Dumbbell,
  Cpu,
  Sparkles,
  UserCheck,
  Heart,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: Dumbbell,
    title: 'Certified Trainers',
    description:
      'Work with certified fitness professionals who design personalized programs for your goals.',
  },
  {
    icon: Cpu,
    title: 'Modern Equipment',
    description:
      'State-of-the-art machines and free weights from leading global fitness brands.',
  },
  {
    icon: Sparkles,
    title: 'Clean Environment',
    description:
      'Pristine, hygienic spaces maintained to the highest standards for your comfort.',
  },
  {
    icon: UserCheck,
    title: 'Personal Training',
    description:
      'One-on-one coaching sessions tailored to your fitness level and objectives.',
  },
  {
    icon: Heart,
    title: 'Cardio Zone',
    description:
      'Extensive cardio area with treadmills, ellipticals, bikes, and rowing machines.',
  },
  {
    icon: Zap,
    title: 'Strength Training',
    description:
      'Full range of strength equipment including power racks, cables, and dumbbells.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding bg-black">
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
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mt-3 mb-4">
            Why Choose{' '}
            <span className="gold-gradient-text">Raise The Bar?</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            We are committed to providing an unparalleled fitness experience with
            world-class facilities and dedicated professionals.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.3 },
                }}
                className="glass rounded-xl p-6 md:p-8 group cursor-pointer hover:border-gold/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors duration-300">
                  <Icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-gold transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
