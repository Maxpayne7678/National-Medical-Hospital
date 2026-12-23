import { Award, HeartPulse, ShieldCheck, Stethoscope, Users } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import ResilientImage from './ResilientImage';
import Reveal from './Reveal';

const ABOUT_PILLARS = [
  {
    icon: Stethoscope,
    title: 'Expert Medical Staff',
    description: 'Qualified specialists, surgeons, and round-the-clock ICU nursing staff.',
  },
  {
    icon: ShieldCheck,
    title: 'Strict Hygiene Protocols',
    description: 'Clean wards, disciplined sanitization, and patient-safety standards.',
  },
  {
    icon: HeartPulse,
    title: 'In-House Diagnostics',
    description: 'Ultrasonography, pathology lab, ECG, and pharmacy under one roof.',
  },
  {
    icon: Users,
    title: 'Accessible Local Care',
    description: 'Compassionate, transparent treatment just 800 m from Jammu Airport.',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      data-elementor-section="03 · About National Hospital · Boxed 1200px · 2-Col Feature"
      className="w-full bg-[#F4F8F8] bg-clinical-grid py-16 sm:py-20 lg:py-24 border-t border-[#DCE6E6] overflow-x-clip scroll-mt-[62px]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Visual Column: Tall rounded reception photo + teal offset block + overlapping badge */}
          <Reveal className="lg:col-span-5 relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[440px] lg:ml-6 pb-5 pr-5 sm:pb-6 sm:pr-6">
              {/* Deep Teal Offset Geometric Accent Block */}
              <div
                aria-hidden="true"
                className="absolute right-0 bottom-0 h-[66%] w-[58%] rounded-[24px] bg-[#0F5C63] shadow-clinical-md"
              />

              {/* Main Rounded Reception Photograph */}
              <div className="relative z-10 overflow-hidden rounded-[22px] border border-[#DCE6E6] bg-[#E8F3F3] aspect-[4/4.6] sm:aspect-[3/3.6] shadow-clinical-md">
                <ResilientImage
                  src={HOSPITAL_INFO.aboutImage}
                  alt="National Hospital Jammu bright modern reception lobby and waiting lounge"
                  fallbackLabel="National Hospital Reception"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              </div>

              {/* Overlapping White Experience Badge Card (docked safely inside frame on mobile, floating left on desktop) */}
              <div className="absolute left-3 bottom-8 sm:left-4 lg:-left-9 lg:top-[28%] lg:bottom-auto z-20 flex items-center gap-3.5 sm:gap-4 rounded-xl border border-[#DCE6E6] bg-white px-4 py-4 sm:px-6 sm:py-5 shadow-clinical-lg">
                <span className="inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F3F3] text-[#0F5C63]">
                  <Award className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="font-display text-2xl sm:text-[32px] font-bold tracking-tight text-[#0F2429] tabular-nums leading-none">
                    10+
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] font-medium text-[#4B6368] leading-snug">
                    Years Serving
                    <br />
                    Jammu Families
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Content Column: Heading + teal bar, Mission Copy & 2x2 Pillar Grid */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0F2429] leading-[1.15] text-balance">
              Commitment to Patient Care &amp; Medical Excellence
            </h2>
            <span
              aria-hidden="true"
              className="mt-3 block h-[3px] w-11 rounded-full bg-[#0F5C63]"
            />

            <p className="mt-5 max-w-[58ch] text-[15px] sm:text-[15.5px] leading-[1.68] text-[#4B6368]">
              Started in 2016 by a team of dedicated doctors on Airport Road, Karan Bagh, National Hospital Jammu is built to bring timely emergency response, specialist treatment, and calm, transparent care within easy reach of local families.
            </p>

            {/* 2x2 Feature Pillar Grid */}
            <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {ABOUT_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4"
                  >
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F3F3] text-[#0F5C63]">
                      <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-[16px] font-bold text-[#0F2429] leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#4B6368]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
