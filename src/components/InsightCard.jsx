import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function InsightCard({ post, index = 0 }) {
  const { slug, title, excerpt, date, category, readTime, icon } = post;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <Link to={`/insights/${slug}`} className="block h-full">
        <div
          className="h-full rounded-2xl border border-[#e5e2dc] bg-white overflow-hidden transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg"
          style={{
            borderTopWidth: '3px',
            borderTopColor: 'transparent',
          }}
        >
          {/* Top accent border on hover via pseudo via wrapper trick */}
          <div className="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-[#cd3e2d] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

          <div className="p-7 flex flex-col h-full">
            {/* Icon */}
            <div className="text-4xl mb-5 leading-none select-none" aria-hidden="true">
              {icon}
            </div>

            {/* Category tag */}
            <span
              className="inline-block self-start text-xs font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full mb-4"
              style={{ backgroundColor: '#e8f2fa', color: '#066aab' }}
            >
              {category}
            </span>

            {/* Title */}
            <h3
              className="font-display font-semibold text-xl leading-snug tracking-[-0.01em] text-[#1a1a1a] mb-3 group-hover:text-[#cd3e2d] transition-colors duration-200"
              style={{ fontFamily: "'Urbanist', sans-serif" }}
            >
              {title}
            </h3>

            {/* Excerpt */}
            <p
              className="text-[#4b5563] text-base leading-relaxed mb-6 flex-1"
              style={{ fontFamily: "'Figtree', sans-serif" }}
            >
              {excerpt}
            </p>

            {/* Footer meta */}
            <div
              className="flex items-center gap-3 text-xs text-[#9ca3af] pt-4 border-t border-[#f0ede8]"
              style={{ fontFamily: "'Figtree', sans-serif" }}
            >
              <time dateTime={date}>
                {new Date(date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </time>
              <span aria-hidden="true" className="text-[#d1cfc9]">·</span>
              <span>{readTime}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}