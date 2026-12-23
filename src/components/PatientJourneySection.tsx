import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ClipboardCheck,
  HeartHandshake,
  MessageCircle,
  Pause,
  Play,
  Phone,
  Stethoscope,
  TestTube2,
} from 'lucide-react';
import { HOSPITAL_INFO, SOCIAL_LINKS } from '../data/hospitalData';
import Reveal from './Reveal';

interface PatientJourneySectionProps {
  onBookClick: () => void;
}

interface JourneyStep {
  id: number;
  number: string;
  shortTitle: string;
  title: string;
  duration: string;
  summary: string;
  detail: string;
  icon: typeof CalendarCheck;
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 0,
    number: '01',
    shortTitle: 'Book or walk in',
    title: 'Book online, call us, or walk straight in',
    duration: '2 minutes',
    summary: 'Request a preferred slot online or call reception. Emergency patients can walk straight in anytime.',
    detail: 'Ground-floor ambulance & emergency desk open around the clock on Airport Road.',
    icon: CalendarCheck,
  },
  {
    id: 1,
    number: '02',
    shortTitle: 'Quick check-in',
    title: 'Simple check-in at our front desk',
    duration: '5–10 minutes',
    summary: 'Our reception confirms your doctor, records basic details, and guides you right to the right floor.',
    detail: 'Lift access across all four floors with clear signage and wheelchair support.',
    icon: ClipboardCheck,
  },
  {
    id: 2,
    number: '03',
    shortTitle: 'See your doctor',
    title: 'Unhurried consultation with your specialist',
    duration: '15–20 minutes',
    summary: 'Your doctor listens carefully, explains what is happening in plain language, and outlines clear options.',
    detail: 'Consultations available in English, Hindi, Dogri, and Punjabi.',
    icon: Stethoscope,
  },
  {
    id: 3,
    number: '04',
    shortTitle: 'Tests & treatment',
    title: 'Scans, lab tests, and medicines in one place',
    duration: 'Same day',
    summary: 'No running across town. Ultrasound, pathology lab, ECG, X-ray, and pharmacy are right here inside.',
    detail: 'Direct coordination between your specialist, nursing team, and diagnostic desk.',
    icon: TestTube2,
  },
  {
    id: 4,
    number: '05',
    shortTitle: 'Follow-up care',
    title: 'Clear recovery plan and ongoing support',
    duration: 'Ongoing',
    summary: 'Leave with written medicine timings, warning signs to watch for, and an easy phone line for follow-ups.',
    detail: 'Our care desk helps schedule repeat visits, physiotherapy, or routine lab reviews.',
    icon: HeartHandshake,
  },
];

