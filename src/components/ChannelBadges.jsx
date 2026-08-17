import { Phone, Mail, Linkedin, MessageCircle, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const CHANNELS = [
  { label: 'Calling', icon: Phone },
  { label: 'Email', icon: Mail },
  { label: 'LinkedIn', icon: Linkedin },
  { label: 'WhatsApp', icon: MessageCircle },
  { label: 'Direct Visits', icon: MapPin },
];

export default function ChannelBadges({ className = '' }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {CHANNELS.map((channel, index) => {
        const Icon = channel.icon;
        return (
          <motion.div
            key={channel.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white select-none"
              style={{ backgroundColor: '#066aab' }}
            >
              <Icon size={15} strokeWidth={2} aria-hidden="true" />
              {channel.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}