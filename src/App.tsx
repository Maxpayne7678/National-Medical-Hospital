import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Building2,
  Clock,
  HeartPulse,
  Layers,
  MapPin,
  Phone,
  ScanLine,
  ShieldCheck,
  Siren,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  Department,
  HERO_HIGHLIGHTS,
  HERO_TRUST_STRIP,
  HOSPITAL_INFO,
} from './data/hospitalData';
import Navbar from './components/Navbar';
import ResilientImage from './components/ResilientImage';
import DepartmentDrawer from './components/DepartmentDrawer';
import BookingSection from './components/BookingSection';
import ElementorSpecDrawer from './components/ElementorSpecDrawer';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import DepartmentsShowcaseAlt from './components/DepartmentsShowcaseAlt';
import DoctorsCarousel from './components/DoctorsCarousel';
import AboutSection from './components/AboutSection';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import PatientJourneySection from './components/PatientJourneySection';
import Reveal from './components/Reveal';

function renderHighlightIcon(icon: (typeof HERO_HIGHLIGHTS)[number]['icon']) {
  switch (icon) {
    case 'siren':
      return <Siren className="h-4.5 w-4.5 text-[#0F5C63]" aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className="h-4.5 w-4.5 text-[#0F5C63]" aria-hidden="true" />;
    case 'activity':
      return <Activity className="h-4.5 w-4.5 text-[#0F5C63]" aria-hidden="true" />;
    case 'building':
      return <Building2 className="h-4.5 w-4.5 text-[#0F5C63]" aria-hidden="true" />;
  }
}

function renderTrustIcon(icon: (typeof HERO_TRUST_STRIP)[number]['icon']) {
  switch (icon) {
    case 'clock':
      return <Clock className="h-4.5 w-4.5 text-[#0F5C63]" aria-hidden="true" />;
    case 'layers':
      return <Layers className="h-4.5 w-4.5 text-[#0F5C63]" aria-hidden="true" />;
    case 'mappin':
      return <MapPin className="h-4.5 w-4.5 text-[#0F5C63]" aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className="h-4.5 w-4.5 text-[#0F5C63]" aria-hidden="true" />;
    case 'scan':
      return <ScanLine className="h-4.5 w-4.5 text-[#0F5C63]" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="h-4.5 w-4.5 text-[#0F5C63]" aria-hidden="true" />;
  }
}

