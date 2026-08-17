import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { posts } from '../data/posts';
import InsightCard from '../components/InsightCard';
import LeadForm from '../components/LeadForm';
import SectionHeader from '../components/SectionHeader';

const ALL_CATEGORY = 'All';

export default function InsightsListing() {
  const categories = useMemo(() => {
    const cats = posts.map((p) => p.category);
    return [ALL_CATEGORY, ...Array.from(new Set(cats))];
  }, []);

  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);

  const filtered = useMemo(() => {
    if (activeCategory === ALL_CATEGORY) return posts;
    return posts.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="bg-[#faf9f7] min-h-screen">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#0a0f1a] pt-32 pb-20 md:pt-40 md:pb-28">
        {/* faint grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(205,62,45,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#cd3e2d] mb-4 font-['Figtree',sans-serif]">
              Insights & Ideas
            </span>
            <h1
              className="font-['Urbanist',sans-serif] font-semibold tracking-[-0.02em] text-white leading-[1.05]"
              style={{ fontSize: 'clamp(2.8rem, 5.5vw, 5.5rem)' }}
            >
              B2B Industrial Growth
              <br />
              <span className="text-[#cd3e2d]">Thinking</span>
            </h1>
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-white/60 font-['Figtree',sans-serif]">
              Practical perspectives on B2B lead generation, account-based
              marketing, omnichannel outreach, and building predictable growth
              systems for engineering and manufacturing companies.
            </p>
          </motion.div>
        </div>

        {/* bottom fade into page bg */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-b from-transparent to-[#faf9f7]" />
      </section>

      {/* ── Category Filter Pills ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 lg:px-12 pt-12 pb-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-3"
        >
          {categories.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={[
                  'px-5 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-200 border font-["Figtree",sans-serif]',
                  isActive
                    ? 'bg-[#cd3e2d] text-white border-[#cd3e2d] shadow-sm'
                    : 'bg-white text-[#1a1a1a] border-[#e0ddd8] hover:border-[#cd3e2d] hover:text-[#cd3e2d]',
                ].join(' ')}
              >
                {cat}
              </button>
            );
          })}
        </motion.div>

        <div className="mt-6 h-px bg-[#e0ddd8]" />
      </section>

      {/* ── Posts Grid ───────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 lg:px-12 py-14">
        {filtered.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#6b6660] font-['Figtree',sans-serif] text-lg py-16 text-center"
          >
            No posts in this category yet. Check back soon.
          </motion.p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, index) => (
              <InsightCard key={post.slug} post={post} index={index} />
            ))}
          </div>
        )}
      </section>

      {/* ── Bottom LeadForm CTA Strip ─────────────────────────────── */}
      <section className="bg-[#0a0f1a] relative overflow-hidden">
        {/* faint grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(205,62,45,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.4) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12 py-20 lg:py-28">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#cd3e2d] mb-4 font-['Figtree',sans-serif]"
            >
              Ready to Grow?
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-['Urbanist',sans-serif] font-semibold text-white leading-[1.08] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
            >
              Turn Ideas into a Predictable
              <br />
              <span className="text-[#cd3e2d]">Sales Pipeline</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-5 text-white/60 text-lg leading-relaxed font-['Figtree',sans-serif]"
            >
              Book your free strategy call today and get a structured growth
              plan built for your engineering or manufacturing business.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl mx-auto"
          >
            <LeadForm variant="inline" />
          </motion.div>
        </div>
      </section>
    </main>
  );
}