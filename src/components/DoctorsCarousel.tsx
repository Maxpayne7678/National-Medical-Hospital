import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Baby,
  Bone,
  Building2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Ear,
  HeartPulse,
  Stethoscope,
  Syringe,
} from 'lucide-react';
import { SPECIALISTS, Specialist } from '../data/hospitalData';
import ResilientImage from './ResilientImage';
import Reveal from './Reveal';

interface DoctorsCarouselProps {
  onBookDoctor: (departmentLabel: string, doctorName: string) => void;
}

function getDepartmentIcon(deptId: string) {
  switch (deptId) {
    case 'emergency-icu':
      return <HeartPulse className="h-4 w-4 text-[#0F5C63]" aria-hidden="true" />;
    case 'gynecology':
      return <Stethoscope className="h-4 w-4 text-[#0F5C63]" aria-hidden="true" />;
    case 'orthopedics':
      return <Bone className="h-4 w-4 text-[#0F5C63]" aria-hidden="true" />;
    case 'pediatrics':
      return <Baby className="h-4 w-4 text-[#0F5C63]" aria-hidden="true" />;
    case 'ent':
      return <Ear className="h-4 w-4 text-[#0F5C63]" aria-hidden="true" />;
    default:
      return <Syringe className="h-4 w-4 text-[#0F5C63]" aria-hidden="true" />;
  }
}

