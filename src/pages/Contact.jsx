import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Building2, ArrowRight, CheckCircle } from 'lucide-react';
import LeadForm from '../components/LeadForm';
import SectionHeader from '../components/SectionHeader';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-[#faf9f7]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a0f1a] pt-32 pb-24 md:pt-40 md:pb-32">
        {/* Blueprint grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(205,62,45,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Radial glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(205,62,45,0.10)_0%,transparent_70%)]" />

        <div className="relative mx-auto max-w-[1280px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <span
              className="inline-block text-xs font-medium tracking-[0.2em] uppercase mb-4"
              style={{ color: '#cd3e2d' }}
            >
              Contact MOTM Technologies
            </span>
            <h1
              className="font-display font-semibold tracking-[-0.02em] leading-[1.05] text-white"
              style={{ fontSize: 'clamp(2.75rem, 6vw, 5.5rem)' }}
            >
              Let&apos;s Build Your{' '}
              <span style={{ color: '#cd3e2d' }}>Growth System</span>
            </h1>
            <p className="mt-6 text-[#8a9ab5] text-lg leading-relaxed max-w-[60ch]">
              Book your free strategy call today and grow your sales pipeline. We work with engineering and manufacturing companies to build structured, predictable B2B growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact-form"
                className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-white text-sm transition-all"
                style={{ background: '#cd3e2d' }}
              >
                Book Your Free Strategy Call
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Two-column contact + form layout */}
      <section id="contact-form" className="mx-auto max-w-[1280px] px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-start">

          {/* LEFT: Contact info + map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8"
          >
            {/* Heading block */}
            <div>
              <span
                className="inline-block text-xs font-medium tracking-[0.2em] uppercase mb-3"
                style={{ color: '#cd3e2d' }}
              >
                Get In Touch
              </span>
              <h2
                className="font-display font-semibold tracking-[-0.02em] text-[#1a1a1a] leading-[1.1]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                Reach Out &amp; Connect
              </h2>
              <p className="mt-3 text-[#4a5568] text-base leading-relaxed max-w-[44ch]">
                Need to do Business with us? We&apos;re ready to understand your challenges and define the right growth direction for your company.
              </p>
            </div>

            {/* Contact details */}
            <div className="flex flex-col gap-5">
              <div
                className="flex items-start gap-4 rounded-2xl border p-5 bg-white transition-colors"
                style={{ borderColor: 'rgba(205,62,45,0.15)' }}
              >
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(205,62,45,0.08)' }}
                >
                  <Building2 className="w-5 h-5" style={{ color: '#cd3e2d' }} />
                </div>
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8a9ab5] mb-1">Company</p>
                  <p className="text-[#1a1a1a] font-semibold font-display text-base leading-snug">MOTM Technologies</p>
                </div>
              </div>

              <div
                className="flex items-start gap-4 rounded-2xl border p-5 bg-white transition-colors"
                style={{ borderColor: 'rgba(205,62,45,0.15)' }}
              >
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(205,62,45,0.08)' }}
                >
                  <MapPin className="w-5 h-5" style={{ color: '#cd3e2d' }} />
                </div>
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8a9ab5] mb-1">Address</p>
                  <p className="text-[#1a1a1a] text-base leading-relaxed">
                    Beside Mahindra Showroom, First Floor,<br />
                    Reality Warehousing Pvt Ltd,<br />
                    Gat No.-1337/1, Pune-Nagar Road,<br />
                    Wagholi, Pune – 412207, India
                  </p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div
              className="relative w-full rounded-2xl border overflow-hidden"
              style={{ borderColor: 'rgba(205,62,45,0.15)', height: '280px' }}
            >
              {/* Blueprint grid on map panel */}
              <div
                className="absolute inset-0 bg-[#f0eeea]"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(6,106,171,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(6,106,171,0.10) 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
              />
              {/* Center pin */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
                  style={{ background: '#cd3e2d' }}
                >
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div className="text-center">
                  <p className="font-display font-semibold text-[#1a1a1a] text-sm">Wagholi, Pune</p>
                  <p className="text-[#6b7280] text-xs mt-0.5">Pune-Nagar Road, Maharashtra</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Wagholi+Pune+Nagar+Road+Pune+412207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg border transition-colors"
                  style={{ color: '#066aab', borderColor: 'rgba(6,106,171,0.25)', background: 'rgba(6,106,171,0.06)' }}
                >
                  Open in Google Maps
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Trust note */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl border p-5 bg-[#0a0f1a]"
              style={{ borderColor: 'rgba(205,62,45,0.20)' }}
            >
              <div className="flex flex-wrap gap-4">
                {[
                  '140+ industrial companies served',
                  '100+ specialist team',
                  'Transparent process',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: '#cd3e2d' }} />
                    <span className="text-[#d1d9e6] text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Lead form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="rounded-2xl border bg-white p-8 md:p-10 shadow-sm"
              style={{ borderColor: 'rgba(205,62,45,0.15)' }}
            >
              <div className="mb-8">
                <span
                  className="inline-block text-xs font-medium tracking-[0.2em] uppercase mb-3"
                  style={{ color: '#066aab' }}
                >
                  Free Strategy Call
                </span>
                <h3
                  className="font-display font-semibold tracking-[-0.02em] text-[#1a1a1a] leading-[1.1]"
                  style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
                >
                  Book Your Free Strategy Call
                </h3>
                <p className="mt-2 text-[#4a5568] text-sm leading-relaxed max-w-[44ch]">
                  Tell us about your business and we will define the right growth direction together. No obligation, no generic advice.
                </p>
              </div>
              <LeadForm variant="inline" />
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}