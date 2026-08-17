import { motion } from 'framer-motion';
import { TrendingDown, UserX, EyeOff, AlertTriangle, LayoutGrid } from 'lucide-react';

const painPoints = [
  {
    id: 1,
    icon: TrendingDown,
    headline: 'No Consistent Lead Generation',
    descriptor:
      'Most industrial businesses rely on referrals and word-of-mouth. When referrals dry up, so does the pipeline. There is no repeatable system producing qualified leads month after month.',
  },
  {
    id: 2,
    icon: AlertTriangle,
    headline: 'Opportunities Lost to Weak Follow-Ups',
    descriptor:
      'Promising conversations stall because there is no structured follow-up cadence. Prospects go cold, decisions get delayed, and revenue slips away from poor follow-through.',
  },
  {
    id: 3,
    icon: UserX,
    headline: 'Wrong Targeting, Wrong Decision-Makers',
    descriptor:
      'Outreach goes to the wrong industries, companies, or contacts. Without precise targeting, sales effort is wasted on prospects who will never convert to high-value customers.',
  },
  {
    id: 4,
    icon: EyeOff,
    headline: 'Poor Visibility in the Market',
    descriptor:
      'The right customers cannot find or trust the business. Without strong industrial marketing visibility, even the best products remain invisible to the decision-makers who matter.',
  },
  {
    id: 5,
    icon: LayoutGrid,
    headline: 'No Structured Sales or Growth Approach',
    descriptor:
      'Growth is ad hoc, reactive, and unscalable. Without a defined sales strategy and execution system, results remain unpredictable and heavily dependent on individual effort.',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.08,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function PainPointsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {painPoints.map((pain, index) => {
        const Icon = pain.icon;
        const isLast = index === painPoints.length - 1;

        return (
          <motion.div
            key={pain.id}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={cardVariants}
            className={`group relative rounded-2xl border border-[#e5e2dc] bg-white p-7 transition-all duration-300 hover:border-[#cd3e2d]/30 hover:bg-[#cd3e2d]/[0.03] hover:shadow-md${
              isLast ? ' sm:col-span-2 lg:col-span-1' : ''
            }`}
          >
            {/* Red accent bar on left, visible on hover */}
            <div className="absolute left-0 top-6 bottom-6 w-[3px] rounded-full bg-[#cd3e2d] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="flex items-start gap-5">
              {/* Icon container */}
              <div className="shrink-0 mt-0.5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#e5e2dc] bg-[#faf9f7] group-hover:border-[#cd3e2d]/25 group-hover:bg-[#cd3e2d]/[0.06] transition-colors duration-300">
                <Icon className="h-5 w-5 text-[#cd3e2d]" strokeWidth={1.75} />
              </div>

              <div className="flex-1 min-w-0">
                <h3
                  className="font-['Urbanist',sans-serif] font-semibold text-[#1a1a1a] text-[1.0625rem] leading-snug tracking-[-0.01em] mb-2"
                >
                  {pain.headline}
                </h3>
                <p
                  className="font-['Figtree',sans-serif] text-[0.9375rem] text-[#4b5563] leading-relaxed"
                >
                  {pain.descriptor}
                </p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}