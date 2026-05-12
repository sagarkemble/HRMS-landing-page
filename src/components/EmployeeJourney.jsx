import { motion } from 'framer-motion';

const stages = [
  { id: 1, title: 'Recruit', desc: 'Find top talent' },
  { id: 2, title: 'Onboard', desc: 'Seamless integration' },
  { id: 3, title: 'Develop', desc: 'Training & goals' },
  { id: 4, title: 'Transition', desc: 'Role changes' },
  { id: 5, title: 'Retain', desc: 'Engagement & perks' },
  { id: 6, title: 'Exit', desc: 'Smooth offboarding' },
];

export default function EmployeeJourney() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold font-heading mb-4 text-[var(--color-brand-navy)]"
          >
            The Complete Employee Journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Manage every phase of your employees' time at your company with our comprehensive tools.
          </motion.p>
        </div>

        <div className="relative mt-20">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 -translate-y-1/2 hidden lg:block">
            <svg width="100%" height="100%" preserveAspectRatio="none">
              <motion.line
                x1="0"
                y1="50%"
                x2="100%"
                y2="50%"
                stroke="var(--color-brand-green)"
                strokeWidth="2"
                strokeDasharray="8 8"
                initial={{ pathLength: 0, opacity: 0.2 }}
                whileInView={{ pathLength: 1, opacity: 0.5 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            </svg>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative z-10">
            {stages.map((stage, index) => (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group flex flex-col items-center text-center cursor-default bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-[var(--color-brand-green)]/30 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--color-brand-light-tint)] text-[var(--color-brand-navy)] flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-[var(--color-brand-green)] group-hover:text-white transition-colors">
                  {stage.id}
                </div>
                <h3 className="font-heading font-semibold text-[var(--color-brand-navy)] mb-1">
                  {stage.title}
                </h3>
                <p className="text-xs text-gray-500">{stage.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
