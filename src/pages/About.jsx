import { motion } from 'framer-motion';
import {
  Target,
  Users,
  BarChart3,
  Zap,
  Eye,
  CheckCircle2,
  TrendingUp,
  Layers,
  Radio,
  ClipboardList,
  Award,
  MapPin,
  Phone,
  Globe,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ImagePanel from '../components/ImagePanel';
import StatBar from '../components/StatBar';
import PainPointsGrid from '../components/PainPointsGrid';
import { stats } from '../data/stats';

const differentiators = [
  {
    icon: Layers,
    title: 'Embedded Growth Engine',
    body: 'Functions as an embedded internal growth engine, not an external vendor kept at arm\'s length.',
  },
  {
    icon: Target,
    title: 'Industrial B2B Expertise',
    body: 'Deep understanding of industrial and engineering B2B selling context — not generic marketers.',
  },
  {
    icon: Zap,
    title: 'Strategy AND Execution',
    body: 'Strategy and execution combined in one engagement — not strategy-only consulting with no follow-through.',
  },
  {
    icon: Award,
    title: 'Account-Based Marketing',
    body: 'ABM focus — targeting high-value dream customers and decision-makers, not spray-and-pray outreach.',
  },
  {
    icon: Radio,
    title: '360° Omnichannel Outreach',
    body: 'Full-spectrum outreach across calling, email, LinkedIn, WhatsApp, and direct visits.',
  },
  {
    icon: Eye,
    title: 'Transparent Processes',
    body: 'Transparent processes with measurable outcomes and clear accountability at every stage.',
  },
  {
    icon: Users,
    title: 'Engineers and Specialists',
    body: 'A team of 100+ engineers and specialists who understand the products, industries, and buyers.',
  },
  {
    icon: TrendingUp,
    title: 'Predictable, Sustainable Growth',
    body: 'Focused on sustainable and predictable growth pipelines — never vanity metrics or short-term noise.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function About() {
  return (
    <main className="bg-[#faf9f7] text-[#1a1a1a]">

      {/* ── 1. PAGE HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#0a0f1a] pt-32 pb-24 md:pt-40 md:pb-32">
        {/* subtle blueprint grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#cd3e2d 1px, transparent 1px), linear-gradient(90deg, #cd3e2d 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-3xl"
          >
            <span className="inline-block text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-[Figtree] mb-4">
              Our Company
            </span>
            <h1
              className="font-[Urbanist] font-semibold text-white leading-[1.05] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(3rem, 6vw, 6rem)' }}
            >
              Who{' '}
              <span className="relative inline-block">
                We Are
                <span
                  className="absolute left-0 -bottom-2 h-[5px] w-full rounded-full bg-[#cd3e2d]"
                  aria-hidden="true"
                />
              </span>
            </h1>
            <p className="mt-8 max-w-[62ch] text-[17px] leading-relaxed text-[#a8b3c0] font-[Figtree]">
              MOTM Technologies is a B2B growth partner built specifically for
              industrial and engineering companies. We are not a typical marketing
              agency. We work inside your growth process as a structured, embedded
              engine that generates qualified opportunities and measurable results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── 2. MISSION STATEMENT ─────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#faf9f7]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
          <SectionHeader
            eyebrow="Our Mission"
            title="Not a Vendor. An Embedded Growth Engine."
            subtitle="Most industrial businesses struggle to grow because they lack a system, not because their product is weak. Growth stays ad hoc, referral-dependent, and unscalable. MOTM exists to change that."
          />

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: ClipboardList,
                heading: 'System-First Thinking',
                copy: 'We build structured, repeatable growth systems that replace ad hoc, referral-only pipelines with predictable, measurable opportunity flow.',
              },
              {
                icon: Target,
                heading: 'Right Customers. Right Message.',
                copy: 'Industrial B2B requires precision. We identify your ideal customers, reach the correct decision-makers, and align every message to their real buying context.',
              },
              {
                icon: BarChart3,
                heading: 'Outcomes, Not Activities',
                copy: 'Every engagement is accountable to pipeline, conversion, and revenue metrics. Transparent reporting keeps results visible at every stage.',
              },
            ].map((card, i) => (
              <motion.div
                key={card.heading}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-2xl border border-[#e5e2dc] bg-white p-8 hover:border-[#cd3e2d]/40 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#cd3e2d]/10">
                  <card.icon className="h-6 w-6 text-[#cd3e2d]" />
                </div>
                <h3 className="mt-6 font-[Urbanist] font-semibold text-xl text-[#1a1a1a]">
                  {card.heading}
                </h3>
                <p className="mt-3 font-[Figtree] text-[15px] leading-relaxed text-[#6b7280]">
                  {card.copy}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. TEAM IMAGE PANEL ──────────────────────────────────────── */}
      <section className="py-0 bg-[#f0ede8]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-12 py-24 md:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-[Figtree]">
                Our Team
              </span>
              <h2
                className="mt-4 font-[Urbanist] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a]"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
              >
                100+ Engineers and Specialists
              </h2>
              <p className="mt-6 font-[Figtree] text-[16px] leading-relaxed text-[#4b5563] max-w-[58ch]">
                Unlike generalist marketing agencies, MOTM is staffed by engineers
                and domain specialists who understand the products, the industries,
                the supply chains, and the real buying behaviour of industrial B2B
                decision-makers.
              </p>
              <p className="mt-4 font-[Figtree] text-[16px] leading-relaxed text-[#4b5563] max-w-[58ch]">
                That technical fluency means every pitch, every outreach message,
                and every account strategy is grounded in how industrial buyers
                actually evaluate suppliers — not in generic sales scripts.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  'Engineers who speak the language of your customers',
                  'Sales specialists trained in B2B industrial dynamics',
                  'ABM strategists focused on high-value accounts',
                  'Execution teams across every outreach channel',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-[Figtree] text-[15px] text-[#374151]">
                    <CheckCircle2 className="h-5 w-5 text-[#cd3e2d] mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <ImagePanel
                imageRef="teamImage"
                alt="MOTM Technologies team of engineers and specialists"
                className="rounded-2xl overflow-hidden aspect-[4/3] w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 4. STAT BAR ──────────────────────────────────────────────── */}
      <StatBar stats={stats} />

      {/* ── 5. PAIN POINTS GRID ──────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#faf9f7]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
          <SectionHeader
            eyebrow="Problems We Solve"
            title="Why Industrial Companies Fail to Grow"
            subtitle="These are the structural growth failures we see repeatedly inside engineering and manufacturing businesses — and the exact problems MOTM is built to eliminate."
          />
          <div className="mt-16">
            <PainPointsGrid />
          </div>
        </div>
      </section>

      {/* ── 6. DIFFERENTIATORS LIST ──────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#0a0f1a] relative overflow-hidden">
        {/* blueprint grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#066aab 1px, transparent 1px), linear-gradient(90deg, #066aab 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-12">
          <SectionHeader
            eyebrow="Why MOTM"
            title="What Makes Us Different"
            subtitle="Eight structural reasons MOTM delivers where generic agencies and one-off consultants fall short."
            light
          />

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((d, i) => (
              <motion.div
                key={d.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 hover:border-[#cd3e2d]/40 transition-colors group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#cd3e2d]/15 group-hover:bg-[#cd3e2d]/25 transition-colors">
                  <d.icon className="h-5 w-5 text-[#cd3e2d]" />
                </div>
                <h3 className="mt-5 font-[Urbanist] font-semibold text-[17px] text-white leading-snug">
                  {d.title}
                </h3>
                <p className="mt-2 font-[Figtree] text-[14px] leading-relaxed text-[#8a9ab0]">
                  {d.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. ADDRESS & CONTACT BLOCK ───────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#faf9f7]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-[Figtree]">
                Reach Out
              </span>
              <h2
                className="mt-4 font-[Urbanist] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a]"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
              >
                Reach Out and Connect
              </h2>
              <p className="mt-5 font-[Figtree] text-[16px] leading-relaxed text-[#4b5563] max-w-[54ch]">
                If your engineering or manufacturing business needs a structured
                growth system — not a vendor relationship — start the conversation
                with MOTM Technologies today.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#cd3e2d]/10">
                    <MapPin className="h-5 w-5 text-[#cd3e2d]" />
                  </div>
                  <div>
                    <p className="font-[Urbanist] font-semibold text-[15px] text-[#1a1a1a]">
                      Office Address
                    </p>
                    <address className="mt-1 not-italic font-[Figtree] text-[14px] leading-relaxed text-[#6b7280]">
                      Beside Mahindra Showroom, First Floor,<br />
                      Reality Warehousing Pvt Ltd,<br />
                      Gat No.-1337/1, Pune-Nagar Road,<br />
                      Wagholi, Pune - 412207, India
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#066aab]/10">
                    <Globe className="h-5 w-5 text-[#066aab]" />
                  </div>
                  <div>
                    <p className="font-[Urbanist] font-semibold text-[15px] text-[#1a1a1a]">
                      Website
                    </p>
                    <p className="mt-1 font-[Figtree] text-[14px] text-[#066aab]">
                      motmtechnologies.com
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="rounded-2xl border border-[#e5e2dc] bg-white p-10"
            >
              <h3 className="font-[Urbanist] font-semibold text-xl text-[#1a1a1a]">
                Book Your Free Strategy Call
              </h3>
              <p className="mt-3 font-[Figtree] text-[15px] leading-relaxed text-[#6b7280]">
                Book your free strategy call today and grow your sales pipeline.
                Tell us about your business and we will map out how a structured
                growth system could work for you.
              </p>
              <a
                href="/contact"
                className="mt-8 inline-block rounded-xl bg-[#cd3e2d] px-7 py-3.5 font-[Urbanist] font-semibold text-[15px] text-white hover:bg-[#b83526] transition-colors"
              >
                Start the Conversation
              </a>

              <div className="mt-8 border-t border-[#e5e2dc] pt-8">
                <p className="font-[Urbanist] font-semibold text-[14px] uppercase tracking-[0.12em] text-[#1a1a1a] mb-4">
                  Industries We Serve
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Engineering',
                    'Manufacturing',
                    'Industrial Products',
                    'Precision Components',
                    'Automation',
                    'EPC',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#e5e2dc] px-3 py-1 font-[Figtree] text-[13px] text-[#4b5563] bg-[#faf9f7]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </main>
  );
}