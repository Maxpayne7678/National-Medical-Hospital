import { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Check, Clock, MapPin } from 'lucide-react';
import { DEPARTMENTS, Department } from '../data/hospitalData';
import ResilientImage from './ResilientImage';
import Reveal from './Reveal';

interface DepartmentsShowcaseAltProps {
  onSelectDepartment: (dept: Department) => void;
  onBookDepartment: (departmentName: string) => void;
}

type CategoryFilter = 'all' | 'critical' | 'family' | 'diagnostics';

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Departments' },
  { id: 'critical', label: 'Emergency & Surgical' },
  { id: 'family', label: 'Family & OPD' },
  { id: 'diagnostics', label: 'Diagnostics & Rehab' },
];

const DEPARTMENT_MEDIA: Record<string, { src: string; alt: string; category: Exclude<CategoryFilter, 'all'> }> = {
  'emergency-icu': {
    src: '/src/assets/images/facility_icu_suite_1797975564602.jpg',
    alt: 'Modern Intensive Care Unit suite with adjustable bed and monitors',
    category: 'critical',
  },
  orthopedics: {
    src: '/src/assets/images/dept_ortho_rehab_1797984001495.jpg',
    alt: 'Bright orthopedics and spine consultation room with examination couch',
    category: 'critical',
  },
  gynecology: {
    src: '/src/assets/images/dept_maternity_obg_1797984001970.jpg',
    alt: 'Calm private maternity and obstetrics suite with natural daylight',
    category: 'family',
  },
  diagnostics: {
    src: '/src/assets/images/facility_diagnostics_care_1797975561972.jpg',
    alt: 'Clean ultrasonography and clinical diagnostics consultation room',
    category: 'diagnostics',
  },
  pediatrics: {
    src: '/src/assets/images/dept_pediatrics_care_1797984002393.jpg',
    alt: 'Welcoming modern pediatrics consultation room with natural oak accents',
    category: 'family',
  },
  ent: {
    src: '/src/assets/images/dept_ent_clinic_1797984003022.jpg',
    alt: 'Spotless ENT outpatient examination room with dark teal examination chair',
    category: 'family',
  },
  'nephrology-dialysis': {
    src: '/src/assets/images/dept_dialysis_unit_1797984003094.jpg',
    alt: 'Calm nephrology and dialysis wing with muted teal reclining chairs',
    category: 'diagnostics',
  },
  physiotherapy: {
    src: '/src/assets/images/dept_physio_studio_1797984003009.jpg',
    alt: 'Sunlit physiotherapy and rehabilitation studio with treatment plinth',
    category: 'diagnostics',
  },
};

