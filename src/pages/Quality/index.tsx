import { Link } from 'react-router-dom';
import { FileDown } from 'lucide-react';
import { SEO } from '@/components/shared/SEO';
import { PageTransition } from '@/components/animations/PageTransition';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ContactCtaBand } from '@/components/shared/ContactCtaBand';
import { CERTIFICATIONS } from '@/data/certifications';
import { Reveal } from '@/components/animations/Reveal';

export default function QualityPage() {
  return (
    <PageTransition>
      <SEO title="Water Quality & Certifications" path="/quality" />
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <SectionHeading
          as="h1"
          eyebrow="Lab-Verified Purity"
          title="Water Quality & Certifications"
          subtitle="Every batch is tested across 140+ physical, chemical, and microbiological parameters."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass rounded-3xl p-6 text-center">
            <span className="text-xs font-semibold uppercase text-slate-500">pH Balance</span>
            <div className="mt-2 font-heading text-4xl font-black text-[#0077B6]">7.4</div>
            <p className="mt-1 text-xs text-slate-500">Optimal Alkaline Neutrality</p>
          </div>
          <div className="glass rounded-3xl p-6 text-center">
            <span className="text-xs font-semibold uppercase text-slate-500">TDS Level</span>
            <div className="mt-2 font-heading text-4xl font-black text-[#00B4D8]">88 mg/L</div>
            <p className="mt-1 text-xs text-slate-500">Crisp Mineral Balance</p>
          </div>
          <div className="glass rounded-3xl p-6 text-center">
            <span className="text-xs font-semibold uppercase text-slate-500">Microbial Purity</span>
            <div className="mt-2 font-heading text-4xl font-black text-emerald-500">99.99%</div>
            <p className="mt-1 text-xs text-slate-500">UV-C + Ozonated</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.1} className="glass rounded-3xl p-6 space-y-3">
              <span className="text-xs font-mono font-bold text-[#00B4D8]">{c.code}</span>
              <h2 className="font-heading text-xl font-bold text-[#03045E]">{c.title}</h2>
              <p className="text-xs text-slate-500">{c.issuer}</p>
              <p className="text-sm text-slate-600">{c.description}</p>
              <p className="text-xs text-slate-400">Valid until: {c.validUntil}</p>
            </Reveal>
          ))}
        </div>

        <div className="glass rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#03045E]">
              Latest NABL Lab Analysis Report
            </h2>
            <p className="text-sm text-slate-600">
              Download our latest batch-level chemical & microbiological test summary.
            </p>
          </div>
          <Link
            to="/contact?type=general"
            className="inline-flex items-center gap-2 rounded-full bg-aqua-gradient px-5 py-3 text-sm font-semibold text-white shadow-md hover:opacity-95 transition"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" /> Request Lab Report
          </Link>
        </div>
      </section>
      <ContactCtaBand />
    </PageTransition>
  );
}
