import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Building2,
  Check,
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
  DEPARTMENTS,
  Department,
  HERO_HIGHLIGHTS,
  HERO_TRUST_STRIP,
  HOSPITAL_INFO,
  SPECIALISTS,
  SPECIALTY_FILTERS,
  SpecialtyFilter,
  TESTIMONIALS,
} from './data/hospitalData';
import Navbar from './components/Navbar';
import ResilientImage from './components/ResilientImage';
import DepartmentDrawer from './components/DepartmentDrawer';
import BookingSection from './components/BookingSection';
import ElementorSpecDrawer from './components/ElementorSpecDrawer';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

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
  const [activeSpecialty, setActiveSpecialty] = useState<SpecialtyFilter>('All');
  const [bookingDepartment, setBookingDepartment] = useState<string>('');
  const [bookingDoctor, setBookingDoctor] = useState<string>('');
  const [isSpecOpen, setIsSpecOpen] = useState(false);
  const [showElementorGuides, setShowElementorGuides] = useState(false);
  const [plannedPageToast, setPlannedPageToast] = useState<string | null>(null);

  const emergencyIcuDept = DEPARTMENTS[0];
  const orthopedicsDept = DEPARTMENTS[1];
  const gynecologyDept = DEPARTMENTS[2];
  const diagnosticsDept = DEPARTMENTS[3];
  const secondaryDepartments = DEPARTMENTS.slice(4);

  const filteredSpecialists = useMemo(() => {
    if (activeSpecialty === 'All') return SPECIALISTS;
    return SPECIALISTS.filter((doc) => doc.specialtyGroup === activeSpecialty);
  }, [activeSpecialty]);

  const featuredFiltered = useMemo(
    () => filteredSpecialists.filter((doc) => doc.featured),
    [filteredSpecialists]
  );

  const rosterFiltered = useMemo(
    () => filteredSpecialists.filter((doc) => !doc.featured),
    [filteredSpecialists]
  );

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
                    Welcome to National Hospital Jammu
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

            {/* Elementor-Friendly Curved Shape Divider behind overlapping trust strip */}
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
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 rounded-xl border border-[#DCE6E6] bg-white shadow-sm divide-y md:divide-y-0 md:divide-x divide-[#DCE6E6] overflow-hidden">
              {HERO_TRUST_STRIP.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 px-4 py-4 sm:px-5"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F3F3]">
                    {renderTrustIcon(item.icon)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[15px] font-bold text-[#0F2429] leading-tight tabular-nums truncate">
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

        {/* SECTION 02: Departments & Facilities Bento Grid */}
        <section
          id="departments"
          data-elementor-section="02 · Departments Bento Grid · Boxed 1200px · #F4F8F8"
          className="w-full bg-[#F4F8F8] py-20 lg:py-24 scroll-mt-[62px]"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#0F5C63]">
                  Clinical Departments &amp; Units
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-[36px] font-bold tracking-tight text-[#0F2429] text-balance leading-[1.15]">
                  Focused Multi-Specialty Care Under One Roof
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#4B6368]">
                Select any department to inspect clinical services, floor availability, and book directly into that unit.
              </p>
            </div>

            {/* Asymmetric Bento Top Row */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <article
                onClick={() => setSelectedDepartmentDrawer(emergencyIcuDept)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedDepartmentDrawer(emergencyIcuDept);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${emergencyIcuDept.name}`}
                className="lg:col-span-7 group flex flex-col overflow-hidden rounded-md border border-[#DCE6E6] bg-white hover:border-[#0F5C63] transition-colors cursor-pointer"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#E8F3F3]">
                  <ResilientImage
                    src={emergencyIcuDept.image || ''}
                    alt={emergencyIcuDept.imageAlt || emergencyIcuDept.name}
                    fallbackLabel={emergencyIcuDept.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs text-[#4B6368] tabular-nums">
                      {emergencyIcuDept.number}. Flagship Unit ·{' '}
                      {emergencyIcuDept.availability}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F2429] group-hover:text-[#0F5C63] transition-colors">
                      {emergencyIcuDept.name}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#4B6368] max-w-[60ch]">
                      {emergencyIcuDept.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#DCE6E6] flex items-center justify-between text-sm font-medium text-[#0F5C63]">
                    <span>Inspect ICU &amp; Emergency Capabilities</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>

              <div className="lg:col-span-5 flex flex-col gap-5">
                {[orthopedicsDept, gynecologyDept].map((dept) => (
                  <article
                    key={dept.id}
                    onClick={() => setSelectedDepartmentDrawer(dept)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedDepartmentDrawer(dept);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`View details for ${dept.name}`}
                    className="group flex-1 flex flex-col justify-between rounded-md border border-[#DCE6E6] bg-white p-6 hover:border-[#0F5C63] transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-xs text-[#4B6368] tabular-nums">
                        {dept.number}. Core Specialty · {dept.availability}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#0F2429] group-hover:text-[#0F5C63] transition-colors">
                        {dept.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B6368]">
                        {dept.summary}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#DCE6E6] flex items-center justify-between text-sm font-medium text-[#0F5C63]">
                      <span>View Department Details</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Diagnostics & Ultrasound Feature Row */}
            <article
              onClick={() => setSelectedDepartmentDrawer(diagnosticsDept)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedDepartmentDrawer(diagnosticsDept);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${diagnosticsDept.name}`}
              className="mt-5 group grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-md border border-[#DCE6E6] bg-white hover:border-[#0F5C63] transition-colors cursor-pointer"
            >
              <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[250px] bg-[#E8F3F3] overflow-hidden">
                <ResilientImage
                  src={diagnosticsDept.image || ''}
                  alt={diagnosticsDept.imageAlt || diagnosticsDept.name}
                  fallbackLabel={diagnosticsDept.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs text-[#4B6368] tabular-nums">
                    {diagnosticsDept.number}. Diagnostics ·{' '}
                    {diagnosticsDept.locationFloor}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F2429] group-hover:text-[#0F5C63] transition-colors">
                    {diagnosticsDept.name}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4B6368]">
                    {diagnosticsDept.summary}
                  </p>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#0F2429]">
                    {diagnosticsDept.services.slice(0, 4).map((svc) => (
                      <div key={svc} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 text-[#0F5C63] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{svc}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#0F5C63]">
                  <span>View Diagnostics Schedule</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>

            {/* Remaining 6 Departments Compact 3-Column Grid */}
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {secondaryDepartments.map((dept) => (
                <article
                  key={dept.id}
                  onClick={() => setSelectedDepartmentDrawer(dept)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedDepartmentDrawer(dept);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View details for ${dept.name}`}
                  className="group flex flex-col justify-between rounded-md border border-[#DCE6E6] bg-white p-6 hover:border-[#0F5C63] transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-xs text-[#4B6368] tabular-nums">
                      {dept.number} · {dept.availability}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#0F2429] group-hover:text-[#0F5C63] transition-colors">
                      {dept.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B6368]">
                      {dept.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#DCE6E6] flex items-center justify-between text-xs font-medium text-[#0F5C63]">
                    <span>Services &amp; timings</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 03: Specialists Directory & Filterable Roster */}
        <section
          id="doctors"
          data-elementor-section="03 · Specialists Directory · Boxed 1200px · Tabs + Loop Grid"
          className="w-full bg-white py-20 lg:py-24 border-t border-[#DCE6E6] scroll-mt-[62px]"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#0F5C63]">
                  Medical Faculty &amp; OPD Roster
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-[36px] font-bold tracking-tight text-[#0F2429] text-balance leading-[1.15]">
                  Specialists &amp; Consultants
                </h2>
              </div>

              {/* Interactive Specialty Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter specialists by specialty"
                className="flex flex-wrap items-center gap-1 rounded-md bg-[#F4F8F8] p-1 border border-[#DCE6E6]"
              >
                {SPECIALTY_FILTERS.map((group) => {
                  const isActive = activeSpecialty === group;
                  return (
                    <button
                      key={group}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSpecialty(group)}
                      className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0F5C63] text-white'
                          : 'text-[#4B6368] hover:text-[#0F2429]'
                      }`}
                    >
                      {group}
                    </button>
                  );
                })}
              </div>
            </div>

            {featuredFiltered.length > 0 && (
              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredFiltered.map((doc) => (
                  <article
                    key={doc.id}
                    className="flex flex-col overflow-hidden rounded-md border border-[#DCE6E6] bg-white hover:border-[#0F5C63] transition-colors"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#E8F3F3]">
                      <ResilientImage
                        src={doc.image || ''}
                        alt={`Portrait of ${doc.name}, ${doc.role}`}
                        fallbackLabel={doc.name}
                        className={`h-full w-full object-cover ${
                          doc.imagePosition || 'object-top'
                        }`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs text-[#0F5C63] font-medium">
                          {doc.departmentLabel} · Sample profile
                        </p>
                        <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F2429]">
                          {doc.name}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#4B6368]">
                          {doc.role}
                        </p>
                        <p className="mt-3 text-xs text-[#4B6368]">
                          {doc.qualifications} · {doc.experience}
                        </p>
                        <p className="mt-2 flex items-center gap-1.5 text-xs text-[#0F2429] tabular-nums">
                          <Clock
                            className="h-3.5 w-3.5 text-[#0F5C63] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{doc.opdSchedule}</span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleBookWithContext(doc.departmentLabel, doc.name)
                        }
                        className="mt-5 w-full rounded-md border border-[#DCE6E6] bg-white px-4 py-2.5 text-sm font-medium text-[#0F2429] hover:border-[#0F5C63] hover:bg-[#E8F3F3]/40 hover:text-[#0F5C63] transition-colors cursor-pointer"
                      >
                        Request Consultation
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {rosterFiltered.length > 0 && (
              <div className={featuredFiltered.length > 0 ? 'mt-8' : 'mt-10'}>
                <div className="mb-3 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-sm font-semibold text-[#0F2429]">
                    Outpatient Consultant Roster
                  </h3>
                  <span className="text-xs text-[#4B6368]">
                    Sample schedules · Confirm at reception
                  </span>
                </div>
                <div className="divide-y divide-[#DCE6E6] rounded-md border border-[#DCE6E6] bg-white">
                  {rosterFiltered.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 hover:bg-[#F4F8F8]/60 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          aria-hidden="true"
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#E8F3F3] font-display text-sm font-bold text-[#0F5C63]"
                        >
                          {doc.initials}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <h4 className="font-display text-base font-bold text-[#0F2429]">
                              {doc.name}
                            </h4>
                            <span className="text-xs text-[#0F5C63] font-medium">
                              {doc.departmentLabel}
                            </span>
                          </div>
                          <p className="text-sm text-[#4B6368]">
                            {doc.role} · {doc.qualifications}
                          </p>
                          <p className="mt-1 text-xs text-[#4B6368] tabular-nums">
                            {doc.opdSchedule} · {doc.languages}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleBookWithContext(doc.departmentLabel, doc.name)
                        }
                        className="inline-flex items-center justify-center rounded-md border border-[#DCE6E6] px-4 py-2 text-xs font-medium text-[#0F2429] whitespace-nowrap shrink-0 hover:border-[#0F5C63] hover:text-[#0F5C63] transition-colors cursor-pointer"
                      >
                        Request Slot
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-6 text-xs text-[#4B6368]">
              Prototype notice: Doctor names, qualifications, and OPD timings shown above are realistic placeholder entries for layout review and should be replaced with verified hospital faculty details prior to publishing.
            </p>
          </div>
        </section>

        {/* SECTION 04: Patient Reviews & Proof */}
        <section
          id="reviews"
          data-elementor-section="04 · Patient Testimonials · Boxed 1200px · 3-Col Equal Grid"
          className="w-full bg-[#F4F8F8] py-20 lg:py-24 border-t border-[#DCE6E6] scroll-mt-[62px]"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#0F5C63]">
                  Patient &amp; Family Experiences
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-[36px] font-bold tracking-tight text-[#0F2429] text-balance leading-[1.15]">
                  Calm Communication When It Matters Most
                </h2>
              </div>
              <p className="text-xs text-[#4B6368] max-w-xs md:text-right">
                Sample testimonials showing card rhythm. Ready to connect to verified Google Reviews in WordPress.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((review) => (
                <figure
                  key={review.id}
                  className="flex flex-col justify-between rounded-md border border-[#DCE6E6] bg-white p-6"
                >
                  <blockquote className="text-[15px] leading-[1.65] text-[#0F2429]">
                    “{review.quote}”
                  </blockquote>
                  <figcaption className="mt-6 pt-4 border-t border-[#DCE6E6]">
                    <p className="font-display text-sm font-semibold text-[#0F2429]">
                      {review.patientName}
                    </p>
                    <p className="mt-0.5 text-xs text-[#4B6368]">
                      {review.department} · {review.timeframe}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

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
          className="w-full bg-[#F4F8F8] py-12 lg:py-14 border-t border-[#DCE6E6] scroll-mt-[62px]"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="rounded-[24px] bg-[#0F5C63] px-6 py-8 sm:px-10 sm:py-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-white">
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
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={HOSPITAL_INFO.primaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0F2429] whitespace-nowrap shrink-0 hover:bg-[#E8F3F3] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#B42318]" aria-hidden="true" />
                  <span>{HOSPITAL_INFO.primaryPhone}</span>
                </a>
                <a
                  href={HOSPITAL_INFO.landlinePhoneHref}
                  className="inline-flex items-center justify-center rounded-md border border-white/35 px-5 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-white/10 transition-colors tabular-nums"
                >
                  {HOSPITAL_INFO.landlinePhone}
                </a>
              </div>
            </div>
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
              WordPress Subpage: {plannedPageToast}
            </p>
            <p className="text-xs text-[#4B6368] mt-0.5">
              Mapped in the 25+ page Elementor Pro mega menu blueprint. Open{' '}
              <button
                type="button"
                onClick={() => {
                  setPlannedPageToast(null);
                  setIsSpecOpen(true);
                }}
                className="font-medium text-[#0F5C63] underline underline-offset-2 cursor-pointer"
              >
                Elementor Spec
              </button>{' '}
              for structure notes.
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