export default function App() {
  const [selectedDepartmentDrawer, setSelectedDepartmentDrawer] =
    useState<Department | null>(null);
  const [bookingDepartment, setBookingDepartment] = useState<string>('');
  const [bookingDoctor, setBookingDoctor] = useState<string>('');
  const [isSpecOpen, setIsSpecOpen] = useState(false);
  const [showElementorGuides, setShowElementorGuides] = useState(false);
  const [plannedPageToast, setPlannedPageToast] = useState<string | null>(null);

  useEffect(() => {
    if (!plannedPageToast) return;
    const timer = window.setTimeout(() => setPlannedPageToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [plannedPageToast]);

  const scrollToBooking = () => {
    const el = document.getElementById('book-appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookWithContext = (deptName: string, doctorName = '') => {
    setBookingDepartment(deptName);
    setBookingDoctor(doctorName || 'Any Available Specialist');
    setSelectedDepartmentDrawer(null);
    scrollToBooking();
  };

  const handlePlannedPageClick = (label: string) => {
    setPlannedPageToast(label);
  };

  return (
    <div
      id="top"
      className={`min-h-screen bg-white text-[#0F2429] ${
        showElementorGuides ? 'elementor-guide-active' : ''
      }`}
    >
      <Navbar
        onBookClick={() =>
          handleBookWithContext(bookingDepartment || 'Orthopedics')
        }
        onSelectDepartment={(dept) => setSelectedDepartmentDrawer(dept)}
        onPlannedPageClick={handlePlannedPageClick}
      />

      <main>
        {/* SECTION 01: Panoramic Soft-Fade Hero + Overlapping 6-Item Trust Strip */}
        <section
          data-elementor-section="01 · Panoramic Hero + Overlapping 6-Col Strip"
          className="relative w-full bg-white"
        >
          <div className="relative overflow-hidden border-b border-[#DCE6E6]">
            {/* Full-bleed Right-side Background Photography on Desktop */}
            <div className="hidden lg:block absolute inset-y-0 right-0 w-[56%] overflow-hidden bg-[#E8F3F3]">
              <ResilientImage
                src={HOSPITAL_INFO.heroImage}
                alt="National Hospital modern multi-story building exterior on a sunlit morning"
                fallbackLabel="National Hospital Jammu Campus"
                className="h-full w-full object-cover object-center"
              />
              {/* Soft left fade blending photograph smoothly into the white copy area */}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, #FFFFFF 0%, rgba(255,255,255,0.92) 14%, rgba(255,255,255,0.35) 38%, rgba(255,255,255,0) 64%)',
                }}
              />
              {/* Quiet Top-Right 24x7 Care Callout */}
              <div className="absolute top-6 right-8 rounded-lg bg-[#0F5C63] px-4 py-2.5 text-white shadow-md">
                <p className="font-display text-lg font-bold leading-none tabular-nums">
                  24×7
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#E8F3F3] leading-none">
                  Emergency Care
                </p>
              </div>
            </div>

            {/* Boxed Inner Content */}
            <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 pt-10 pb-14 lg:pt-16 lg:pb-24">
              <div className="max-w-[580px]">
                {/* Editorial Line + Welcome Kicker */}
                <div className="flex items-center gap-3">
                  <span
                    className="h-[1.5px] w-8 bg-[#0F5C63]"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#0F5C63] uppercase">
                    National Medical Hospital
                  </p>
                </div>

                {/* Authoritative 2-Tone Display Headline */}
                <h1 className="mt-5 font-display text-[clamp(2.25rem,4.2vw,3.45rem)] font-bold tracking-[-0.025em] leading-[1.09] text-balance">
                  <span className="block text-[#0F2429]">
                    A hospital built for
                  </span>
                  <span className="block text-[#0F5C63]">
                    trusted care in Jammu
                  </span>
                </h1>

                <p className="mt-5 max-w-[52ch] text-[15.5px] leading-[1.68] text-[#4B6368]">
                  Dedicated to round-the-clock emergency response, critical care, orthopedics, maternity, pediatrics, ENT, and diagnostics—serving families across Satwari, Karan Bagh, and Airport Road just 800 metres from Jammu Airport.
                </p>

                {/* 2×2 Clinical Highlight Grid */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  {HERO_HIGHLIGHTS.map((item) => (
                    <div key={item.title} className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F3F3]">
                        {renderHighlightIcon(item.icon)}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0F2429] leading-tight">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#4B6368] leading-snug mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Dual Action Buttons */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleBookWithContext('Orthopedics')}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0F5C63] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#0B464C] transition-colors cursor-pointer"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={HOSPITAL_INFO.primaryPhoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0F5C63]/40 bg-white px-5 py-3 text-sm font-medium text-[#0F5C63] whitespace-nowrap shrink-0 hover:border-[#B42318] hover:text-[#B42318] transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#B42318]" aria-hidden="true" />
                    <span>{HOSPITAL_INFO.primaryPhone}</span>
                  </a>
                </div>
              </div>

              {/* Mobile / Tablet Hospital Photo Frame */}
              <div className="mt-8 lg:hidden relative overflow-hidden rounded-lg border border-[#DCE6E6] aspect-[16/10] bg-[#E8F3F3]">
                <ResilientImage
                  src={HOSPITAL_INFO.heroImage}
                  alt="National Hospital modern multi-story building exterior on a sunlit morning"
                  fallbackLabel="National Hospital Jammu Campus"
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-3 right-3 rounded-md bg-[#0F5C63] px-3 py-1.5 text-white shadow">
                  <p className="font-display text-sm font-bold leading-none tabular-nums">
                    24×7 Emergency
                  </p>
                </div>
              </div>
            </div>

            {/* Restored Curved Wave Shape Divider behind overlapping trust strip */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-14 overflow-hidden"
            >
              <svg
                viewBox="0 0 1440 80"
                preserveAspectRatio="none"
                className="h-full w-full block"
              >
                <defs>
                  <linearGradient id="nh-hero-curve" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0F5C63" />
                    <stop offset="52%" stopColor="#0F5C63" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#E8F3F3" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,44 C260,4 520,6 760,34 C1010,63 1220,66 1440,38 L1440,80 L0,80 Z"
                  fill="url(#nh-hero-curve)"
                />
              </svg>
            </div>
          </div>

          {/* Overlapping 6-Column Verified Hospital Strip */}
          <div className="relative z-20 mx-auto max-w-[1200px] px-4 sm:px-6 -mt-6 lg:-mt-10 pb-8 lg:pb-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px rounded-xl border border-[#DCE6E6] bg-[#DCE6E6] shadow-clinical-md overflow-hidden">
              {HERO_TRUST_STRIP.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 sm:gap-3 bg-white px-3.5 py-3.5 sm:px-5 sm:py-4"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F3F3]">
                    {renderTrustIcon(item.icon)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm sm:text-[15px] font-bold text-[#0F2429] leading-tight tabular-nums truncate">
                      {item.value}
                    </p>
                    <p className="text-[11px] text-[#4B6368] leading-snug mt-0.5 truncate">
                      {item.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 02: Image-Rich Clinical Departments Showcase */}
        <DepartmentsShowcaseAlt
          onSelectDepartment={(dept) => setSelectedDepartmentDrawer(dept)}
          onBookDepartment={(deptName) => handleBookWithContext(deptName)}
        />

        {/* ABOUT US: Modern Reception Feature + 2x2 Pillars */}
        <AboutSection />

        {/* PATIENT JOURNEY: Animated 5-step linear progress above Specialists */}
        <PatientJourneySection
          onBookClick={() =>
            handleBookWithContext(bookingDepartment || 'Orthopedics')
          }
        />

        {/* SECTION 03: Specialists Carousel (tab filter & consultant roster removed per request) */}
        <DoctorsCarousel
          onBookDoctor={(dept, doc) => handleBookWithContext(dept, doc)}
        />

        {/* SECTION 04: Patient Testimonials Carousel (overlapping avatars + organic corners) */}
        <TestimonialsCarousel />

        {/* SECTION 05: Appointment Request Section */}
        <BookingSection
          selectedDepartment={bookingDepartment}
          selectedDoctor={bookingDoctor}
          onSelectionChange={(dept, doc) => {
            setBookingDepartment(dept);
            setBookingDoctor(doc);
          }}
        />

        {/* SECTION 06: 24x7 Emergency Callout Banner leading into Directory Footer */}
        <section
          id="contact"
          data-elementor-section="06 · 24x7 Emergency Callout Band · Boxed 1200px"
          className="w-full bg-white py-12 lg:py-14 border-t border-[#DCE6E6] scroll-mt-[62px]"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="rounded-[24px] bg-[#0F5C63] px-6 py-8 sm:px-10 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-white shadow-clinical-lg">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-[#E8F3F3]">
                  24×7 Emergency &amp; Trauma Intake · Open Every Day
                </p>
                <h2 className="mt-1.5 font-display text-2xl sm:text-[28px] font-bold tracking-tight text-white text-balance">
                  Need Immediate Medical Assistance in Jammu?
                </h2>
                <p className="mt-2 text-sm text-[#E8F3F3]/90 leading-relaxed">
                  Our emergency desk, ambulance access bay, and ICU clinical team operate around the clock near Jammu Airport on Satwari–R.S. Pura Road.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
                <a
                  href={HOSPITAL_INFO.primaryPhoneHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0F2429] whitespace-nowrap shrink-0 hover:bg-[#E8F3F3] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#B42318]" aria-hidden="true" />
                  <span>{HOSPITAL_INFO.primaryPhone}</span>
                </a>
                <a
                  href={HOSPITAL_INFO.landlinePhoneHref}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-white/35 px-5 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-white/10 transition-colors tabular-nums"
                >
                  {HOSPITAL_INFO.landlinePhone}
                </a>
              </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* SECTION 07: 4-Column Directory Footer + Full-Width Embedded Map */}
      <Footer
        onSelectDepartment={(dept) => setSelectedDepartmentDrawer(dept)}
        onPlannedPageClick={handlePlannedPageClick}
        onOpenSpec={() => setIsSpecOpen(true)}
      />

      {/* SECTION 08: Bottom-Right Floating Action Rail */}
      <FloatingActions onOpenSpec={() => setIsSpecOpen(true)} />

      {/* Planned WordPress Subpage Toast Feedback (ensures zero dead mega-menu clicks) */}
      {plannedPageToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 z-50 flex max-w-sm items-start gap-3 rounded-lg border border-[#DCE6E6] bg-white px-4 py-3 text-sm shadow-lg"
        >
          <Layers
            className="h-4 w-4 text-[#0F5C63] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="font-semibold text-[#0F2429] text-xs">
              {plannedPageToast}
            </p>
            <p className="text-xs text-[#4B6368] mt-0.5">
              This page will be published with full hospital details when the site goes live.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPlannedPageToast(null)}
            aria-label="Dismiss notification"
            className="text-[#4B6368] hover:text-[#0F2429] cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Slide-over Drawers */}
      <DepartmentDrawer
        department={selectedDepartmentDrawer}
        onClose={() => setSelectedDepartmentDrawer(null)}
        onBookDepartment={(deptName) => handleBookWithContext(deptName)}
      />

      <ElementorSpecDrawer
        isOpen={isSpecOpen}
        showGuides={showElementorGuides}
        onToggleGuides={() => setShowElementorGuides((prev) => !prev)}
        onClose={() => setIsSpecOpen(false)}
      />
    </div>
  );
}
