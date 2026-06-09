'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { Eye } from 'lucide-react';

interface GalleryImage {
  src: string;
  alt: string;
  span: string;
}

const galleryImages: GalleryImage[] = [
  {
    src: '/images/gallery-interior.png',
    alt: 'Gym interior overview',
    span: 'sm:col-span-2 sm:row-span-1',
  },
  {
    src: '/images/gallery-cardio.png',
    alt: 'Cardio equipment area',
    span: '',
  },
  {
    src: '/images/gallery-weights.png',
    alt: 'Weightlifting area',
    span: '',
  },
  {
    src: '/images/gallery-training.png',
    alt: 'Personal training session',
    span: 'sm:row-span-2',
  },
  {
    src: '/images/gallery-workout.png',
    alt: 'Group workout session',
    span: 'sm:row-span-2',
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
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function GallerySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="gallery" className="section-padding bg-[#111111]">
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
            Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mt-3 mb-4">
            Our Gym{' '}
            <span className="gold-gradient-text">Gallery</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            Take a look inside our premium fitness center
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px] sm:auto-rows-[220px]"
        >
          {galleryImages.map((image) => (
            <motion.div
              key={image.src}
              variants={cardVariants}
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
              className={`relative rounded-xl overflow-hidden group cursor-pointer ${image.span}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-gold/20 backdrop-blur-sm flex items-center justify-center">
                    <Eye className="h-6 w-6 text-gold" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
