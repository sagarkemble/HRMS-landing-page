import { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate, useSpring } from 'framer-motion';
import { CheckCircle2, IndianRupee, Briefcase, Zap, Clock } from 'lucide-react';

function MockupCounter({ from, to, duration = 1.5, suffix = '', prefix = '' }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    const controls = animate(from, to, {
      duration,
      ease: 'easeOut',
      onUpdate(value) {
        // Handle floating point vs integer depending on the 'to' value
        const formatted = Number.isInteger(to) 
          ? Math.floor(value) 
          : value.toFixed(1);
        setCount(formatted);
      },
    });
    return () => controls.stop();
  }, [from, to, duration]);

  return <span>{prefix}{count}{suffix}</span>;
}

export default function Hero() {
  // Mouse 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Apply spring physics for smooth following
  const springConfig = { damping: 20, stiffness: 100, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Map smooth mouse position to rotation (-5deg to +5deg for X, -8deg to +8deg for Y)
  const rotateX = useTransform(smoothMouseY, [-300, 300], [5, -5]);
  const rotateY = useTransform(smoothMouseX, [-300, 300], [-8, 8]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    animate(mouseX, 0, { duration: 0.5, ease: 'easeOut' });
    animate(mouseY, 0, { duration: 0.5, ease: 'easeOut' });
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
    }),
  };

  const titleWords = ['Simplify', 'HR.', 'Amplify', 'Success.'];

  return (
    <section 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-[var(--color-brand-light)] via-white to-[#F0F4FF]"
    >
      {/* Subtle mesh gradient blob */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--color-brand-green)]/10 rounded-full blur-[100px] mix-blend-multiply opacity-50 -z-10 pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[var(--color-brand-navy)]/5 rounded-full blur-[80px] mix-blend-multiply opacity-50 -z-10 pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Text Content */}
        <div className="z-10">
          <h1 className="text-5xl lg:text-[64px] leading-[1.1] font-bold mb-6 font-heading tracking-tight">
            {titleWords.map((word, i) => (
              <motion.span
                key={i}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={textVariants}
                className={`inline-block mr-3 ${
                  word === 'Amplify' || word === 'Success.'
                    ? 'text-[var(--color-brand-green)]'
                    : 'text-[var(--color-brand-navy)]'
                }`}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg text-gray-600 mb-8 max-w-xl"
          >
            AI-powered HRMS platform that automates attendance, payroll, recruitment, and the entire employee lifecycle — all in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-[var(--color-brand-green)] text-white px-8 py-3.5 rounded-lg font-medium shadow-lg hover:shadow-xl transition-all cursor-pointer"
            >
              Start Free Trial
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-transparent border-2 border-[var(--color-brand-navy)] text-[var(--color-brand-navy)] px-8 py-3.5 rounded-lg font-medium hover:bg-[var(--color-brand-navy)] hover:text-white transition-all cursor-pointer"
            >
              Watch Demo
            </motion.button>
          </motion.div>
        </div>

        {/* Right Dashboard Mockup */}
        <div className="relative z-10 lg:h-[500px] flex items-center justify-center perspective-[1000px]">
          <motion.div 
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} 
            className="relative w-full max-w-[600px] transform-gpu"
          >
            {/* Main Mockup Window - Floating Animation */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="relative w-full aspect-[4/3] bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col"
            >
              {/* Mockup Browser Header */}
              <div className="h-10 border-b border-gray-100 flex items-center px-4 bg-gray-50 flex-shrink-0">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                </div>
              </div>

              {/* App Top Bar */}
              <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[var(--color-brand-navy)] to-blue-400 flex items-center justify-center text-white text-[10px] font-bold">
                    R
                  </div>
                  <div className="text-[11px] font-semibold text-[var(--color-brand-navy)]">
                    Good Morning, Rahul 👋
                  </div>
                </div>
                <div className="text-[10px] text-gray-400 font-medium">
                  Monday, 12 May 2025
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-5 bg-gray-50/30 flex-1 flex flex-col gap-4">
                {/* Row 1: Stat Cards */}
                <div className="grid grid-cols-3 gap-3">
                  {/* Card 1: Attendance */}
                  <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:border-gray-200 transition-colors">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-brand-green)]" />
                      <span className="text-[10px] text-gray-500 font-medium">Attendance Today</span>
                    </div>
                    <div className="text-lg font-bold text-[var(--color-brand-navy)] mb-1">
                      <MockupCounter from={0} to={247} />
                      <span className="text-xs text-gray-400"> / 260</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1">
                      <div className="bg-[var(--color-brand-green)] h-1 rounded-full w-[95%]"></div>
                    </div>
                  </div>

                  {/* Card 2: Payroll */}
                  <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:border-gray-200 transition-colors">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <IndianRupee className="w-3.5 h-3.5 text-[var(--color-brand-navy)]" />
                      <span className="text-[10px] text-gray-500 font-medium">Processed This Month</span>
                    </div>
                    <div className="text-lg font-bold text-[var(--color-brand-navy)] mb-1">
                      <MockupCounter from={0} to={18.4} prefix="₹" suffix="L" />
                    </div>
                    <div className="inline-block px-1.5 py-0.5 rounded text-[8px] font-bold bg-green-100 text-green-700">
                      ✓ On Time
                    </div>
                  </div>

                  {/* Card 3: Open Positions */}
                  <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:border-gray-200 transition-colors">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-[var(--color-brand-navy)]" />
                      <span className="text-[10px] text-gray-500 font-medium">Active Job Openings</span>
                    </div>
                    <div className="text-lg font-bold text-[var(--color-brand-navy)] mb-1">
                      <MockupCounter from={0} to={12} />
                    </div>
                    <div className="inline-block px-1.5 py-0.5 rounded text-[8px] font-bold bg-amber-100 text-amber-700">
                      3 New Today
                    </div>
                  </div>
                </div>

                {/* Row 2: Charts and Activity */}
                <div className="grid grid-cols-2 gap-3 flex-1">
                  {/* Mini Bar Chart */}
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col cursor-pointer hover:border-gray-200 transition-colors">
                    <div className="text-[10px] font-bold text-[var(--color-brand-navy)] mb-3">Attendance This Week</div>
                    <div className="flex-1 flex items-end justify-between gap-2">
                      {[240, 255, 247, 260, 210].map((val, i) => (
                        <div key={i} className="w-full flex flex-col items-center gap-1">
                          <div className="w-full bg-gray-100 rounded-sm overflow-hidden flex items-end h-[60px]">
                            <motion.div 
                              initial={{ height: 0 }}
                              animate={{ height: `${(val / 300) * 100}%` }}
                              transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                              className="w-full bg-gradient-to-t from-[var(--color-brand-navy)] to-[var(--color-brand-green)]"
                            ></motion.div>
                          </div>
                          <div className="text-[8px] text-gray-400 font-medium">
                            {['M', 'T', 'W', 'T', 'F'][i]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Activity Feed */}
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col cursor-pointer hover:border-gray-200 transition-colors">
                    <div className="text-[10px] font-bold text-[var(--color-brand-navy)] mb-3">Recent Activity</div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[10px]">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-green)]"></div>
                          <span className="text-gray-700 font-medium">Anika Sharma checked in</span>
                        </div>
                        <span className="text-gray-400">9:02 AM</span>
                      </div>
                      
                      <div className="flex items-center justify-between text-[10px]">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                          <span className="text-gray-700 font-medium">Payslip generated</span>
                        </div>
                        <span className="text-gray-400">May 2025</span>
                      </div>

                      <div className="flex items-center justify-between text-[10px]">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                          <span className="text-gray-700 font-medium">Leave approved — Raj</span>
                        </div>
                        <span className="text-gray-400">3 days</span>
                      </div>

                      <div className="flex items-center justify-between text-[10px]">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-navy)]"></div>
                          <span className="text-gray-700 font-medium">New applicant — Sr Dev</span>
                        </div>
                        <span className="text-gray-400">Just now</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Stat Badges - Out of Flow */}
            
            {/* Badge 1: Uptime */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute -right-6 top-12 bg-white px-3 py-2 rounded-xl shadow-lg border border-gray-100 flex items-center gap-2 z-20"
              style={{ translateZ: 50 }} // Creates depth effect with 3D wrapper
            >
              <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <CheckCircle2 className="w-3 h-3" />
              </div>
              <div>
                <div className="text-[9px] text-gray-500 font-medium">Uptime</div>
                <div className="text-xs font-bold text-[var(--color-brand-navy)]">99.9%</div>
              </div>
            </motion.div>

            {/* Badge 2: HR Time Saved */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -left-8 bottom-24 bg-white px-3 py-2.5 rounded-xl shadow-lg border border-gray-100 flex items-center gap-2.5 z-20"
              style={{ translateZ: 60 }}
            >
              <div className="w-8 h-8 rounded-full bg-[var(--color-brand-light-tint)] flex items-center justify-center text-[var(--color-brand-navy)]">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[9px] text-gray-500 font-medium mb-0.5">HR Time Saved</div>
                <div className="flex items-baseline gap-1">
                  <div className="text-sm font-bold text-[var(--color-brand-green)]">50%</div>
                  <div className="text-[8px] text-gray-400">vs manual process</div>
                </div>
              </div>
            </motion.div>

            {/* Badge 3: Active Now */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 1 }}
              className="absolute right-8 -bottom-6 bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100 flex items-center gap-2 z-20"
              style={{ translateZ: 40 }}
            >
              <div className="relative flex items-center justify-center w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-brand-green)] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--color-brand-green)]"></span>
              </div>
              <div>
                <div className="text-xs font-bold text-[var(--color-brand-navy)] leading-none">247 Active Now</div>
                <div className="text-[9px] text-gray-500 font-medium mt-0.5">Employees Online</div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
