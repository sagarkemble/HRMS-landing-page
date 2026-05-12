import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'HR Director',
    company: 'TechFlow India',
    text: '"YourHRMS completely transformed how we handle attendance and payroll. The AI-driven analytics saved us countless hours of manual work."',
    initials: 'RS',
  },
  {
    name: 'Priya Patel',
    role: 'Founder',
    company: 'NextGen Retail',
    text: '"The WhatsApp integration for leave approvals is a game-changer. My managers can approve requests instantly, and the team loves the transparency."',
    initials: 'PP',
  },
  {
    name: 'Anil Desai',
    role: 'Operations Head',
    company: 'BuildCorp',
    text: '"Managing GPS tracking for our on-field sales team used to be a nightmare. With YourHRMS, it\'s fully automated and incredibly accurate."',
    initials: 'AD',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[var(--color-brand-green)]/10 text-[var(--color-brand-green)] font-semibold text-xs tracking-wider uppercase mb-4">
            Customer Stories
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[42px] font-bold font-heading text-[var(--color-brand-navy)]"
          >
            Trusted by HR Teams Across India
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ y: -6, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
              className="bg-white rounded-2xl relative overflow-hidden flex flex-col transition-all duration-300 shadow-sm border border-gray-100 cursor-pointer"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-[var(--color-brand-green)] z-10"></div>
              
              {/* Giant decorative quote */}
              <div className="absolute top-4 left-6 text-[72px] font-heading font-bold text-[var(--color-brand-green)] opacity-30 leading-none select-none">
                "
              </div>

              <div className="p-8 pt-12 flex-1 flex flex-col relative z-10">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-[15px] font-sans text-slate-600 italic leading-relaxed flex-1">
                  {testimonial.text}
                </p>

                <div className="border-t border-slate-100 mt-6 pt-6">
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-brand-navy)] to-[var(--color-brand-green)] flex items-center justify-center text-white text-sm font-bold shadow-sm shrink-0">
                      {testimonial.initials}
                    </div>
                    {/* Info */}
                    <div>
                      <div className="font-semibold text-[var(--color-brand-navy)] text-sm">
                        {testimonial.name}
                      </div>
                      <div className="text-slate-400 text-xs">
                        {testimonial.role}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
