import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Tag } from 'lucide-react';
import ImagePanel from './ImagePanel';
import LeadForm from './LeadForm';

export default function CaseStudyCard({ caseStudy, index = 0 }) {
  const [modalOpen, setModalOpen] = useState(false);

  const { title, client, industry, challenge, outcome, imageRef } = caseStudy;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="group rounded-2xl border border-[#e2e2de] bg-white overflow-hidden hover:border-[#066aab]/40 hover:shadow-lg transition-all duration-300 flex flex-col"
      >
        {/* Image Panel */}
        <div className="relative overflow-hidden">
          <ImagePanel
            imageRef={imageRef}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Industry tag overlay */}
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1.5 bg-[#066aab] text-white text-xs font-semibold tracking-[0.08em] uppercase px-3 py-1.5 rounded-full font-[Figtree,sans-serif]">
              <Tag className="w-3 h-3" />
              {industry}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="flex flex-col flex-1 p-6 gap-4">
          {/* Client label */}
          {client && (
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#6b7280] font-[Figtree,sans-serif]">
              {client}
            </p>
          )}

          {/* Title */}
          <h3 className="font-[Urbanist,sans-serif] font-semibold text-[1.15rem] leading-snug text-[#1a1a1a] group-hover:text-[#cd3e2d] transition-colors duration-200">
            {title}
          </h3>

          {/* Divider */}
          <div className="w-10 h-px bg-[#cd3e2d]/40" />

          {/* Challenge snippet */}
          {challenge && (
            <div>
              <span className="block text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-[#066aab] font-[Figtree,sans-serif] mb-1">
                Challenge
              </span>
              <p className="text-sm text-[#4b5563] font-[Figtree,sans-serif] leading-relaxed line-clamp-2">
                {challenge}
              </p>
            </div>
          )}

          {/* Outcome */}
          {outcome && (
            <div>
              <span className="block text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-[#cd3e2d] font-[Figtree,sans-serif] mb-1">
                Outcome
              </span>
              <p className="text-sm text-[#1a1a1a] font-[Figtree,sans-serif] leading-relaxed font-medium line-clamp-2">
                {outcome}
              </p>
            </div>
          )}

          {/* Spacer to push CTA to bottom */}
          <div className="flex-1" />

          {/* CTA */}
          <button
            onClick={() => setModalOpen(true)}
            aria-label={`View case study: ${title}`}
            className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#066aab] font-[Figtree,sans-serif] hover:text-[#cd3e2d] transition-colors duration-200 group/link"
          >
            <span>View Case Study</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
          </button>
        </div>
      </motion.div>

      {/* Gated Lead Form Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Access case study"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Red accent bar at top */}
            <div className="h-1 w-full bg-[#cd3e2d]" />

            {/* Close button */}
            <button
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 text-[#6b7280] hover:text-[#1a1a1a] transition-colors duration-150 z-20"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>

            {/* Context header inside modal */}
            <div className="px-6 pt-6 pb-0">
              <span className="inline-block bg-[#066aab]/10 text-[#066aab] text-xs font-semibold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full font-[Figtree,sans-serif] mb-3">
                {industry}
              </span>
              <p className="text-xs text-[#6b7280] font-[Figtree,sans-serif] line-clamp-2 mb-2">
                {title}
              </p>
            </div>

            {/* Lead Form */}
            <LeadForm
              title="Enter Your Details to View the Case Study"
              subtitle="Full case study access is provided immediately after you submit your details."
              variant="modal"
            />
          </motion.div>
        </div>
      )}
    </>
  );
}