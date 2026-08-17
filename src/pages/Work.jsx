import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CheckCircle2, TrendingUp, Target, BarChart3 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import CaseStudyCard from '../components/CaseStudyCard';
import StatBar from '../components/StatBar';
import LeadForm from '../components/LeadForm';
import { caseStudies } from '../data/caseStudies';

const resultsSummary = [
  {
    icon: TrendingUp,
    label: 'Pipeline Visibility',
    description: 'Structured pipeline tracking replacing ad hoc referral dependency',
  },
  {
    icon: Target,
    label: 'ABM Precision',
    description: 'High-value dream customers reached through account-based targeting',
  },
  {
    icon: BarChart3,
    label: 'Predictable Growth',
    description: 'Scalable systems replacing one-off wins with repeatable revenue',
  },
];

export default function Work() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [accessGranted, setAccessGranted] = useState(false);

  function handleViewCaseStudy(study) {
    setSelectedStudy(study);
    setModalOpen(true);
  }

  function handleModalClose() {
    setModalOpen(false);
    setTimeout(() => {
      if (!accessGranted) setSelectedStudy(null);
    }, 300);
  }

  function handleFormSuccess() {
    setAccessGranted(true);
  }

  return (
    <main className="bg-[#faf9f7] text-[#1a1a1a] min-h-screen">
      {/* ── 1. PAGE HERO ── */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-[#0a0f1a] relative overflow-hidden">
        {/* Blueprint grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(205,62,45,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="max-w-[1280px] mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-xs tracking-[0.22em] uppercase font-medium text-[#cd3e2d] mb-5 font-['Figtree',sans-serif]">
              Client Results
            </span>
            <h1
              className="font-['Urbanist',sans-serif] font-semibold text-white leading-[1.05] tracking-[-0.02em] mb-6"
              style={{ fontSize: 'clamp(3rem,6vw,6rem)' }}
            >
              Measurable,{' '}
              <span className="text-[#cd3e2d]">Predictable</span>{' '}
              Outcomes
            </h1>
            <p className="font-['Figtree',sans-serif] text-[#a0aaba] text-lg leading-relaxed max-w-[62ch]">
              Every engagement MOTM Technologies runs is built on structured growth systems, not guesswork. These are the results industrial and engineering companies achieve when growth becomes a process.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── 2. CASE STUDY CARDS GRID ── */}
      <section className="py-24 md:py-32 bg-[#faf9f7]">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHeader
            eyebrow="Case Studies"
            title="Results Across Industrial B2B Segments"
            subtitle="Three anonymized case studies drawn from MOTM's work with engineering, precision manufacturing, and automation companies in India."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <CaseStudyCard
                key={study.id || index}
                study={study}
                index={index}
                onViewCaseStudy={() => handleViewCaseStudy(study)}
              />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-10 text-center text-sm text-[#7a8394] font-['Figtree',sans-serif]"
          >
            Clients are anonymized to protect confidentiality. Full details unlocked after form submission.
          </motion.p>
        </div>
      </section>

      {/* ── 3. RESULTS SUMMARY STAT BAR ── */}
      <section className="py-20 md:py-28 bg-[#0a0f1a] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(6,106,171,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(6,106,171,0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="max-w-[1280px] mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-14"
          >
            <span className="text-xs tracking-[0.22em] uppercase text-[#cd3e2d] font-medium font-['Figtree',sans-serif]">
              What We Deliver
            </span>
            <h2
              className="mt-4 font-['Urbanist',sans-serif] font-semibold text-white tracking-[-0.02em]"
              style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}
            >
              Consistent Across Every Engagement
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {resultsSummary.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.09 }}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-8 hover:border-[#cd3e2d]/30 transition-colors"
                >
                  <Icon className="h-8 w-8 text-[#cd3e2d]" />
                  <h3 className="mt-6 font-['Urbanist',sans-serif] font-semibold text-white text-xl">
                    {item.label}
                  </h3>
                  <p className="mt-3 text-[#a0aaba] font-['Figtree',sans-serif] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <StatBar />
        </div>
      </section>

      {/* ── GATED LEAD FORM MODAL ── */}
      <AnimatePresence>
        {modalOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
              onClick={handleModalClose}
            />

            {/* Modal panel */}
            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.95, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 24 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="relative bg-[#faf9f7] rounded-2xl shadow-2xl w-full max-w-lg pointer-events-auto overflow-hidden">
                {/* Red top accent bar */}
                <div className="h-1 w-full bg-[#cd3e2d]" />

                <div className="p-8 md:p-10">
                  <button
                    onClick={handleModalClose}
                    className="absolute top-5 right-5 p-2 rounded-lg text-[#7a8394] hover:text-[#1a1a1a] hover:bg-[#e5e2dc] transition-colors"
                    aria-label="Close modal"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  {!accessGranted ? (
                    <>
                      <span className="text-xs tracking-[0.2em] uppercase text-[#066aab] font-medium font-['Figtree',sans-serif]">
                        {selectedStudy?.industry || 'Case Study'}
                      </span>
                      <h2 className="mt-3 font-['Urbanist',sans-serif] font-semibold text-[#1a1a1a] text-2xl leading-snug">
                        Enter Your Details to View the Case Studies
                      </h2>
                      <p className="mt-2 text-sm text-[#7a8394] font-['Figtree',sans-serif]">
                        Full case study details are shared directly after you submit. We never spam.
                      </p>
                      <div className="mt-6">
                        <LeadForm variant="modal" onSuccess={handleFormSuccess} />
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-4">
                      <CheckCircle2 className="h-12 w-12 text-[#cd3e2d] mx-auto mb-4" />
                      <h2 className="font-['Urbanist',sans-serif] font-semibold text-[#1a1a1a] text-2xl mb-3">
                        Details Received
                      </h2>
                      <p className="text-[#7a8394] font-['Figtree',sans-serif] leading-relaxed max-w-[40ch] mx-auto">
                        Our team will share the full case study details with you shortly. Expect to hear from us within one business day.
                      </p>
                      <button
                        onClick={handleModalClose}
                        className="mt-8 inline-flex items-center gap-2 bg-[#cd3e2d] text-white font-medium rounded-xl px-6 py-3 hover:bg-[#b83527] transition-colors font-['Figtree',sans-serif]"
                      >
                        Close <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── 5. BOTTOM CTA WITH INLINE LEAD FORM ── */}
      <section className="py-24 md:py-32 bg-[#faf9f7]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <span className="text-xs tracking-[0.22em] uppercase text-[#cd3e2d] font-medium font-['Figtree',sans-serif]">
                Start Your Growth Journey
              </span>
              <h2
                className="mt-4 font-['Urbanist',sans-serif] font-semibold text-[#1a1a1a] tracking-[-0.02em] leading-[1.1]"
                style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}
              >
                Ready to be our next{' '}
                <span className="text-[#cd3e2d]">success story?</span>
              </h2>
              <p className="mt-5 text-[#4a5568] font-['Figtree',sans-serif] text-lg leading-relaxed max-w-[58ch] mx-auto">
                Book your free strategy call today and we will audit your current sales pipeline, identify the gaps, and map the right growth system for your business.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="max-w-xl mx-auto bg-white rounded-2xl border border-[#e5e2dc] shadow-sm p-8 md:p-10"
          >
            <div className="h-1 w-12 bg-[#cd3e2d] rounded-full mb-8" />
            <LeadForm variant="inline" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-[#7a8394] font-['Figtree',sans-serif]"
          >
            {[
              'No commitment required',
              '140+ companies served',
              'Team of engineers, not generalists',
            ].map((trust) => (
              <span key={trust} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#cd3e2d] inline-block" />
                {trust}
              </span>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}