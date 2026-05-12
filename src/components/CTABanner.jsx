import { motion } from 'framer-motion';

export default function CTABanner() {
  return (
    <section className="py-24 bg-[var(--color-brand-navy)] relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-brand-green)]/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-10">
        <div className="flex-1">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading mb-4 text-white"
          >
            Ready to Transform Your HR Operations?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 max-w-2xl"
          >
            Join hundreds of companies using YourHRMS to automate and simplify HR.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative shrink-0"
        >
          {/* Animated green glow orb behind button */}
          <div className="absolute inset-0 bg-[var(--color-brand-green)] blur-3xl opacity-20 animate-pulse rounded-full scale-150"></div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="relative z-10 bg-[var(--color-brand-green)] text-white px-10 py-4 rounded-xl font-semibold text-base shadow-[0_10px_30px_rgba(34,197,94,0.3)] hover:shadow-[0_15px_40px_rgba(34,197,94,0.4)] transition-all cursor-pointer"
          >
            Book a Free Demo
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
