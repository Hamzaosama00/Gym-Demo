'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, ArrowRight } from 'lucide-react';

interface PricingPlan {
  title: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
  buttonStyle: 'filled' | 'outline';
}

const plans: PricingPlan[] = [
  {
    title: 'Basic',
    price: '3,000',
    period: '/month',
    features: ['Gym Access', 'Cardio Equipment', 'Locker Access'],
    buttonStyle: 'outline',
  },
  {
    title: 'Premium',
    price: '5,000',
    period: '/month',
    features: ['Full Gym Access', 'Personal Guidance', 'Group Classes'],
    popular: true,
    buttonStyle: 'filled',
  },
  {
    title: 'Elite',
    price: '8,000',
    period: '/month',
    features: ['Everything Included', 'Personal Trainer', 'Customized Plans'],
    buttonStyle: 'outline',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.15,
      ease: 'easeOut',
    },
  }),
};

export default function MembershipSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="membership" className="section-padding bg-black">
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
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mt-3 mb-4">
            Membership{' '}
            <span className="gold-gradient-text">Plans</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            Choose the plan that fits your fitness journey
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
              className={`relative glass rounded-2xl p-6 md:p-8 flex flex-col ${
                plan.popular
                  ? 'border-gold/50 gold-glow md:scale-105'
                  : 'hover:border-gold/30'
              } transition-all duration-300`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-gold text-white font-semibold px-4 py-1 text-sm">
                    Most Popular
                  </Badge>
                </div>
              )}

              {/* Plan Title */}
              <h3 className="text-xl font-semibold text-white mb-2">
                {plan.title}
              </h3>

              {/* Price */}
              <div className="mb-6">
                <span className="text-gray-400 text-sm">PKR</span>
                <span className="text-4xl md:text-5xl font-bold text-white ml-1">
                  {plan.price}
                </span>
                <span className="text-gray-400 text-sm">{plan.period}</span>
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mb-6" />

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Check className="h-3 w-3 text-gold" />
                    </div>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Button */}
              <Button
                onClick={() => handleScroll('#contact')}
                className={`w-full py-6 text-base font-semibold cursor-pointer group ${
                  plan.buttonStyle === 'filled'
                    ? 'bg-gold hover:bg-gold-light text-white'
                    : 'border border-gold/40 text-gold hover:bg-gold/10 hover:border-gold bg-transparent'
                }`}
                variant={plan.buttonStyle === 'outline' ? 'outline' : 'default'}
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
