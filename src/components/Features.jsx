import { motion } from 'framer-motion';
import { LayoutDashboard, Users, Clock, Calendar, BadgeDollarSign, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: LayoutDashboard,
    title: 'AI-Driven Dashboard',
    desc: 'Real-time KPIs, predictive analytics, and role-based visualization of your workforce.',
  },
  {
    icon: Users,
    title: 'Recruitment Management',
    desc: 'Smart hiring pipeline, automated job posting, and intelligent candidate tracking.',
  },
  {
    icon: Clock,
    title: 'Smart Attendance',
    desc: 'Biometric integration, facial recognition, and GPS geo-fencing for remote teams.',
  },
  {
    icon: Calendar,
    title: 'Leave Management',
    desc: 'Digital leave requests, multi-level approvals, and automated balance tracking.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Payroll Automation',
    desc: 'Auto salary processing, tax logic, PF/ESI compliance, and instant payslips.',
  },
  {
    icon: BarChart3,
    title: 'Reports & Analytics',
    desc: 'Exportable PDF/Excel reports, department insights, and core workforce metrics.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-[var(--color-brand-light)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold font-heading mb-4 text-[var(--color-brand-navy)]"
          >
            Powerful Features for Modern HR
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Everything you need to manage your workforce efficiently, packed into one intuitive platform.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                className="group bg-white rounded-2xl p-8 border border-gray-100 relative overflow-hidden transition-all duration-300 cursor-pointer"
              >
                {/* Hover green border accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--color-brand-green)] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                
                <div className="w-14 h-14 bg-[var(--color-brand-light-tint)] rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-50 transition-colors">
                  <Icon className="w-7 h-7 text-[var(--color-brand-navy)] group-hover:text-[var(--color-brand-green)] transition-colors" />
                </div>
                
                <h3 className="text-xl font-bold font-heading text-[var(--color-brand-navy)] mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
