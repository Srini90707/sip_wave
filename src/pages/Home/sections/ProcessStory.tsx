import { useState, useEffect, useRef } from 'react';
import { m, AnimatePresence, useInView } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Droplets,
  Filter,
  Sun,
  Wind,
  FlaskConical,
  PackageCheck,
  Truck,
} from 'lucide-react';
import { PROCESS_STEPS } from '@/data/process-steps';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const STEP_ICONS = [Droplets, Filter, Sun, Wind, FlaskConical, PackageCheck, Truck];

/** Time each stage stays on screen while auto-playing. */
const AUTO_ADVANCE_MS = 1000;

interface ProcessStoryProps {
  /** `h1` when the section is the page's main content (the /process page). */
  headingLevel?: 'h1' | 'h2';
}

interface StageDetailsProps {
  index: number;
  /** Invisible copy that only reserves space. */
  placeholder?: boolean;
}

function StageDetails({ index, placeholder = false }: StageDetailsProps) {
  const stage = PROCESS_STEPS[index];
  const StepIcon = STEP_ICONS[index] || Droplets;
  const Title = placeholder ? 'p' : 'h3';

  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2.5 sm:gap-3">
          <m.span
            initial={{ scale: 0.7, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-aqua-gradient text-white shadow-md shadow-[#00B4D8]/25"
          >
            <StepIcon className="h-5 w-5" />
          </m.span>
          <span className="inline-block whitespace-nowrap rounded-full bg-[#00B4D8]/15 border border-[#00B4D8]/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0077B6] sm:px-4 sm:text-xs sm:tracking-widest">
            Stage 0{stage.step} • {stage.metric}
          </span>
        </div>
        <span className="relative mt-2 shrink-0 whitespace-nowrap text-xs font-mono text-slate-500">
          {stage.step} / {PROCESS_STEPS.length}
        </span>
      </div>
      <Title className="mt-5 font-heading text-3xl sm:text-4xl font-bold text-[#03045E]">
        {stage.title}
      </Title>
      <p className="mt-1.5 text-sm font-semibold text-[#0077B6]">{stage.subtitle}</p>
      <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
        {stage.description}
      </p>
    </>
  );
}

export function ProcessStory({ headingLevel = 'h2' }: ProcessStoryProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);

  useEffect(() => {
    if (reducedMotion || paused || !inView) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [reducedMotion, paused, inView]);

  const current = PROCESS_STEPS[activeStep];

  return (
    <section
      ref={sectionRef}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
      className="relative flex flex-col justify-center bg-[#F8FDFF] text-[#03045E] py-12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <SectionHeading
          as={headingLevel}
          eyebrow="7-Stage Purification"
          title="The Journey of Every Drop"
          subtitle="Scroll to follow our water from deep natural aquifers to your doorstep."
          className="mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-2">
            {PROCESS_STEPS.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                aria-current={idx === activeStep ? 'step' : undefined}
                className={`relative flex items-center justify-between rounded-2xl px-5 py-3 text-left transition-all ${
                  idx === activeStep
                    ? 'border border-transparent bg-aqua-gradient bg-origin-border text-white shadow-md shadow-[#0077B6]/20'
                    : 'glass text-[#03045E] opacity-75 hover:opacity-100'
                }`}
              >
                <span className="flex items-center gap-2.5 font-heading text-sm font-semibold">
                  {idx === activeStep && (
                    <span className="absolute left-1.5 top-1/2 -mt-1 h-2 w-2 rounded-full bg-white animate-ping" />
                  )}
                  <span>
                    0{s.step}. {s.title}
                  </span>
                </span>
                <span
                  className={`text-xs font-mono ${idx === activeStep ? 'text-white/90' : 'text-[#0077B6]'}`}
                >
                  {s.metric}
                </span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            {/* Pointing at the card holds the stage, so it can still be read in full. */}
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="glass relative overflow-hidden rounded-3xl p-6 sm:p-10 transition-all duration-300"
            >
              {/* Subtle watermark step number */}
              <span className="pointer-events-none absolute -top-3 right-4 sm:-top-4 sm:right-6 font-heading text-6xl sm:text-8xl font-black text-[#00B4D8]/10 select-none">
                0{current.step}
              </span>

              <div className="grid">
                {/* Every stage takes up space, so the page does not move when the text changes. */}
                {PROCESS_STEPS.map((s, idx) => (
                  <div key={s.step} aria-hidden="true" className="invisible [grid-area:1/1]">
                    <StageDetails index={idx} placeholder />
                  </div>
                ))}
                <AnimatePresence mode="wait">
                  <m.div
                    key={current.step}
                    className="[grid-area:1/1]"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <StageDetails index={activeStep} />
                  </m.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 h-1.5 w-full rounded-full bg-[#0077B6]/10 overflow-hidden">
                <div
                  className="h-full bg-aqua-gradient transition-all duration-300"
                  style={{ width: `${(current.step / PROCESS_STEPS.length) * 100}%` }}
                />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                  disabled={activeStep === 0}
                  className="-mx-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-[#0077B6] disabled:opacity-35 hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStep((prev) => Math.min(PROCESS_STEPS.length - 1, prev + 1))
                  }
                  disabled={activeStep === PROCESS_STEPS.length - 1}
                  className="-mx-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-[#0077B6] disabled:opacity-35 hover:underline"
                >
                  Next Stage <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
