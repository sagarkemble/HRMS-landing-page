import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const benefitsList = [
  'All-in-One HR Solution',
  'Automated HR Processes',
  'User-Friendly Interface',
  'Real-Time Accessibility (web + mobile)',
  'WhatsApp Integration',
  'Email Automation',
  'Live GPS Location Tracking',
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-[var(--color-brand-light-tint)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Column: Heading & Context */}
        <div>
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading mb-6 text-[var(--color-brand-navy)] leading-tight"
          >
            Why Choose YourHRMS for Your Business?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 mb-8"
          >
            Designed to save you time and money, our platform scales with your business to provide top-tier HR automation and employee lifecycle management.
          </motion.p>
        </div>

        {/* Right Column: Checklist */}
        <div className="space-y-4">
          {benefitsList.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-sm border border-gray-100"
            >
              <CheckCircle2 className="w-6 h-6 text-[var(--color-brand-green)] flex-shrink-0" />
              <span className="font-semibold text-[var(--color-brand-navy)] text-lg">
                {benefit}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
