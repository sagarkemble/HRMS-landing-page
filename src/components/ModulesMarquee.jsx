import { motion } from 'framer-motion';
import { LayoutDashboard, UserPlus, UserCheck, MapPin, Banknote, CalendarCheck, BarChart3, UserCircle, MessageCircle, Shield } from 'lucide-react';

const modules = [
  { label: 'AI Dashboard', icon: LayoutDashboard },
  { label: 'Recruitment', icon: UserPlus },
  { label: 'Onboarding', icon: UserCheck },
  { label: 'Attendance', icon: MapPin },
  { label: 'Payroll', icon: Banknote },
  { label: 'Leave Management', icon: CalendarCheck },
  { label: 'Reports', icon: BarChart3 },
  { label: 'Self-Service Portal', icon: UserCircle },
  { label: 'WhatsApp Alerts', icon: MessageCircle },
  { label: 'Role Management', icon: Shield }
];

export default function ModulesMarquee() {
  return (
    <section id="modules" className="py-10 bg-[var(--color-brand-navy)] border-y border-white/10 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-8 flex justify-center">
        <span className="inline-block py-1.5 px-4 rounded-full bg-[var(--color-brand-green)]/20 text-[var(--color-brand-green)] font-semibold text-xs tracking-wider uppercase">
          10 Powerful Modules
        </span>
      </div>

      <div className="relative w-full flex overflow-x-hidden group">
        {/* Gradient overlays for smooth fading edges */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[var(--color-brand-navy)] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[var(--color-brand-navy)] to-transparent z-10 pointer-events-none"></div>

        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 30 }}
          className="flex whitespace-nowrap gap-4 pl-4 w-max"
        >
          {/* Duplicate the array 2x for seamless infinite loop */}
          {[...modules, ...modules, ...modules, ...modules].map((mod, i) => {
            const Icon = mod.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white font-medium text-sm shadow-sm hover:bg-white/15 transition-colors cursor-pointer"
              >
                <Icon className="w-4 h-4 text-[var(--color-brand-green)]" />
                {mod.label}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
