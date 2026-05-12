import { useEffect, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { useRef } from 'react';

function Counter({ from, to, duration = 2, format = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(format ? new Intl.NumberFormat('en-US').format(from) : from);

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration,
        ease: 'easeOut',
        onUpdate(value) {
          const rounded = Math.floor(value);
          setCount(format ? new Intl.NumberFormat('en-US').format(rounded) : rounded);
        },
      });
      return () => controls.stop();
    }
  }, [from, to, duration, inView, format]);

  return <span ref={ref}>{count}</span>;
}

const stats = [
  { value: 500, suffix: '+', label: 'Companies' },
  { value: 50000, suffix: '+', label: 'Employees', format: true },
  { value: 99, suffix: '.9%', label: 'Uptime' },
  { value: 10, suffix: '+', label: 'Modules' },
];

export default function Stats() {
  return (
    <section 
      className="py-16 relative overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center, rgba(34,197,94,0.08) 0%, transparent 70%), #1A2B6D'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-0">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center flex flex-col items-center px-12"
              >
                <div className="text-[56px] font-bold font-heading mb-0 flex items-center justify-center leading-none text-white">
                  <Counter from={0} to={stat.value} duration={2} format={!!stat.format} />
                  <span className="text-[var(--color-brand-green)]">{stat.suffix}</span>
                </div>
                <div className="text-[14px] text-white/60 font-sans font-medium mt-1 tracking-wider uppercase">
                  {stat.label}
                </div>
              </motion.div>
              
              {/* Vertical Divider (hide after last item, hide on mobile) */}
              {index !== stats.length - 1 && (
                <div className="hidden md:block h-12 w-[1px] bg-white/10"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
