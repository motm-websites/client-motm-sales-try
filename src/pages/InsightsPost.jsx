import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Tag, ChevronRight } from 'lucide-react';
import { posts } from '../data/posts';
import InsightCard from '../components/InsightCard';
import LeadForm from '../components/LeadForm';

export default function InsightsPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#faf9f7] flex flex-col items-center justify-center px-6 text-center">
        <span className="text-7xl mb-6">🔍</span>
        <h1
          className="font-display text-4xl font-semibold text-[#1a1a1a] tracking-tight mb-4"
          style={{ fontFamily: 'Urbanist, sans-serif' }}
        >
          Article Not Found
        </h1>
        <p
          className="text-[#555] text-lg mb-8 max-w-md"
          style={{ fontFamily: 'Figtree, sans-serif' }}
        >
          The insight you are looking for does not exist or may have been moved.
        </p>
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 bg-[#cd3e2d] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#b8361f] transition-colors"
          style={{ fontFamily: 'Figtree, sans-serif' }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Insights
        </Link>
      </div>
    );
  }

  const relatedPosts = posts.filter((p) => p.slug !== slug).slice(0, 2);

  const IconComponent = post.icon;

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Post Hero */}
      <section className="bg-[#0a0f1a] relative overflow-hidden pt-32 pb-20 px-6">
        {/* Faint grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#066aab 1px, transparent 1px), linear-gradient(90deg, #066aab 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-8"
          >
            <Link
              to="/insights"
              className="text-[#066aab] hover:text-[#cd3e2d] transition-colors text-sm font-medium flex items-center gap-1"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              <ArrowLeft className="w-4 h-4" />
              Insights
            </Link>
            <ChevronRight className="w-4 h-4 text-[#444]" />
            <span
              className="text-[#888] text-sm truncate max-w-[200px]"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              {post.title}
            </span>
          </motion.div>

          {/* Category tag */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mb-6"
          >
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase bg-[#066aab]/20 text-[#66b3e8] border border-[#066aab]/30 px-3 py-1.5 rounded-full"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              <Tag className="w-3 h-3" />
              {post.category}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="text-[clamp(2rem,4vw,3.5rem)] font-semibold text-white leading-[1.1] tracking-[-0.02em] mb-6"
            style={{ fontFamily: 'Urbanist, sans-serif' }}
          >
            {post.title}
          </motion.h1>

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="flex flex-wrap items-center gap-5 text-[#888]"
            style={{ fontFamily: 'Figtree, sans-serif' }}
          >
            <span className="flex items-center gap-1.5 text-sm">
              <Calendar className="w-4 h-4" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5 text-sm">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
            {IconComponent && (
              <span className="flex items-center gap-1.5 text-2xl">
                <IconComponent className="w-5 h-5 text-[#cd3e2d]" />
              </span>
            )}
          </motion.div>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          {post.articleContent ? (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="prose-custom"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              {post.articleContent.map((block, i) => {
                if (block.type === 'paragraph') {
                  return (
                    <p
                      key={i}
                      className="text-[#444] text-[17px] leading-[1.75] mb-6 max-w-[70ch]"
                      style={{ fontFamily: 'Figtree, sans-serif' }}
                    >
                      {block.text}
                    </p>
                  );
                }
                if (block.type === 'h2') {
                  return (
                    <h2
                      key={i}
                      className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-[#1a1a1a] tracking-[-0.015em] mt-12 mb-4"
                      style={{ fontFamily: 'Urbanist, sans-serif' }}
                    >
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === 'h3') {
                  return (
                    <h3
                      key={i}
                      className="text-xl font-semibold text-[#1a1a1a] tracking-[-0.01em] mt-8 mb-3"
                      style={{ fontFamily: 'Urbanist, sans-serif' }}
                    >
                      {block.text}
                    </h3>
                  );
                }
                if (block.type === 'ul') {
                  return (
                    <ul key={i} className="mb-6 space-y-2 pl-0">
                      {block.items.map((item, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-3 text-[#444] text-[17px] leading-[1.7]"
                          style={{ fontFamily: 'Figtree, sans-serif' }}
                        >
                          <span className="mt-[6px] flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#cd3e2d]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === 'ol') {
                  return (
                    <ol key={i} className="mb-6 space-y-2 pl-0 counter-reset-list">
                      {block.items.map((item, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-3 text-[#444] text-[17px] leading-[1.7]"
                          style={{ fontFamily: 'Figtree, sans-serif' }}
                        >
                          <span
                            className="flex-shrink-0 w-6 h-6 rounded-full bg-[#066aab] text-white text-xs font-bold flex items-center justify-center mt-[2px]"
                            style={{ fontFamily: 'Urbanist, sans-serif' }}
                          >
                            {j + 1}
                          </span>
                          {item}
                        </li>
                      ))}
                    </ol>
                  );
                }
                if (block.type === 'callout') {
                  return (
                    <div
                      key={i}
                      className="my-8 border-l-4 border-[#cd3e2d] bg-[#fff8f7] rounded-r-xl px-6 py-5"
                    >
                      <p
                        className="text-[#cd3e2d] font-semibold text-base leading-relaxed"
                        style={{ fontFamily: 'Figtree, sans-serif' }}
                      >
                        {block.text}
                      </p>
                    </div>
                  );
                }
                if (block.type === 'faq') {
                  return (
                    <div key={i} className="mt-12">
                      <h2
                        className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-[#1a1a1a] tracking-[-0.015em] mb-8"
                        style={{ fontFamily: 'Urbanist, sans-serif' }}
                      >
                        Frequently Asked Questions
                      </h2>
                      <div className="space-y-6">
                        {block.items.map((faq, j) => (
                          <div
                            key={j}
                            className="border border-[#e5e2dc] rounded-2xl p-6 bg-white"
                          >
                            <h3
                              className="font-semibold text-[#1a1a1a] text-lg mb-2"
                              style={{ fontFamily: 'Urbanist, sans-serif' }}
                            >
                              {faq.q}
                            </h3>
                            <p
                              className="text-[#555] leading-relaxed text-[16px]"
                              style={{ fontFamily: 'Figtree, sans-serif' }}
                            >
                              {faq.a}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }
                if (block.type === 'divider') {
                  return (
                    <hr
                      key={i}
                      className="my-10 border-[#e5e2dc]"
                    />
                  );
                }
                return null;
              })}
            </motion.div>
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[#555] text-lg"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              {post.excerpt}
            </motion.p>
          )}

          {/* Author / Brand Block */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-14 pt-8 border-t border-[#e5e2dc] flex items-center gap-5"
          >
            <div className="w-12 h-12 rounded-full bg-[#cd3e2d] flex items-center justify-center flex-shrink-0">
              <span
                className="text-white font-bold text-base"
                style={{ fontFamily: 'Urbanist, sans-serif' }}
              >
                MT
              </span>
            </div>
            <div>
              <p
                className="text-xs font-semibold tracking-[0.15em] uppercase text-[#888] mb-0.5"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                Written by
              </p>
              <p
                className="text-[#1a1a1a] font-semibold text-base"
                style={{ fontFamily: 'Urbanist, sans-serif' }}
              >
                MOTM Technologies
              </p>
              <p
                className="text-[#666] text-sm"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                B2B Growth Partner for Industrial and Engineering Companies
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 px-6 bg-white border-t border-[#e5e2dc]">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <span
                className="text-xs font-semibold tracking-[0.2em] uppercase text-[#066aab] block mb-2"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                Keep Reading
              </span>
              <h2
                className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#1a1a1a] tracking-[-0.015em]"
                style={{ fontFamily: 'Urbanist, sans-serif' }}
              >
                Related Insights
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((relatedPost, index) => (
                <InsightCard key={relatedPost.slug} post={relatedPost} index={index} />
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="mt-8 text-center"
            >
              <Link
                to="/insights"
                className="inline-flex items-center gap-2 text-[#066aab] font-medium hover:text-[#cd3e2d] transition-colors text-sm"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                View all insights
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* LeadForm CTA */}
      <section className="py-20 px-6 bg-[#0a0f1a] relative overflow-hidden">
        {/* Faint grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#066aab 1px, transparent 1px), linear-gradient(90deg, #066aab 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative max-w-2xl mx-auto text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold tracking-[0.2em] uppercase text-[#cd3e2d] block mb-4"
            style={{ fontFamily: 'Figtree, sans-serif' }}
          >
            Ready to Grow
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-[clamp(1.75rem,3vw,2.75rem)] font-semibold text-white tracking-[-0.02em] mb-4"
            style={{ fontFamily: 'Urbanist, sans-serif' }}
          >
            Book Your Free Strategy Call Today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="text-[#aaa] text-lg leading-relaxed max-w-[55ch] mx-auto"
            style={{ fontFamily: 'Figtree, sans-serif' }}
          >
            Many businesses have potential. Few build predictable growth. Let us show you how to build a structured sales pipeline for your industrial or engineering company.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-xl mx-auto"
        >
          <LeadForm />
        </motion.div>
      </section>
    </div>
  );
}