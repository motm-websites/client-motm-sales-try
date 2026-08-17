import { motion } from 'framer-motion';
import { useRef } from 'react';
import ProcessSteps from '../components/ProcessSteps';
import ChannelBadges from '../components/ChannelBadges';
import ServiceCard from '../components/ServiceCard';
import LeadForm from '../components/LeadForm';
import SectionHeader from '../components/SectionHeader';
import { services } from '../data/services';
import {
  Target,
  Users,
  TrendingUp,
  Eye,
  RefreshCw,
  Megaphone,
  BarChart2,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

const serviceIcons = [
  Target,
  TrendingUp,
  Megaphone,
  Users,
  RefreshCw,
  Eye,
  BarChart2,
];

const abmPoints = [
  'Identify and build a curated list of high-value dream customers',
  'Map decision-makers by role, title, department, and seniority',
  'Personalise every outreach touchpoint for each target account',
  'Engage across calling, email, LinkedIn, WhatsApp, and direct visits simultaneously',
  'Track account progress and optimise based on real response signals',
];

export default function Services() {
  const leadFormRef = useRef(null);

  const scrollToForm = () => {
    if (leadFormRef.current) {
      leadFormRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="bg-[#faf9f7] text-[#1a1a1a] font-body">

      {/* ── 1. Page Hero ── */}
      <section className="relative overflow-hidden bg-[#0a0f1a] pt-36 pb-28">
        {/* Blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#066aab 1px, transparent 1px), linear-gradient(90deg, #066aab 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Red accent bar */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#cd3e2d]" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-12">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-block text-xs tracking-[0.22em] uppercase text-[#066aab] font-[Figtree,sans-serif] mb-4"
          >
            What We Do
          </motion.span>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-[Urbanist,sans-serif] font-semibold tracking-[-0.02em] leading-[1.06] text-white"
            style={{ fontSize: 'clamp(2.8rem,5.5vw,5.5rem)' }}
          >
            Our Services:{' '}
            <span className="text-[#cd3e2d]">Strategy</span>
            {' + '}
            <span className="text-[#cd3e2d]">Execution</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-6 max-w-[62ch] text-[17px] leading-relaxed text-[#a8b3c6] font-[Figtree,sans-serif]"
          >
            Most industrial businesses do not lack potential. They lack a structured, repeatable growth system. MOTM Technologies combines rigorous strategy with hands-on execution to generate qualified B2B opportunities for engineering and manufacturing companies.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button
              onClick={scrollToForm}
              className="rounded-xl bg-[#cd3e2d] px-7 py-3.5 font-[Figtree,sans-serif] font-semibold text-white text-sm tracking-wide hover:bg-[#b83527] transition-colors"
            >
              Book Your Free Strategy Call
            </button>
            <a
              href="#services-grid"
              className="rounded-xl border border-[rgba(255,255,255,0.15)] px-7 py-3.5 font-[Figtree,sans-serif] font-semibold text-white text-sm tracking-wide hover:border-white/40 transition-colors"
            >
              Explore All Services
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── 2. Process Timeline ── */}
      <section className="bg-[#faf9f7] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
          <SectionHeader
            eyebrow="How We Work"
            title="Four Phases, One Growth System"
            subtitle="Every engagement follows a structured four-phase process — so you always know where you are and what comes next."
          />
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* ── 3. Full Services Grid ── */}
      <section id="services-grid" className="bg-white py-24 lg:py-32 border-t border-[#e5e2dc]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
          <SectionHeader
            eyebrow="All Services"
            title="Everything We Execute for You"
            subtitle="Seven integrated capabilities that work as a single system. Strategy alone does not move the needle. Execution without strategy wastes effort. We deliver both."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.isArray(services) &&
              services.map((service, index) => {
                const Icon = serviceIcons[index] || Target;
                return (
                  <motion.div
                    key={service.name || index}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                    custom={index}
                  >
                    <ServiceCard service={service} icon={Icon} index={index} />
                  </motion.div>
                );
              })}
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-12 flex justify-center"
          >
            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 rounded-xl bg-[#cd3e2d] px-8 py-4 font-[Figtree,sans-serif] font-semibold text-white text-sm tracking-wide hover:bg-[#b83527] transition-colors"
            >
              Get a Custom Growth Plan
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── 4. Omnichannel Strip ── */}
      <section className="bg-[#0a0f1a] py-24 lg:py-32 relative overflow-hidden">
        {/* Blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#066aab 1px, transparent 1px), linear-gradient(90deg, #066aab 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-12">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="inline-block text-xs tracking-[0.22em] uppercase text-[#066aab] font-[Figtree,sans-serif] mb-4"
          >
            Omnichannel Outreach
          </motion.span>

          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div>
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={1}
                className="font-[Urbanist,sans-serif] font-semibold tracking-[-0.02em] leading-[1.1] text-white"
                style={{ fontSize: 'clamp(2rem,3.8vw,3.2rem)' }}
              >
                360° Outreach Across Every Relevant Channel
              </motion.h2>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={2}
                className="mt-5 text-[16px] leading-relaxed text-[#a8b3c6] font-[Figtree,sans-serif] max-w-[55ch]"
              >
                B2B decision-makers are not waiting by one inbox. They respond to the right message delivered through the channel they prefer at the moment they are ready. MOTM reaches your target accounts across calling, email, LinkedIn, WhatsApp, and direct visits — consistently, with personalised messaging designed for industrial buyers.
              </motion.p>

              <motion.ul
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={3}
                className="mt-8 space-y-3 text-[15px] text-[#a8b3c6] font-[Figtree,sans-serif]"
              >
                {[
                  'Personalised messaging for each channel and decision-maker',
                  'Consistent cadence — no opportunity falls through the cracks',
                  'Real-time response tracking and follow-up management',
                  'Industrial B2B fluency built into every communication',
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#cd3e2d] flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </motion.ul>
            </div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
              className="mt-14 lg:mt-0"
            >
              <p className="text-xs tracking-[0.18em] uppercase text-[#4a6080] font-[Figtree,sans-serif] mb-6">
                Active Channels
              </p>
              <ChannelBadges className="flex-wrap gap-3" />

              {/* Stats cluster */}
              <div className="mt-10 grid grid-cols-2 gap-4">
                {[
                  { value: '140+', label: 'Companies Served' },
                  { value: '100+', label: 'Team Specialists' },
                  { value: '5', label: 'Outreach Channels' },
                  { value: 'ABM', label: 'Targeting Method' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i}
                    className="rounded-xl border border-[rgba(6,106,171,0.2)] bg-[rgba(255,255,255,0.04)] p-5"
                  >
                    <p className="font-[Urbanist,sans-serif] font-bold text-[1.9rem] leading-none text-[#cd3e2d] tabular-nums">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-xs text-[#6b7280] font-[Figtree,sans-serif] uppercase tracking-wide">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 5. ABM Focus Callout ── */}
      <section className="bg-[#faf9f7] py-24 lg:py-32 border-t border-[#e5e2dc]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-2xl border border-[#066aab]/20 bg-[#e8f2fa] overflow-hidden"
          >
            <div className="lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-0">
              {/* Left accent panel */}
              <div className="bg-[#066aab] p-10 lg:p-14 flex flex-col justify-center">
                <span className="inline-block text-xs tracking-[0.22em] uppercase text-[rgba(255,255,255,0.6)] font-[Figtree,sans-serif] mb-5">
                  Account-Based Marketing
                </span>
                <h2
                  className="font-[Urbanist,sans-serif] font-semibold tracking-[-0.02em] leading-[1.1] text-white"
                  style={{ fontSize: 'clamp(1.8rem,3.2vw,2.8rem)' }}
                >
                  Not All Customers Are Equal. We Only Pursue the Right Ones.
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-[rgba(255,255,255,0.75)] font-[Figtree,sans-serif]">
                  Spray-and-pray outreach burns budget and team energy on companies that will never buy. MOTM's Account-Based Marketing (ABM) approach inverts that model. We identify your highest-value target accounts and decision-makers first, then build every campaign around converting them specifically.
                </p>
                <div className="mt-8 inline-flex items-center gap-2 text-white font-[Figtree,sans-serif] font-semibold text-sm">
                  <span>The principle is simple</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>

              {/* Right detail panel */}
              <div className="p-10 lg:p-14 bg-white flex flex-col justify-center">
                <p className="text-xs tracking-[0.18em] uppercase text-[#cd3e2d] font-[Figtree,sans-serif] mb-6">
                  What ABM Looks Like in Practice
                </p>

                <ul className="space-y-4">
                  {abmPoints.map((point, i) => (
                    <motion.li
                      key={i}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      custom={i}
                      className="flex items-start gap-4"
                    >
                      <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#cd3e2d] flex items-center justify-center text-white text-xs font-bold font-[Urbanist,sans-serif]">
                        {i + 1}
                      </span>
                      <span className="text-[15px] text-[#1a1a1a] leading-relaxed font-[Figtree,sans-serif]">
                        {point}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-10 rounded-xl border border-[#cd3e2d]/20 bg-[#fdf1f0] p-5">
                  <p className="text-sm font-[Figtree,sans-serif] text-[#7a1f14] leading-relaxed">
                    <span className="font-semibold text-[#cd3e2d]">The Dream Customers concept:</span>{' '}
                    Every client engagement starts by defining a curated list of specific companies and the exact individuals within them who are the highest-priority targets. This list drives all execution decisions.
                  </p>
                </div>

                <button
                  onClick={scrollToForm}
                  className="mt-8 self-start rounded-xl bg-[#cd3e2d] px-7 py-3.5 font-[Figtree,sans-serif] font-semibold text-white text-sm tracking-wide hover:bg-[#b83527] transition-colors"
                >
                  Start Your ABM Strategy
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 6. Lead Form CTA ── */}
      <section
        ref={leadFormRef}
        className="bg-[#0a0f1a] py-24 lg:py-32 relative overflow-hidden border-t border-[rgba(255,255,255,0.06)]"
      >
        {/* Blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#066aab 1px, transparent 1px), linear-gradient(90deg, #066aab 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-12">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-start">
            <div>
              <motion.span
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="inline-block text-xs tracking-[0.22em] uppercase text-[#066aab] font-[Figtree,sans-serif] mb-4"
              >
                Book a Strategy Call
              </motion.span>
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={1}
                className="font-[Urbanist,sans-serif] font-semibold tracking-[-0.02em] leading-[1.1] text-white"
                style={{ fontSize: 'clamp(2rem,3.8vw,3.2rem)' }}
              >
                Ready to Build Predictable Growth?
              </motion.h2>
              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={2}
                className="mt-5 text-[16px] leading-relaxed text-[#a8b3c6] font-[Figtree,sans-serif] max-w-[52ch]"
              >
                Book your free strategy call today. Tell us about your business, your targets, and your current sales challenges. We will map out a structured growth plan specific to your industrial or engineering company.
              </motion.p>

              <motion.ul
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={3}
                className="mt-8 space-y-3 text-[15px] text-[#a8b3c6] font-[Figtree,sans-serif]"
              >
                {[
                  'No generic advice. Industrial B2B specific strategy.',
                  'Understand your gaps before recommending anything.',
                  'Embedded execution partner, not an external vendor.',
                ].map((line, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#cd3e2d] flex-shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </motion.ul>
            </div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
              className="mt-14 lg:mt-0"
            >
              <LeadForm />
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}