export default function PatientJourneySection({
  onBookClick,
}: PatientJourneySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  // Start gentle auto-progression only while section is on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying || !isVisible) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % JOURNEY_STEPS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, isVisible]);

  const current = JOURNEY_STEPS[activeStep];
  const progressPercent = (activeStep / (JOURNEY_STEPS.length - 1)) * 100;

  const handleSelectStep = (idx: number) => {
    setActiveStep(idx);
    setIsPlaying(false);
  };

  return (
    <section
      id="patient-journey"
      ref={sectionRef}
      data-elementor-section="03b · Patient Journey · Boxed 1200px · 5-Step Linear"
      className="relative w-full bg-white bg-clinical-dots py-16 sm:py-20 lg:py-24 border-t border-[#DCE6E6] overflow-x-clip scroll-mt-[62px]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8">
            <div className="max-w-xl">
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0F2429] leading-[1.15] text-balance">
                How your visit works, step by step
              </h2>
              <span
                aria-hidden="true"
                className="mt-3 block h-[3px] w-11 rounded-full bg-[#0F5C63]"
              />
            </div>
            <p className="max-w-md text-[14.5px] sm:text-[15px] leading-relaxed text-[#4B6368] md:text-right">
              From your first phone call to follow-up recovery, here is what to expect so there are no surprises when you arrive.
            </p>
          </div>
        </Reveal>

        {/* DESKTOP & TABLET: Sleek Dark-Teal Interactive Linear Progress Stage (inspired by references) */}
        <div className="hidden md:block mt-10 rounded-xl bg-[#0B353A] p-7 lg:p-9 text-white shadow-clinical-lg border border-[#16535A] relative overflow-hidden">
          {/* Subtle ambient radial glow inside stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#2B9CA6]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-60 w-60 rounded-full bg-[#A4C639]/10 blur-3xl"
          />

          <div className="relative z-10">
            {/* Top Status Row */}
            <div className="flex items-start justify-between gap-6">
              <div key={current.id} className="animate-nh-step-fade">
                <p className="text-xs font-medium text-[#9FD5D9] tabular-nums">
                  Step {activeStep + 1} of {JOURNEY_STEPS.length} · Typical time: {current.duration}
                </p>
                <h3 className="mt-1.5 font-display text-2xl lg:text-[26px] font-bold tracking-tight text-white">
                  {current.title}
                </h3>
                <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-[#D8ECEE]">
                  {current.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause step animation' : 'Play step animation'}
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 text-xs font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Auto-play</span>
                  </>
                )}
              </button>
            </div>

            {/* Glowing Linear Progress Track + 5 Interactive Nodes */}
            <div className="mt-10 mb-9 px-4">
              <div className="relative flex items-center justify-between">
                {/* Base Rail */}
                <div
                  aria-hidden="true"
                  className="absolute left-5 right-5 top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-white/15 overflow-hidden"
                >
                  {/* Animated Progress Fill */}
                  <div
                    className="relative h-full rounded-full bg-gradient-to-r from-[#2EAAB5] via-[#6ED6DF] to-[#A4C639] transition-[width] duration-700 ease-out overflow-hidden"
                    style={{ width: `${progressPercent}%` }}
                  >
                    <span className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-nh-beam" />
                  </div>
                </div>

                {JOURNEY_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const isDone = idx < activeStep;
                  const isCurrent = idx === activeStep;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => handleSelectStep(idx)}
                      aria-label={`Step ${idx + 1}: ${step.shortTitle}`}
                      aria-current={isCurrent ? 'step' : undefined}
                      className="group relative z-10 flex flex-col items-center cursor-pointer focus-visible:outline-white"
                    >
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 ${
                          isCurrent
                            ? 'bg-[#0F7B85] border-[#9BE6EC] text-white scale-110 animate-nh-node-pulse'
                            : isDone
                              ? 'bg-[#1D6B73] border-[#6ED6DF]/60 text-white'
                              : 'bg-[#0D3F45] border-white/20 text-[#9CC2C6] group-hover:border-white/50 group-hover:text-white'
                        }`}
                      >
                        {isDone ? (
                          <Check className="h-5 w-5 text-[#C8E874]" aria-hidden="true" />
                        ) : (
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        )}
                      </span>
                      <span
                        className={`mt-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                          isCurrent
                            ? 'text-white'
                            : isDone
                              ? 'text-[#CBE6E8]'
                              : 'text-[#8CB0B4] group-hover:text-white'
                        }`}
                      >
                        {step.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Care Desk Strip + Glassmorphic Quick Actions (echoing reference dock) */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-md px-5 py-3.5">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-bold font-display text-white">
                  NH
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    National Hospital Care Desk
                  </p>
                  <p className="text-xs text-[#C7DFE2] truncate">
                    {current.detail}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={HOSPITAL_INFO.primaryPhoneHref}
                  aria-label={`Call ${HOSPITAL_INFO.primaryPhone}`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/14 border border-white/20 px-4 text-xs font-medium text-white hover:bg-white/25 transition-colors tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#AEE2E5]" aria-hidden="true" />
                  <span>Call desk</span>
                </a>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp National Hospital"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/14 border border-white/20 px-4 text-xs font-medium text-white hover:bg-white/25 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#7CE4A5]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-[#0F2429] hover:bg-[#E8F3F3] transition-colors cursor-pointer"
                >
                  <span>Book visit</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE: Clean Vertical Connected Linear Timeline (pitch-perfect at 390px) */}
        <div className="md:hidden mt-8 relative">
          <div
            aria-hidden="true"
            className="absolute left-[21px] top-6 bottom-6 w-[2px] bg-[#DCE6E6]"
          />
          <ol className="space-y-4">
            {JOURNEY_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isCurrent = idx === activeStep;
              return (
                <li key={step.id} className="relative pl-14">
                  <button
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    className={`w-full text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                      isCurrent
                        ? 'border-[#0F5C63] bg-[#F4F8F8]'
                        : 'border-[#DCE6E6] bg-white'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-3.5 flex h-11 w-11 items-center justify-center rounded-full border-2 transition-colors ${
                        isCurrent
                          ? 'bg-[#0F5C63] border-[#0F5C63] text-white shadow-sm'
                          : 'bg-white border-[#C8D8DA] text-[#0F5C63]'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#0F5C63] tabular-nums">
                        Step {step.number}
                      </span>
                      <span className="text-[11px] font-medium text-[#4B6368] tabular-nums">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-[15.5px] font-bold text-[#0F2429] leading-snug">
                      {step.shortTitle}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#4B6368]">
                      {step.summary}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>

          <button
            type="button"
            onClick={onBookClick}
            className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F5C63] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B464C] transition-colors cursor-pointer"
          >
            <span>Start Your Visit — Book Appointment</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Desktop Compact Step Selector Cards Below Stage (easy Elementor Pro grid reference) */}
        <div className="hidden lg:grid mt-5 grid-cols-5 gap-3.5">
          {JOURNEY_STEPS.map((step, idx) => {
            const isCurrent = idx === activeStep;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleSelectStep(idx)}
                className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                  isCurrent
                    ? 'border-[#0F5C63] bg-[#F4F8F8] shadow-xs'
                    : 'border-[#DCE6E6] bg-white hover:border-[#0F5C63]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                  <span
                    className={`font-mono font-semibold ${
                      isCurrent ? 'text-[#0F5C63]' : 'text-[#4B6368]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="text-[11px] text-[#4B6368]">{step.duration}</span>
                </div>
                <p className="mt-1.5 font-display text-sm font-bold text-[#0F2429] leading-snug">
                  {step.shortTitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
