import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const VIDEO_ID_1 = 'M7lc1UVf-VE'; // Placeholder (YouTube API video)
const VIDEO_ID_2 = 'aqz-KE-bpKQ'; // Placeholder (Big Buck Bunny)
const VIDEO_ID_3 = 'jNQXAC9IVRw'; // Placeholder (Me at the zoo)
const VIDEO_ID_4 = 'tgbNymZ7vqY'; // Placeholder

const videos = [
  {
    id: VIDEO_ID_1,
    title: 'Automated Payroll Walkthrough',
    tag: 'Payroll',
    duration: '4 min walkthrough',
  },
  {
    id: VIDEO_ID_2,
    title: 'Smart Attendance & GPS Tracking',
    tag: 'Attendance',
    duration: '3 min walkthrough',
  },
  {
    id: VIDEO_ID_3,
    title: 'Leave Management Made Easy',
    tag: 'Leaves',
    duration: '2 min walkthrough',
  },
  {
    id: VIDEO_ID_4,
    title: 'Full Platform Overview',
    tag: 'Overview',
    duration: '6 min walkthrough',
  },
];

export default function DemoVideosSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block py-1.5 px-4 rounded-full bg-[var(--color-brand-green)]/10 text-[var(--color-brand-green)] font-semibold text-xs tracking-wider uppercase mb-4"
          >
            See it in Action
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[42px] font-bold font-heading text-[var(--color-brand-navy)] mb-4"
          >
            Watch YourHRMS in Action
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[17px] font-sans text-slate-500 max-w-2xl mx-auto"
          >
            Explore how YourHRMS simplifies every aspect of HR — from attendance to payroll, all in minutes.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {videos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -6, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
              className="bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] flex flex-col transition-all duration-300 cursor-pointer"
            >
              {/* Thumbnail / Video Area */}
              <div className="relative w-full pt-[56.25%]">
                <iframe
                  className="absolute inset-0 w-full h-full rounded-t-2xl"
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  frameBorder="0"
                ></iframe>
              </div>
              
              {/* Info Strip */}
              <div className="p-4 flex items-center justify-between bg-white border-t border-[#E2E8F0]">
                <div className="flex items-center gap-2.5">
                  <Play className="w-4 h-4 text-red-500 fill-red-500 shrink-0" />
                  <span className="font-semibold text-[var(--color-brand-navy)] text-sm line-clamp-1">
                    {video.title}
                  </span>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <div className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-[var(--color-brand-green)]/10 text-[var(--color-brand-green)] uppercase tracking-wide mb-1">
                    {video.tag}
                  </div>
                  <div className="text-xs text-slate-400 font-sans">
                    {video.duration}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center flex flex-col items-center"
        >
          <div className="text-lg font-medium text-[var(--color-brand-navy)] mb-6">
            Want a live demo tailored to your business?
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="bg-[var(--color-brand-green)] text-[var(--color-brand-navy)] px-8 py-4 rounded-lg font-bold text-base shadow-lg hover:shadow-xl transition-all cursor-pointer"
          >
            Book a Personalized Demo
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
