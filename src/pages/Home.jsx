import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Target, TrendingUp, Users, Eye, LayoutGrid, Zap, Shield, BarChart3, ChevronRight } from 'lucide-react';
import StatBar from '../components/StatBar';
import PainPointsGrid from '../components/PainPointsGrid';
import ProcessSteps from '../components/ProcessSteps';
import ServiceCard from '../components/ServiceCard';
import ChannelBadges from '../components/ChannelBadges';
import InsightCard from '../components/InsightCard';
import CaseStudyCard from '../components/CaseStudyCard';
import LeadForm from '../components/LeadForm';
import SectionHeader from '../components/SectionHeader';
import { services } from '../data/services';
import { stats } from '../data/stats';
import { posts } from '../data/posts';
import { caseStudies } from '../data/caseStudies';

const differentiators = [
  { icon: Users, text: 'Functions as an embedded internal growth engine, not an external vendor' },
  { icon: LayoutGrid, text: 'Deep understanding of industrial and engineering B2B selling context' },
  { icon: Zap, text: 'Strategy AND execution combined — not strategy-only consulting' },
  { icon: Target, text: 'Account-Based Marketing focus — targeting high-value dream customers, not spray-and-pray' },
  { icon: ArrowRight, text: '360° omnichannel outreach across calling, email, LinkedIn, WhatsApp, and direct visits' },
  { icon: Eye, text: 'Transparent processes with measurable outcomes and accountability' },
  { icon: Shield, text: 'Team of engineers and specialists — not generic marketers' },
  { icon: BarChart3, text: 'Focused on sustainable and predictable growth, not vanity metrics' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export default function Home() {
  const [leadFormOpen, setLeadFormOpen] = useState(false);
  const [leadFormPrefill, setLeadFormPrefill] = useState('');

  const heroRef = useRef(null);
  const painRef = useRef(null);
  const solutionRef = useRef(null);
  const servicesRef = useRef(null);
  const diffRef = useRef(null);
  const caseRef = useRef(null);
  const channelRef = useRef(null);
  const insightsRef = useRef(null);
  const contactRef = useRef(null);

  const painInView = useInView(painRef, { once: true, margin: '-80px' });
  const solutionInView = useInView(solutionRef, { once: true, margin: '-80px' });
  const servicesInView = useInView(servicesRef, { once: true, margin: '-80px' });
  const diffInView = useInView(diffRef, { once: true, margin: '-80px' });
  const caseInView = useInView(caseRef, { once: true, margin: '-80px' });
  const channelInView = useInView(channelRef, { once: true, margin: '-80px' });
  const insightsInView = useInView(insightsRef, { once: true, margin: '-80px' });
  const contactInView = useInView(contactRef, { once: true, margin: '-80px' });

  function openLead(prefill) {
    setLeadFormPrefill(prefill || '');
    setLeadFormOpen(true);
  }

  return (
    <>
      {/* ── 1. HERO ────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0f1a]"
      >
        {/* Blueprint grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(#066aab 1px, transparent 1px), linear-gradient(90deg, #066aab 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Red accent glow */}
        <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] rounded-full bg-[#cd3e2d] opacity-[0.07] blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#066aab] opacity-[0.06] blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-32 lg:py-0">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="max-w-4xl"
          >
            <motion.span
              variants={fadeUp}
              className="inline-block text-xs tracking-[0.22em] uppercase font-medium text-[#cd3e2d] mb-6 font-['Figtree',sans-serif]"
            >
              B2B Growth Partner for Industrial &amp; Engineering Companies
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="font-['Urbanist',sans-serif] font-semibold text-white tracking-[-0.02em] leading-[1.05]"
              style={{ fontSize: 'clamp(3rem,6vw,6rem)' }}
            >
              Many Businesses Have Potential.{' '}
              <span className="text-[#cd3e2d]">Few Build Predictable Growth.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-8 text-[#94a3b8] font-['Figtree',sans-serif] text-lg leading-relaxed max-w-[65ch]"
            >
              MOTM Technologies embeds into your business as an internal growth engine — combining strategy, execution, and 360° omnichannel outreach to build a structured, measurable sales pipeline for engineering and manufacturing companies.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => openLead('Book your free strategy call today and grow your sales pipeline')}
                className="inline-flex items-center gap-2 bg-[#cd3e2d] hover:bg-[#b8341f] text-white font-['Figtree',sans-serif] font-semibold px-7 py-4 rounded-xl transition-colors duration-200"
              >
                Book a Free Strategy Call
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border border-[rgba(255,255,255,0.12)] hover:border-[#066aab] text-white font-['Figtree',sans-serif] font-medium px-7 py-4 rounded-xl transition-colors duration-200"
              >
                Explore Services
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Ticker strip */}
            <motion.div
              variants={fadeUp}
              className="mt-16 flex flex-wrap gap-x-8 gap-y-3"
            >
              {['140+ Companies Served', '100+ Team Members', 'Engineering-First Approach', 'Strategy + Execution'].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2 text-sm text-[#64748b] font-['Figtree',sans-serif]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#cd3e2d] flex-shrink-0" />
                  {item}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0f1a] to-transparent pointer-events-none" />
      </section>

      {/* ── 2. PAIN SECTION ───────────────────────────────────────────────── */}
      <section ref={painRef} className="bg-[#0f1520] py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            animate={painInView ? 'show' : 'hidden'}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionHeader
                eyebrow="Why Industrial Businesses Stall"
                title="Most companies don't have a product problem. They have a growth system problem."
                subtitle="If your growth is ad hoc, referral-dependent, and unscalable — you're not alone. These are the five patterns we see every time."
              />
            </motion.div>
            <motion.div variants={fadeUp} className="mt-14">
              <PainPointsGrid />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 3. SOLUTION SECTION ───────────────────────────────────────────── */}
      <section ref={solutionRef} className="bg-[#0a0f1a] py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            animate={solutionInView ? 'show' : 'hidden'}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionHeader
                eyebrow="How MOTM Works"
                title="A four-step system that builds predictable B2B growth."
                subtitle="We don't hand you a slide deck and walk away. We embed in your process — from audit to continuous pipeline optimization."
              />
            </motion.div>
            <motion.div variants={fadeUp} className="mt-16">
              <ProcessSteps />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 4. SERVICES OVERVIEW ──────────────────────────────────────────── */}
      <section ref={servicesRef} className="bg-[#0f1520] py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            animate={servicesInView ? 'show' : 'hidden'}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionHeader
                eyebrow="Core Services"
                title="Everything you need to build a structured sales pipeline."
                subtitle="From audit to execution to optimization — each service connects to the next as one integrated growth system."
              />
            </motion.div>

            <motion.div
              variants={stagger}
              className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {services.slice(0, 4).map((service, index) => (
                <motion.div key={service.name} variants={fadeUp}>
                  <ServiceCard service={service} index={index} />
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 text-center">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border border-[rgba(255,255,255,0.12)] hover:border-[#cd3e2d] text-white font-['Figtree',sans-serif] font-medium px-7 py-4 rounded-xl transition-colors duration-200"
              >
                View All Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 5. STAT BAR ───────────────────────────────────────────────────── */}
      <StatBar stats={stats} />

      {/* ── 6. DIFFERENTIATORS ────────────────────────────────────────────── */}
      <section ref={diffRef} className="bg-[#0a0f1a] py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            animate={diffInView ? 'show' : 'hidden'}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionHeader
                eyebrow="Why MOTM"
                title="Built differently from any agency you've worked with."
                subtitle="These aren't marketing claims — they're the operating principles we're held accountable to every engagement."
              />
            </motion.div>

            <motion.div
              variants={stagger}
              className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {differentiators.map((d, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="flex items-start gap-4 rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] p-6 hover:border-[rgba(205,62,45,0.3)] transition-colors duration-200"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[rgba(205,62,45,0.1)] flex items-center justify-center">
                    <d.icon className="w-5 h-5 text-[#cd3e2d]" />
                  </div>
                  <p className="font-['Figtree',sans-serif] text-[#cbd5e1] leading-relaxed text-[0.95rem]">{d.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 7. CASE STUDIES PREVIEW ───────────────────────────────────────── */}
      <section ref={caseRef} className="bg-[#0f1520] py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            animate={caseInView ? 'show' : 'hidden'}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionHeader
                eyebrow="Client Results"
                title="Real outcomes for industrial and engineering companies."
                subtitle="Every engagement is different. The outcome is always the same — structured, measurable pipeline growth."
              />
            </motion.div>

            <motion.div
              variants={stagger}
              className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {caseStudies.slice(0, 3).map((cs, index) => (
                <motion.div key={cs.title} variants={fadeUp}>
                  <CaseStudyCard caseStudy={cs} index={index} />
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 text-center">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 border border-[rgba(255,255,255,0.12)] hover:border-[#066aab] text-white font-['Figtree',sans-serif] font-medium px-7 py-4 rounded-xl transition-colors duration-200"
              >
                View All Case Studies
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 8. CHANNEL SECTION ────────────────────────────────────────────── */}
      <section ref={channelRef} className="bg-[#0a0f1a] py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            animate={channelInView ? 'show' : 'hidden'}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionHeader
                eyebrow="Omnichannel Outreach"
                title="We reach your buyers wherever decisions are made."
                subtitle="One message, five channels, zero gaps. Our 360° outreach covers every touchpoint that matters in industrial B2B buying."
              />
            </motion.div>

            <motion.div variants={fadeUp} className="mt-12">
              <ChannelBadges className="justify-center" />
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 text-center">
              <p className="font-['Figtree',sans-serif] text-[#64748b] text-sm max-w-[55ch] mx-auto">
                Personalized communication. Specific companies. Named decision-makers. High-value dream customers targeted through Account-Based Marketing.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 9. INSIGHTS PREVIEW ───────────────────────────────────────────── */}
      <section ref={insightsRef} className="bg-[#0f1520] py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            animate={insightsInView ? 'show' : 'hidden'}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
              <SectionHeader
                eyebrow="Insights"
                title="B2B growth thinking for industrial leaders."
                subtitle="Perspectives on sales strategy, ABM, and pipeline development for engineering and manufacturing companies."
              />
              <Link
                to="/insights"
                className="flex-shrink-0 inline-flex items-center gap-2 text-[#066aab] hover:text-[#cd3e2d] font-['Figtree',sans-serif] font-medium text-sm transition-colors duration-200 whitespace-nowrap"
              >
                All Articles
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {posts.slice(0, 3).map((post, index) => (
                <motion.div key={post.slug} variants={fadeUp}>
                  <InsightCard post={post} index={index} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 10. CONTACT CTA ───────────────────────────────────────────────── */}
      <section ref={contactRef} className="bg-[#0a0f1a] py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            animate={contactInView ? 'show' : 'hidden'}
            variants={stagger}
          >
            {/* Blueprint grid accent */}
            <div className="relative rounded-3xl border border-[rgba(205,62,45,0.2)] bg-[rgba(205,62,45,0.03)] overflow-hidden">
              <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(#cd3e2d 1px, transparent 1px), linear-gradient(90deg, #cd3e2d 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
              />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 p-10 lg:p-16">
                {/* Left: copy */}
                <motion.div variants={fadeUp} className="flex flex-col justify-center">
                  <span className="text-xs tracking-[0.22em] uppercase font-medium text-[#cd3e2d] mb-4 font-['Figtree',sans-serif]">
                    Book a Strategy Call
                  </span>
                  <h2
                    className="font-['Urbanist',sans-serif] font-semibold text-white tracking-[-0.02em] leading-[1.1]"
                    style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}
                  >
                    Ready to build a predictable sales pipeline?
                  </h2>
                  <p className="mt-5 font-['Figtree',sans-serif] text-[#94a3b8] leading-relaxed text-lg">
                    Book your free strategy call today and grow your sales pipeline. No generic advice — a structured diagnostic of your current growth approach, tailored to your industry.
                  </p>

                  <ul className="mt-8 space-y-3">
                    {[
                      'Free 45-minute strategy session',
                      'Audit of your current pipeline and gaps',
                      'Recommended next steps — specific to your business',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3 font-['Figtree',sans-serif] text-[#cbd5e1] text-sm">
                        <CheckCircle2 className="w-4 h-4 text-[#cd3e2d] flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-[#066aab] hover:text-[#cd3e2d] font-['Figtree',sans-serif] font-medium text-sm transition-colors duration-200"
                    >
                      Or visit our full contact page
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>

                {/* Right: inline LeadForm */}
                <motion.div variants={fadeUp}>
                  <LeadForm prefill={leadFormPrefill} inline />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lead form modal */}
      {leadFormOpen && (
        <LeadForm
          prefill={leadFormPrefill}
          onClose={() => setLeadFormOpen(false)}
        />
      )}
    </>
  );
}