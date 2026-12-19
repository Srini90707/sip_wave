import { Link } from 'react-router-dom';
import { ArrowUp, Droplets, Mail, MapPin, Phone, Clock, ShieldCheck } from 'lucide-react';
import { FOOTER_LINKS } from '@/constants/nav';
import { CONTACT } from '@/constants/contact';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#02163A] to-[#010D24] text-white pt-10 pb-6 overflow-hidden">
      {/* Top aqua accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-aqua-gradient" />

      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-[#00B4D8]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-aqua-gradient shadow-lg shadow-[#00B4D8]/25">
                <Droplets className="h-5 w-5 text-white" />
              </span>
              <span className="font-heading text-xl font-extrabold tracking-tight">{CONTACT.brand}</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              {CONTACT.tagline} 7-stage purified packaged drinking water crafted for homes, offices, and events.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['BIS IS:14543', 'ISO 22000', 'FSSAI'].map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1 rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-[11px] font-medium text-[#90E0EF]"
                >
                  <ShieldCheck className="h-3 w-3 text-[#00B4D8]" />
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#90E0EF] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {FOOTER_LINKS.quickLinks.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="hover:text-[#90E0EF] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#90E0EF] mb-4">
              Contact
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <a href={CONTACT.phoneHref} className="flex items-center gap-2.5 hover:text-[#90E0EF] transition-colors">
                <Phone className="h-4 w-4 text-[#00B4D8] shrink-0" /> {CONTACT.phoneDisplay}
              </a>
              <a href={CONTACT.emailHref} className="flex items-center gap-2.5 hover:text-[#90E0EF] transition-colors">
                <Mail className="h-4 w-4 text-[#00B4D8] shrink-0" /> {CONTACT.email}
              </a>
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#00B4D8] shrink-0 mt-0.5" /> {CONTACT.address}
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#00B4D8] shrink-0" /> {CONTACT.hours}
              </p>
            </div>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#90E0EF] mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {FOOTER_LINKS.legal.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="hover:text-[#90E0EF] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 border-t border-white/10 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} SIP WAVE Beverages Pvt. Ltd. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-aqua-gradient px-4 py-2 text-xs font-semibold text-white border border-white/15 transition-all"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
