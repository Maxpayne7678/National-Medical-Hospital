import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS, Testimonial } from '../data/hospitalData';
import ResilientImage from './ResilientImage';
import Reveal from './Reveal';

export default function TestimonialsCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);

    const firstCard = el.querySelector<HTMLElement>('[data-testimonial-card]');
    if (firstCard) {
      const cardStride = firstCard.offsetWidth + 24; // gap-6 = 24px
      const index = Math.round(el.scrollLeft / cardStride);
      setActiveIndex(Math.max(0, Math.min(TESTIMONIALS.length - 1, index)));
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

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-testimonial-card]');
    const step = firstCard ? firstCard.offsetWidth + 24 : 360;
    el.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    });
  };

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-testimonial-card]');
    const step = firstCard ? firstCard.offsetWidth + 24 : 360;
    el.scrollTo({
      left: index * step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="reviews"
      data-elementor-section="05 · Patient Testimonials · Boxed 1200px · Avatar Cards"
      className="relative w-full bg-white py-16 sm:py-20 lg:py-24 border-t border-[#DCE6E6] overflow-hidden scroll-mt-[62px]"
    >
      {/* Subtle Organic Corner Shapes inspired by testimonial reference (soft nod to brand green) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-[#A4C639]/14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-[#A4C639]/14"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Heading with clean teal short accent bar */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0F2429] leading-[1.15]">
                What our patients say
              </h2>
              <span
                aria-hidden="true"
                className="mt-3 block h-[3px] w-11 rounded-full bg-[#0F5C63]"
              />
            </div>
            <p className="text-[14.5px] sm:text-[15px] text-[#4B6368] max-w-xs sm:text-right">
              Stories from families we have cared for across Jammu and Airport Road.
            </p>
          </div>
        </Reveal>

        {/* Scroll-Snap Cards Carousel (1 card mobile, 2 tablet, 3 desktop) */}
        <div
          ref={trackRef}
          className="mt-10 sm:mt-12 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pt-11 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TESTIMONIALS.map((review: Testimonial) => (
            <article
              key={review.id}
              data-testimonial-card
              className="relative nh-card-lift snap-start shrink-0 w-[86vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex flex-col rounded-xl bg-[#E8F2F3] px-6 pb-8 pt-14 text-center border border-[#D4E6E7] shadow-clinical-sm"
            >
              {/* Faint background watermark quote glyph */}
              <Quote
                aria-hidden="true"
                className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 h-32 w-32 text-[#0F5C63]/[0.055] stroke-[1.25]"
              />

              {/* Overlapping Circular Patient Portrait Avatar */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 h-20 w-20 overflow-hidden rounded-full ring-4 ring-white shadow-sm bg-[#DCE6E6]">
                <ResilientImage
                  src={review.avatar}
                  alt={`Portrait of ${review.patientName}`}
                  fallbackLabel={review.patientName}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="relative z-10 flex flex-1 flex-col">
                <p className="font-display text-[15px] font-bold text-[#0F2429] leading-tight">
                  {review.patientName}
                </p>
                <p className="mt-1 text-xs text-[#4B6368]">
                  {review.department} · {review.timeframe}
                </p>

                <h3 className="mt-4 font-display text-[15.5px] font-bold text-[#0F5C63] leading-snug text-balance">
                  {review.headline}
                </h3>

                <div
                  aria-hidden="true"
                  className="mx-auto my-4 h-px w-full max-w-[220px] bg-[#C5DADA]"
                />

                <p className="text-[13.5px] leading-[1.68] text-[#354E54]">
                  {review.quote}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Controls: Pagination dots on left/mobile + Reference Arrow Controls on right */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Patient review slides">
            {TESTIMONIALS.map((review, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={review.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View review from ${review.patientName}`}
                  onClick={() => scrollToIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    isActive ? 'w-7 bg-[#0F5C63]' : 'w-2 bg-[#C4D5D7] hover:bg-[#8BA8AC]'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous patient review"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                canPrev
                  ? 'border-[#DCE6E6] bg-white text-[#0F2429] hover:border-[#0F5C63] hover:text-[#0F5C63]'
                  : 'border-[#DCE6E6]/60 bg-white/60 text-[#A8BCC0] cursor-not-allowed'
              }`}
            >
              <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next patient review"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                canNext
                  ? 'border-[#DCE6E6] bg-white text-[#0F2429] hover:border-[#0F5C63] hover:text-[#0F5C63]'
                  : 'border-[#DCE6E6]/60 bg-white/60 text-[#A8BCC0] cursor-not-allowed'
              }`}
            >
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
