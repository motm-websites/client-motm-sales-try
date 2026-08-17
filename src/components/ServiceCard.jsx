import { motion } from 'framer-motion';
import ImagePanel from './ImagePanel';

export default function ServiceCard({ service, index = 0 }) {
  const { name, phase, description, icon: Icon, imageRef } = service;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col rounded-2xl border border-[#1e2a38] bg-[#0f1923] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30"
      style={{ borderLeft: '3px solid transparent' }}
    >
      {/* Left red accent border on hover via pseudo element workaround using a positioned div */}
      <div className="absolute inset-y-0 left-0 w-[3px] bg-[#cd3e2d] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom rounded-l-full z-10" />

      {/* Image panel (optional) */}
      {imageRef && (
        <div className="w-full h-44 shrink-0">
          <ImagePanel imageRef={imageRef} className="w-full h-full" />
        </div>
      )}

      {/* Card body */}
      <div className="flex flex-col flex-1 p-7">
        {/* Phase label */}
        {phase && (
          <span
            className="text-[10px] font-semibold tracking-[0.18em] uppercase mb-4 block"
            style={{ color: '#066aab', fontFamily: 'Figtree, sans-serif' }}
          >
            {phase}
          </span>
        )}

        {/* Icon + Service name row */}
        <div className="flex items-start gap-4 mb-4">
          {Icon && (
            <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center bg-[#cd3e2d]/10 border border-[#cd3e2d]/20 group-hover:bg-[#cd3e2d]/20 transition-colors duration-300">
              <Icon className="w-5 h-5 text-[#cd3e2d]" />
            </div>
          )}

          <h3
            className="font-bold text-[1.05rem] leading-snug text-[#f0f0ec] mt-1"
            style={{ fontFamily: 'Urbanist, sans-serif' }}
          >
            {name}
          </h3>
        </div>

        {/* Description */}
        <p
          className="text-sm leading-relaxed text-[#94a3b8] mt-auto"
          style={{ fontFamily: 'Figtree, sans-serif', maxWidth: '60ch' }}
        >
          {description}
        </p>
      </div>

      {/* Bottom hairline accent */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#cd3e2d]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}