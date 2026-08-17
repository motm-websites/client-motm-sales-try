import { motion } from 'framer-motion';

export default function StatBar({ stats }) {
  return (
    <section className="w-full bg-[#0f172a] py-14 md:py-16 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats && stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center px-4 py-2 relative"
            >
              {index < stats.length - 1 && (
                <span className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-10 w-px bg-white/10" />
              )}
              <span
                className="font-['Urbanist',sans-serif] text-[clamp(2rem,4vw,3rem)] font-bold leading-none tracking-[-0.02em] tabular-nums"
                style={{ color: '#cd3e2d' }}
              >
                {stat.value}
              </span>
              <span className="mt-3 font-['Figtree',sans-serif] text-sm leading-snug text-white/60 max-w-[16ch] uppercase tracking-[0.08em]">
                {stat.metric}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}