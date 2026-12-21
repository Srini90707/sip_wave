import { Link } from 'react-router-dom';
import { ArrowUp, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { FOOTER_LINKS } from '@/constants/nav';
import { CONTACT } from '@/constants/contact';
import { ROUTES } from '@/constants/routes';
import sipWaveLogoLight from '@/assets/sip-wave-logo-light.webp';

const CURRENT_YEAR = new Date().getFullYear();
const CERTIFICATION_BADGES = ['BIS IS:14543', 'ISO 22000', 'FSSAI'] as const;

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

const linkClass =
  'inline-flex min-h-[32px] items-center transition-colors hover:text-[#90E0EF] focus-visible:text-[#90E0EF] focus-visible:outline-none';

function FooterHeading({ children }: { children: string }) {
  return (
    <h3 className="mb-3 font-heading text-xs font-bold uppercase tracking-wider text-[#90E0EF]">
      {children}
    </h3>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-[#010B1E] text-white">
      {/* Aqua divider: separates the footer from dark sections above it */}
      <div className="h-1.5 bg-aqua-gradient shadow-[0_0_18px_rgba(0,180,216,0.55)]" />

      <div className="mx-auto max-w-7xl px-4 pt-6 pb-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="space-y-4 lg:col-span-4">
            <Link to={ROUTES.HOME} className="inline-block" aria-label="SIP WAVE home">
              <img
                src={sipWaveLogoLight}
                alt="SIP WAVE - Nature's Freshness in Every Sip"
                width={600}
                height={136}
                loading="lazy"
                decoding="async"
                className="h-12 w-auto"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-300">
              {CONTACT.tagline} 7-stage purified packaged drinking water crafted for homes, offices,
              and events.
            </p>
            <ul className="flex flex-wrap gap-2 pt-1" aria-label="Certifications">
              {CERTIFICATION_BADGES.map((cert) => (
                <li
                  key={cert}
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#90E0EF]"
                >
                  <ShieldCheck className="h-3 w-3 text-[#00B4D8]" aria-hidden="true" />
                  {cert}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <nav className="lg:col-span-3" aria-label="Quick links">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-1 text-sm text-slate-300">
              {FOOTER_LINKS.quickLinks.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <FooterHeading>Contact</FooterHeading>
            <address className="space-y-1 text-sm not-italic text-slate-300">
              <a href={CONTACT.phoneHref} className={`${linkClass} gap-2.5`}>
                <Phone className="h-4 w-4 shrink-0 text-[#00B4D8]" aria-hidden="true" />
                {CONTACT.phoneDisplay}
              </a>
              <a href={CONTACT.emailHref} className={`${linkClass} gap-2.5 break-all`}>
                <Mail className="h-4 w-4 shrink-0 text-[#00B4D8]" aria-hidden="true" />
                {CONTACT.email}
              </a>
              <p className="flex items-start gap-2.5 py-1.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00B4D8]" aria-hidden="true" />
                {CONTACT.address}
              </p>
              <p className="flex items-center gap-2.5 py-1.5">
                <Clock className="h-4 w-4 shrink-0 text-[#00B4D8]" aria-hidden="true" />
                {CONTACT.hours}
              </p>
            </address>
          </div>

          {/* Legal */}
          <nav className="lg:col-span-2" aria-label="Legal">
            <FooterHeading>Legal</FooterHeading>
            <ul className="space-y-1 text-sm text-slate-300">
              {FOOTER_LINKS.legal.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row">
          <p className="text-center text-xs text-slate-400 sm:text-left">
            © {CURRENT_YEAR} SIP WAVE Beverages Pvt. Ltd. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 text-xs font-semibold text-white transition-all hover:bg-aqua-gradient focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#90E0EF]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
