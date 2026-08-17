import { Link } from 'react-router-dom';
import { MapPin, Globe, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Work', to: '/work' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative bg-[#0f172a] text-white">
      {/* Brand red accent line at top */}
      <div className="h-[3px] w-full bg-[#cd3e2d]" />

      <div className="mx-auto max-w-7xl px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-16">

          {/* Column 1: Logo, tagline, descriptor */}
          <div className="flex flex-col gap-5">
            <Link to="/" className="inline-block">
              <span
                className="font-display text-2xl font-bold tracking-tight"
                style={{ fontFamily: 'Urbanist, sans-serif', color: '#cd3e2d' }}
              >
                MOTM Technologies
              </span>
            </Link>
            <p
              className="text-sm font-semibold uppercase tracking-[0.18em] text-[#cd3e2d]"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              Many Businesses Have Potential.
            </p>
            <p
              className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              Few Build Predictable Growth.
            </p>
            <p
              className="mt-1 max-w-[36ch] text-sm leading-relaxed text-slate-400"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              MOTM Technologies is a B2B growth partner for engineering and manufacturing companies. We build structured, predictable growth systems through strategy, execution, and omnichannel outreach.
            </p>
          </div>

          {/* Column 2: Quick links */}
          <div>
            <h3
              className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors duration-200 hover:text-[#cd3e2d]"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact info */}
          <div>
            <h3
              className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              Contact
            </h3>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#cd3e2d]"
                  aria-hidden="true"
                />
                <address
                  className="not-italic text-sm leading-relaxed text-slate-400"
                  style={{ fontFamily: 'Figtree, sans-serif' }}
                >
                  Beside Mahindra Showroom, First Floor,
                  <br />
                  Reality Warehousing Pvt Ltd,
                  <br />
                  Gat No.-1337/1, Pune-Nagar Road,
                  <br />
                  Wagholi, Pune - 412207, India
                </address>
              </div>

              <div className="flex items-center gap-3">
                <Globe
                  className="h-4 w-4 shrink-0 text-[#cd3e2d]"
                  aria-hidden="true"
                />
                <a
                  href="https://motmtechnologies.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-400 transition-colors duration-200 hover:text-[#cd3e2d]"
                  style={{ fontFamily: 'Figtree, sans-serif' }}
                >
                  motmtechnologies.com
                </a>
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#cd3e2d] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#b83526]"
                  style={{ fontFamily: 'Figtree, sans-serif' }}
                >
                  Book a Strategy Call
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-14 border-t border-slate-800" />

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p
            className="text-xs text-slate-500"
            style={{ fontFamily: 'Figtree, sans-serif' }}
          >
            &copy; {currentYear} MOTM Technologies. All rights reserved.
          </p>
          <p
            className="text-xs text-slate-600"
            style={{ fontFamily: 'Figtree, sans-serif' }}
          >
            Built for Engineering and Manufacturing Growth
          </p>
        </div>
      </div>
    </footer>
  );
}