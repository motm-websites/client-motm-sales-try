import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ImagePanel from '../components/ImagePanel';
import LeadForm from '../components/LeadForm';
import { industries } from '../data/industries';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

function IndustryCard({ industry, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      className="rounded-2xl border border-[#e5e2dc] bg-white overflow-hidden hover:border-[#cd3e2d]/40 transition-colors group"
    >
      {industry.image && (
        <div className="h-48 overflow-hidden">
          <ImagePanel
            imageId={industry.image}
            alt={industry.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-8">
        <h3 className="font-display font-semibold text-xl text-[#1a1a1a] tracking-tight mb-3">
          {industry.name}
        </h3>
        <p className="text-[#4a4a4a] font-body leading-relaxed text-[15px] mb-6">
          {industry.description}
        </p>
        {industry.painPoints && industry.painPoints.length > 0 && (
          <ul className="space-y-2">
            {industry.painPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle
                  className="h-4 w-4 text-[#cd3e2d] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-[#4a4a4a] font-body text-sm leading-snug">{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

export default function Industries() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-[#faf9f7] min-h-screen">
      {/* ── 1. PAGE HERO ─────────────────────────────────────────────── */}
      <section className="relative bg-[#0a0f1a] overflow-hidden">
        {/* Faint blueprint grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#cd3e2d 1px, transparent 1px), linear-gradient(90deg, #cd3e2d 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
          aria-hidden="true"
        />
        {/* Radial glow */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 0%, #cd3e2d22 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 py-[120px] lg:py-[160px]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="max-w-3xl"
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="inline-block text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-body mb-4"
            >
              Sector Expertise
            </motion.span>

            <motion.h1
              variants={fadeUp}
              custom={0.05}
              className="font-display font-semibold text-[clamp(3rem,6vw,6rem)] leading-[1.05] tracking-[-0.02em] text-white"
            >
              Industries We Serve
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={0.1}
              className="mt-6 max-w-[60ch] text-[17px] text-[#a8b2c0] font-body leading-relaxed"
            >
              MOTM Technologies is built for industrial and engineering B2B companies. We have a deep, practitioner-level understanding of how these sectors buy, sell, and grow — so we never treat your business like a generic marketing brief.
            </motion.p>

            <motion.div variants={fadeUp} custom={0.15} className="mt-10 flex flex-wrap gap-4">
              <a
                href="#lead-form"
                className="inline-flex items-center gap-2 rounded-xl bg-[#cd3e2d] px-6 py-3 font-body font-medium text-white hover:bg-[#b8341f] transition-colors"
              >
                Book a Strategy Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#industries-grid"
                className="inline-flex items-center gap-2 rounded-xl border border-[#ffffff20] px-6 py-3 font-body font-medium text-white hover:border-[#cd3e2d]/60 transition-colors"
              >
                Explore Sectors
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. INDUSTRY CARDS GRID ───────────────────────────────────── */}
      <section
        id="industries-grid"
        className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 py-[120px] lg:py-[160px]"
      >
        <SectionHeader
          eyebrow="Sectors"
          title="Built for Engineering and Manufacturing"
          subtitle="We work exclusively with industrial B2B companies. Every growth system we build is informed by sector-specific sales dynamics, buying cycles, and decision-maker structures."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <IndustryCard key={industry.id || index} industry={industry} index={index} />
          ))}
        </div>
      </section>

      {/* ── 3. CALLOUT BLOCK — 'We speak your language' ─────────────── */}
      <section className="bg-[#0a0f1a] relative overflow-hidden">
        {/* Blueprint grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(#066aab 1px, transparent 1px), linear-gradient(90deg, #066aab 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 py-[120px] lg:py-[160px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-block text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-body mb-4">
                Our Edge
              </span>
              <h2 className="font-display font-semibold text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-[-0.02em] text-white mb-6">
                We speak your language
              </h2>
              <p className="text-[#a8b2c0] font-body leading-relaxed text-[17px] mb-6">
                Most marketing agencies approach industrial businesses as a generic brief. They miss the long sales cycles, multi-level approval chains, technical procurement criteria, and the credibility threshold that industrial buyers demand before they even take a call.
              </p>
              <p className="text-[#a8b2c0] font-body leading-relaxed text-[17px] mb-6">
                MOTM's team is made up of engineers and domain specialists — not generalist marketers. We understand the difference between an OEM conversation and a project inquiry. We know how EPC contracts move. We understand what precision component buyers evaluate before shortlisting a supplier.
              </p>
              <p className="text-[#a8b2c0] font-body leading-relaxed text-[17px] mb-10">
                That sector fluency is what makes our outreach land, our messaging resonate, and our pipeline qualify correctly — from the first conversation.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '140+', label: 'Industrial Companies Served' },
                  { value: '100+', label: 'Team of Engineers and Specialists' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-[#ffffff10] bg-white/5 p-6">
                    <p className="font-display font-semibold text-3xl text-[#cd3e2d] tabular-nums">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-[#a8b2c0] font-body leading-snug">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Visual differentiator list */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
              className="rounded-2xl border border-[#ffffff10] bg-white/5 p-8"
            >
              <p className="text-xs tracking-[0.2em] uppercase text-[#066aab] font-body mb-6">
                Why sector fluency matters
              </p>
              <ul className="space-y-5">
                {[
                  {
                    label: 'We know industrial buying cycles',
                    detail:
                      'Sales cycles in engineering B2B span months, not days. Our outreach and follow-up cadences are calibrated for this reality.',
                  },
                  {
                    label: 'We target the right decision-makers',
                    detail:
                      'From plant managers to procurement heads to CEOs — we identify and engage the correct title, level, and department for each sector.',
                  },
                  {
                    label: 'We understand technical credibility signals',
                    detail:
                      'Industrial buyers evaluate trust before they engage. Our messaging is built to pass that threshold from the first touchpoint.',
                  },
                  {
                    label: 'We map sector-specific pain points',
                    detail:
                      'Every industry we serve has a distinct growth challenge. We diagnose yours before we build your outreach system.',
                  },
                  {
                    label: 'We run Account-Based Marketing at sector level',
                    detail:
                      'We identify high-value dream customers in your sector and build a targeted campaign — no spray-and-pray outreach.',
                  },
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                    className="flex items-start gap-4"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#cd3e2d] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-body font-semibold text-white text-[15px]">{item.label}</p>
                      <p className="mt-1 text-sm text-[#a8b2c0] font-body leading-relaxed">{item.detail}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 4. LEAD FORM CTA ─────────────────────────────────────────── */}
      <section
        id="lead-form"
        className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 py-[120px] lg:py-[160px]"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <span className="inline-block text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-body mb-4">
            Industry-Specific Strategy
          </span>
          <h2 className="font-display font-semibold text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-[-0.02em] text-[#1a1a1a] mb-5">
            Get a strategy built for your sector
          </h2>
          <p className="text-[#4a4a4a] font-body leading-relaxed text-[17px]">
            Book a free strategy call and we will diagnose your current growth gaps, map the right decision-makers in your target sector, and outline a structured outreach plan built specifically for your industry.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          <LeadForm context="industry-strategy" />
        </motion.div>
      </section>
    </main>
  );
}