export default function DepartmentsShowcaseAlt({
  onSelectDepartment,
  onBookDepartment,
}: DepartmentsShowcaseAltProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const photoDepartments = useMemo(() => {
    return DEPARTMENTS.filter((dept) => Boolean(DEPARTMENT_MEDIA[dept.id])).filter(
      (dept) =>
        activeFilter === 'all' ||
        DEPARTMENT_MEDIA[dept.id].category === activeFilter
    );
  }, [activeFilter]);

  const companionDepartments = useMemo(() => {
    return DEPARTMENTS.filter((dept) => !DEPARTMENT_MEDIA[dept.id]);
  }, []);

  const showSpotlightPair = activeFilter === 'all' && photoDepartments.length >= 2;
  const spotlightDepts = showSpotlightPair ? photoDepartments.slice(0, 2) : [];
  const gridDepts = showSpotlightPair ? photoDepartments.slice(2) : photoDepartments;

  return (
    <section
      id="departments"
      data-elementor-section="02 · Clinical Departments Showcase · Boxed 1200px · #FFFFFF"
      className="w-full bg-white py-16 sm:py-20 lg:py-24 border-t border-[#DCE6E6] overflow-x-clip scroll-mt-[62px]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header Row: Heading left; paragraph & single-row filter buttons stacked on the right */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
            <div className="max-w-md shrink-0">
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0F2429] text-balance leading-[1.15]">
                Specialized Care Spaces Designed for Comfort
              </h2>
              <span
                aria-hidden="true"
                className="mt-3 block h-[3px] w-11 rounded-full bg-[#0F5C63]"
              />
            </div>

            <div className="flex flex-col lg:items-end gap-4 min-w-0 lg:flex-1">
              <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#4B6368] lg:text-right max-w-[52ch]">
                Browse our departments visually by care category. Tap any wing to inspect procedures, floor location, and request an appointment.
              </p>

              <div
                role="tablist"
                aria-label="Filter clinical wings"
                className="grid grid-cols-2 gap-2 w-full sm:flex sm:w-auto sm:flex-wrap lg:flex-nowrap lg:justify-end"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`min-h-[42px] rounded-md border px-3 py-2 text-[12.5px] sm:text-[13px] font-medium whitespace-nowrap text-center transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#0F5C63] bg-[#0F5C63] text-white shadow-clinical-sm'
                          : 'border-[#DCE6E6] bg-[#F4F8F8] text-[#0F2429] hover:border-[#0F5C63] hover:text-[#0F5C63]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Alternating Featured Spotlight Cards (Desktop 2-col wide photos, Mobile clean stack) */}
        {spotlightDepts.length > 0 && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {spotlightDepts.map((dept) => {
              const media = DEPARTMENT_MEDIA[dept.id];
              return (
                <article
                  key={dept.id}
                  className="group nh-card-lift flex flex-col overflow-hidden rounded-xl border border-[#DCE6E6] bg-[#F4F8F8] shadow-clinical-sm hover:border-[#0F5C63]"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectDepartment(dept)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectDepartment(dept);
                      }
                    }}
                    aria-label={`Inspect ${dept.name}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8F3F3] cursor-pointer"
                  >
                    <ResilientImage
                      src={media.src}
                      alt={media.alt}
                      fallbackLabel={dept.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F2429]/75 via-[#0F2429]/25 to-transparent p-4 sm:p-5 flex items-end justify-between gap-3">
                      <span className="font-mono text-xs font-medium text-white/95 tabular-nums">
                        {dept.number} · {dept.availability}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-7">
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0F2429]">
                      {dept.name}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#4B6368]">
                      {dept.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-[#0F2429]">
                      {dept.services.slice(0, 3).map((svc) => (
                        <li key={svc} className="flex items-start gap-2">
                          <Check
                            className="h-4 w-4 text-[#0F5C63] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{svc}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6 flex flex-col sm:flex-row sm:items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectDepartment(dept)}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#0F5C63] px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap hover:bg-[#0B464C] transition-colors cursor-pointer"
                      >
                        <span>Explore Wing</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onBookDepartment(dept.shortName)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[#DCE6E6] bg-white px-4 py-2.5 text-sm font-medium text-[#0F2429] whitespace-nowrap hover:border-[#0F5C63] hover:text-[#0F5C63] transition-colors cursor-pointer"
                      >
                        <Calendar className="h-4 w-4 text-[#0F5C63]" aria-hidden="true" />
                        <span>Book Slot</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Balanced Photographic Grid (3 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div
          className={`mt-6 grid grid-cols-1 sm:grid-cols-2 ${
            gridDepts.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          } gap-5 sm:gap-6 items-stretch`}
        >
          {gridDepts.map((dept) => {
            const media = DEPARTMENT_MEDIA[dept.id];
            return (
              <article
                key={dept.id}
                className="group nh-card-lift flex h-full flex-col overflow-hidden rounded-xl border border-[#DCE6E6] bg-white shadow-clinical-sm hover:border-[#0F5C63]"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectDepartment(dept)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectDepartment(dept);
                    }
                  }}
                  aria-label={`View details for ${dept.name}`}
                  className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-[#E8F3F3] cursor-pointer"
                >
                  <ResilientImage
                    src={media.src}
                    alt={media.alt}
                    fallbackLabel={dept.name}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-[#4B6368] tabular-nums">
                    <span className="font-mono font-medium text-[#0F5C63]">
                      {dept.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{dept.availability}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#0F2429] group-hover:text-[#0F5C63] transition-colors leading-snug">
                    {dept.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#4B6368]">
                    {dept.summary}
                  </p>

                  <p className="mt-3 flex items-start gap-1.5 text-xs text-[#4B6368]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0F5C63] mt-0.5" aria-hidden="true" />
                    <span>{dept.locationFloor}</span>
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="flex items-center justify-between gap-2 border-t border-[#DCE6E6] pt-3.5">
                      <button
                        type="button"
                        onClick={() => onSelectDepartment(dept)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-medium text-[#0F5C63] hover:text-[#0B464C] cursor-pointer"
                      >
                        <span>View Details</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onBookDepartment(dept.shortName)}
                        className="inline-flex min-h-[38px] items-center rounded-md border border-[#DCE6E6] bg-[#F4F8F8] px-3 py-1.5 text-xs font-medium text-[#0F2429] whitespace-nowrap hover:border-[#0F5C63] hover:text-[#0F5C63] transition-colors cursor-pointer"
                      >
                        Book Visit
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Companion Outpatient & Pharmacy Support Row (shown under All Departments) */}
        {activeFilter === 'all' && companionDepartments.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {companionDepartments.map((dept) => (
              <article
                key={dept.id}
                onClick={() => onSelectDepartment(dept)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDepartment(dept);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${dept.name}`}
                className="group nh-card-lift flex h-full flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5 rounded-xl border border-[#DCE6E6] bg-[#F4F8F8] shadow-clinical-sm p-5 sm:p-6 hover:border-[#0F5C63] hover:bg-white cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#4B6368] tabular-nums">
                    <span className="font-mono font-medium text-[#0F5C63]">
                      {dept.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#0F5C63]" aria-hidden="true" />
                      <span>{dept.availability}</span>
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F2429] group-hover:text-[#0F5C63] transition-colors">
                    {dept.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B6368]">
                    {dept.summary}
                  </p>
                </div>

                <span className="inline-flex min-h-[42px] w-full sm:w-auto shrink-0 items-center justify-center gap-1.5 rounded-md border border-[#DCE6E6] bg-white px-4 py-2 text-xs font-semibold text-[#0F5C63] whitespace-nowrap group-hover:border-[#0F5C63] group-hover:bg-[#0F5C63] group-hover:text-white transition-colors">
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