export default function DoctorsCarousel({ onBookDoctor }: DoctorsCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 6);
    setCanNext(el.scrollLeft < maxScroll - 6);

    const firstCard = el.querySelector<HTMLElement>('[data-carousel-card]');
    if (firstCard) {
      const cardWidth = firstCard.offsetWidth + 20; // gap-5 = 20px
      const index = Math.round(el.scrollLeft / cardWidth);
      setActiveIndex(Math.max(0, Math.min(SPECIALISTS.length - 1, index)));
    }
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scrollToCard = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-carousel-card]');
    if (!firstCard) return;
    const cardWidth = firstCard.offsetWidth + 20;
    const targetIndex = Math.max(0, Math.min(SPECIALISTS.length - 1, index));
    el.scrollTo({
      left: targetIndex * cardWidth,
      behavior: 'smooth',
    });
  };

  const handleStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-carousel-card]');
    const cardWidth = firstCard ? firstCard.offsetWidth + 20 : 320;
    el.scrollBy({
      left: direction * cardWidth,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="doctors"
      data-elementor-section="03 · Specialists Carousel · Boxed 1200px · 4-Col Desktop"
      className="w-full bg-[#F4F8F8] bg-clinical-glow py-16 sm:py-20 lg:py-24 border-t border-[#DCE6E6] overflow-x-clip scroll-mt-[62px]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header Row: Heading left + 1-2 line right-aligned paragraph */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8">
            <div>
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0F2429] text-balance leading-[1.15]">
                Specialists &amp; Consultants
              </h2>
              <span
                aria-hidden="true"
                className="mt-3 block h-[3px] w-11 rounded-full bg-[#0F5C63]"
              />
            </div>

            <p className="max-w-md text-[14.5px] sm:text-[15px] leading-relaxed text-[#4B6368] md:text-right">
              Experienced doctors across emergency, surgical, and family care—swipe through our team and request your consultation slot directly.
            </p>
          </div>
        </Reveal>

        {/* Carousel Track with Floating Left/Right Circular Arrows */}
        <div className="relative mt-10">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            disabled={!canPrev}
            aria-label="Previous doctor"
            className={`hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full border bg-white shadow-md transition-all absolute -left-5 top-[42%] -translate-y-1/2 z-20 cursor-pointer ${
              canPrev
                ? 'border-[#DCE6E6] text-[#0F2429] hover:border-[#0F5C63] hover:text-[#0F5C63]'
                : 'border-[#DCE6E6] text-[#B6C5C8] cursor-not-allowed opacity-70'
            }`}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => handleStep(1)}
            disabled={!canNext}
            aria-label="Next doctor"
            className={`hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full border bg-white shadow-md transition-all absolute -right-5 top-[42%] -translate-y-1/2 z-20 cursor-pointer ${
              canNext
                ? 'border-[#DCE6E6] text-[#0F2429] hover:border-[#0F5C63] hover:text-[#0F5C63]'
                : 'border-[#DCE6E6] text-[#B6C5C8] cursor-not-allowed opacity-70'
            }`}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {SPECIALISTS.map((doc: Specialist) => (
              <article
                key={doc.id}
                data-carousel-card
                className="group nh-card-lift snap-start shrink-0 w-[82vw] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.4px)] xl:w-[calc(25%-15px)] flex flex-col overflow-hidden rounded-xl border border-[#DCE6E6] bg-white shadow-clinical-sm hover:border-[#0F5C63]/50"
              >
                {/* Portrait with top-right circular department icon */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8F3F3]">
                  <ResilientImage
                    src={doc.image || ''}
                    alt={`Portrait of ${doc.name}, ${doc.role}`}
                    fallbackLabel={doc.name}
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      doc.imagePosition || 'object-[50%_15%]'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm border border-[#DCE6E6]"
                  >
                    {getDepartmentIcon(doc.departmentId)}
                  </span>
                </div>

                {/* Card Body preserving full existing doctor card details */}
                <div className="flex flex-1 flex-col p-5">
                  <div>
                    <h3 className="font-display text-[17px] font-bold tracking-tight text-[#0F2429] leading-snug">
                      {doc.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#0F5C63]">
                      {doc.departmentLabel}
                    </p>
                    <p className="mt-1 text-xs text-[#4B6368] leading-snug">
                      {doc.role}
                    </p>
                    <p className="mt-2 text-xs text-[#4B6368]">
                      {doc.qualifications}
                    </p>
                    <p className="mt-2 flex items-start gap-1.5 text-[11px] text-[#0F2429] tabular-nums">
                      <Clock
                        className="h-3.5 w-3.5 text-[#0F5C63] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{doc.opdSchedule}</span>
                    </p>
                  </div>

                  <div className="mt-auto pt-4">
                    {/* Bottom reference metadata row */}
                    <div className="flex items-center justify-between gap-2 border-t border-[#DCE6E6] pt-3 pb-3.5 text-[11px] text-[#4B6368] tabular-nums">
                      <span className="inline-flex items-center gap-1 min-w-0">
                        <Building2
                          className="h-3.5 w-3.5 text-[#0F5C63] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">National Hospital</span>
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0 font-medium text-[#0F2429]">
                        <Clock
                          className="h-3.5 w-3.5 text-[#0F5C63] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{doc.experience.replace(' experience', '')}</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookDoctor(doc.departmentLabel, doc.name)}
                      className="w-full min-h-[40px] rounded-md border border-[#DCE6E6] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2429] hover:border-[#0F5C63] hover:bg-[#0F5C63] hover:text-white transition-colors cursor-pointer"
                    >
                      Request Consultation
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile Arrow Controls + Pagination Dots */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              disabled={!canPrev}
              aria-label="Previous doctor"
              className={`inline-flex sm:hidden h-9 w-9 items-center justify-center rounded-full border bg-white ${
                canPrev
                  ? 'border-[#DCE6E6] text-[#0F2429]'
                  : 'border-[#DCE6E6] text-[#B6C5C8]'
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Doctor slides">
              {SPECIALISTS.map((doc, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View ${doc.name}`}
                    onClick={() => scrollToCard(idx)}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      isActive ? 'w-7 bg-[#0F5C63]' : 'w-2 bg-[#CBD5D8] hover:bg-[#94A8AD]'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStep(1)}
              disabled={!canNext}
              aria-label="Next doctor"
              className={`inline-flex sm:hidden h-9 w-9 items-center justify-center rounded-full border bg-white ${
                canNext
                  ? 'border-[#DCE6E6] text-[#0F2429]'
                  : 'border-[#DCE6E6] text-[#B6C5C8]'
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-6 text-xs text-[#4B6368] text-center sm:text-left">
          Doctor profiles shown for preview — please call reception to confirm today’s live OPD timings.
        </p>
      </div>
    </section>
  );
}
