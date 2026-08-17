import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  {
    number: '01',
    phase: 'Business Understanding & Audit',
    description:
      'MOTM starts by understanding your business, target customers, current sales process, and gaps in lead generation and conversion to identify the right opportunities.',
  },
  {
    number: '02',
    phase: 'Strategy Definition',
    description:
      'Defines the right strategy by identifying ideal customers, building a targeted B2B lead generation approach, and aligning sales and marketing communication.',
  },
  {
    number: '03',
    phase: 'Omnichannel Execution',
    description:
      'Executes a 360\u00b0 B2B outreach strategy across calling, email, LinkedIn, WhatsApp, and direct visits with personalized communication targeting specific companies and decision-makers.',
  },
  {
    number: '04',
    phase: 'Continuous Improvement',
    description:
      'Tracks performance, improves conversion rates, strengthens the sales process, and builds a predictable growth pipeline over time.',
  },
];

export default function ProcessSteps() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-80px' });

  return (
    <section
      ref={containerRef}
      className="w-full py-24 bg-[#faf9f7]"
      aria-label="Our Process"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#cd3e2d] mb-4"
            style={{ fontFamily: "'Figtree', sans-serif" }}
          >
            How We Work
          </span>
          <h2
            className="text-[clamp(2rem,4vw,3.5rem)] font-semibold tracking-[-0.02em] leading-tight text-[#1a1a1a]"
            style={{ fontFamily: "'Urbanist', sans-serif" }}
          >
            A Structured Path to Predictable Growth
          </h2>
        </motion.div>

        {/* Steps: horizontal on desktop, vertical on mobile */}
        <div className="relative">
          {/* Desktop dashed connector line */}
          <div
            className="hidden lg:block absolute top-[2.75rem] left-[calc(12.5%+1.5rem)] right-[calc(12.5%+1.5rem)] h-px"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #cd3e2d 0px, #cd3e2d 8px, transparent 8px, transparent 18px)',
              opacity: 0.35,
              zIndex: 0,
            }}
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-6 relative">
            {steps.map((step, index) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.55,
                  delay: 0.1 + index * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center lg:items-center text-center relative"
              >
                {/* Mobile vertical dashed connector (between steps) */}
                {index < steps.length - 1 && (
                  <div
                    className="lg:hidden absolute left-[2.125rem] top-[4.25rem] bottom-[-2.5rem] w-px"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(180deg, #cd3e2d 0px, #cd3e2d 6px, transparent 6px, transparent 14px)',
                      opacity: 0.3,
                    }}
                    aria-hidden="true"
                  />
                )}

                {/* Mobile layout: row with number + content */}
                <div className="flex lg:flex-col items-start lg:items-center gap-5 lg:gap-0 w-full text-left lg:text-center">
                  {/* Number circle */}
                  <div
                    className="shrink-0 w-[4.25rem] h-[4.25rem] rounded-full bg-[#cd3e2d] flex items-center justify-center shadow-md relative z-10"
                    aria-hidden="true"
                  >
                    <span
                      className="text-white text-xl font-bold tabular-nums"
                      style={{ fontFamily: "'Urbanist', sans-serif" }}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Text block */}
                  <div className="lg:mt-6 flex-1">
                    <h3
                      className="text-[1.05rem] font-semibold leading-snug text-[#1a1a1a] mb-2"
                      style={{ fontFamily: "'Urbanist', sans-serif" }}
                    >
                      {step.phase}
                    </h3>
                    <p
                      className="text-[0.925rem] text-[#4b5563] leading-relaxed max-w-[52ch] lg:max-w-none"
                      style={{ fontFamily: "'Figtree', sans-serif" }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}