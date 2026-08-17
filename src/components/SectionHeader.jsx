import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, heading, subheading, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col gap-4 ${alignClass}`}
    >
      {eyebrow && (
        <span
          className="inline-block text-xs font-semibold tracking-[0.2em] uppercase"
          style={{ color: '#cd3e2d', fontFamily: 'Urbanist, sans-serif' }}
        >
          {eyebrow}
        </span>
      )}

      {heading && (
        <h2
          className="font-semibold leading-[1.08] tracking-[-0.02em]"
          style={{
            fontFamily: 'Urbanist, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            color: '#1a1a1a',
          }}
        >
          {heading}
        </h2>
      )}

      {subheading && (
        <p
          className="max-w-[60ch] text-base leading-relaxed"
          style={{
            fontFamily: 'Figtree, sans-serif',
            fontSize: '1.0625rem',
            lineHeight: '1.65',
            color: '#4b5563',
          }}
        >
          {subheading}
        </p>
      )}
    </motion.div>
  );
}