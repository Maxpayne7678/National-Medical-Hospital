import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  DEPARTMENTS,
  Department,
  HOSPITAL_INFO,
  MEGA_MENU_ITEMS,
  MegaMenuItem,
  SOCIAL_LINKS,
} from '../data/hospitalData';

interface NavbarProps {
  onBookClick: () => void;
  onSelectDepartment: (dept: Department) => void;
  onPlannedPageClick: (label: string) => void;
}

export default function Navbar({
  onBookClick,
  onSelectDepartment,
  onPlannedPageClick,
}: NavbarProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>('departments');
  const navContainerRef = useRef<HTMLDivElement | null>(null);

  const activeMegaItem: MegaMenuItem | undefined = MEGA_MENU_ITEMS.find(
    (item) => item.id === openMenuId && item.columns
  );

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        setOpenMenuId(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenuId(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleMegaLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: {
      label: string;
      href: string;
      departmentId?: string;
      plannedPage?: boolean;
    }
  ) => {
    setOpenMenuId(null);
    setMobileOpen(false);

    if (link.departmentId) {
      const dept = DEPARTMENTS.find((d) => d.id === link.departmentId);
      if (dept) {
        e.preventDefault();
        onSelectDepartment(dept);
        return;
      }
    }

    if (link.plannedPage) {
      e.preventDefault();
      onPlannedPageClick(link.label);
      return;
    }

    if (link.href === '#book-appointment') {
      e.preventDefault();
      onBookClick();
    }
  };

  return (
    <>
      {/* TIER 1: Full-Width Hospital Identity & Contact Strip (scrolls cleanly away on mobile) */}
      <div
        data-elementor-section="00a · Top Identity Strip · Full Width #0F5C63"
        className="w-full bg-[#0F5C63] text-white"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col md:flex-row md:items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Left: Official National Hospital Logo + Location Subtitle */}
          <a href="#top" className="flex items-center gap-3.5 min-w-0 group">
            <div className="shrink-0 rounded-md bg-white px-2.5 py-1.5 shadow-sm">
              <div className="relative h-9 w-[168px] sm:h-10 sm:w-[186px] overflow-hidden">
                <img
                  src="/assets/aistudio/image_ad764b8b.png"
                  alt="National Hospital logo"
                  className="absolute left-1/2 top-1/2 h-full w-auto max-w-none -translate-x-[49%] -translate-y-1/2 select-none"
                />
              </div>
            </div>
            <div className="hidden sm:block min-w-0">
              <span className="block text-xs font-semibold tracking-[0.04em] text-white leading-tight truncate">
                Karan Bagh, Airport Road, Jammu
              </span>
              <span className="block text-[11px] font-medium text-[#D6EAEB] leading-tight mt-0.5 truncate">
                24×7 Multi-Specialty Hospital &amp; ICU
              </span>
            </div>
          </a>

          {/* Right: Direct Phones, Email & 24x7 Indicator */}
          <div className="hidden lg:flex items-center gap-5 text-xs text-white/95 shrink-0 pl-5 border-l border-white/20">
            <a
              href={HOSPITAL_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-white transition-colors tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#AEE2E5]" aria-hidden="true" />
              <span>{HOSPITAL_INFO.primaryPhone}</span>
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-white transition-colors tabular-nums"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#7CE4A5]" aria-hidden="true" />
              <span>{HOSPITAL_INFO.landlinePhone}</span>
            </a>
            <a
              href={`mailto:${HOSPITAL_INFO.email}`}
              className="hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#AEE2E5]" aria-hidden="true" />
              <span>{HOSPITAL_INFO.email}</span>
            </a>
            <span className="inline-flex items-center rounded-md bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white whitespace-nowrap">
              Open 24×7
            </span>
          </div>

          {/* Mobile/Tablet compact contact line */}
          <div className="flex lg:hidden flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2 text-xs text-[#E8F3F3]">
            <a
              href={HOSPITAL_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#AEE2E5]" aria-hidden="true" />
              <span>{HOSPITAL_INFO.primaryPhone}</span>
            </a>
            <span className="text-[11px] font-medium text-[#E8F3F3]">
              Open 24 Hours · Mon–Sun
            </span>
          </div>
        </div>
      </div>

      {/* TIER 2: Sticky White Navigation & Mega Menu Strip */}
      <header
        ref={navContainerRef}
        data-elementor-section="00b · Sticky Mega Menu Strip · Boxed 1200px · 25+ Pages"
        className="sticky top-0 z-40 w-full border-b border-[#DCE6E6] bg-white/98 backdrop-blur-sm"
        onMouseLeave={() => setOpenMenuId(null)}
      >
        <div className="mx-auto flex h-[58px] sm:h-[62px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Desktop Mega Menu Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {MEGA_MENU_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.columns?.length);
              const isOpen = openMenuId === item.id;

              if (!hasDropdown) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`rounded-md px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      item.id === 'home'
                        ? 'text-[#0F5C63] bg-[#E8F3F3]/70'
                        : 'text-[#0F2429] hover:text-[#0F5C63] hover:bg-[#F4F8F8]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onMouseEnter={() => setOpenMenuId(item.id)}
                  onClick={() =>
                    setOpenMenuId((prev) => (prev === item.id ? null : item.id))
                  }
                  className={`inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isOpen
                      ? 'bg-[#E8F3F3] text-[#0F5C63]'
                      : 'text-[#0F2429] hover:text-[#0F5C63] hover:bg-[#F4F8F8]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#0F5C63]' : 'text-[#4B6368]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Compact Brand Anchor on Mobile/Tablet */}
          <a
            href="#top"
            className="lg:hidden font-display text-sm font-bold text-[#0F2429] whitespace-nowrap shrink-0"
          >
            Menu · 28 Pages
          </a>

          {/* Right Action CTAs */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={HOSPITAL_INFO.primaryPhoneHref}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-md border border-[#DCE6E6] bg-[#F4F8F8] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#0F5C63] whitespace-nowrap shrink-0 hover:border-[#0F5C63] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#B42318]" aria-hidden="true" />
              <span>Emergency</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setOpenMenuId(null);
                setMobileOpen(false);
                onBookClick();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#0F5C63] px-4 py-2 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#0B464C] transition-colors cursor-pointer"
            >
              <span>Book Appointment</span>
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-md border border-[#DCE6E6] text-[#0F2429] hover:bg-[#F4F8F8] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {/* Desktop Full-Width Mega Menu Dropdown Panel */}
        {activeMegaItem && activeMegaItem.columns && (
          <div className="hidden lg:block absolute left-0 right-0 top-full border-b border-[#DCE6E6] bg-white shadow-lg">
            <div className="mx-auto max-w-[1200px] px-6 py-7">
              <div className="grid grid-cols-12 gap-8 items-start">
                <div
                  className={`grid gap-8 ${
                    activeMegaItem.featuredCard
                      ? activeMegaItem.columns.length === 3
                        ? 'col-span-9 grid-cols-3'
                        : 'col-span-8 grid-cols-2'
                      : 'col-span-12 grid-cols-2'
                  }`}
                >
                  {activeMegaItem.columns.map((col) => (
                    <div key={col.heading} className="space-y-3">
                      <p className="font-display text-xs font-bold tracking-[0.04em] text-[#0F5C63] uppercase pb-2 border-b border-[#DCE6E6]">
                        {col.heading}
                      </p>
                      <ul className="space-y-1.5">
                        {col.links.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              onClick={(e) => handleMegaLinkClick(e, link)}
                              className="group block rounded-md px-2.5 py-2 -mx-2.5 hover:bg-[#F4F8F8] transition-colors"
                            >
                              <span className="flex items-center justify-between gap-2 text-sm font-medium text-[#0F2429] group-hover:text-[#0F5C63]">
                                <span>{link.label}</span>
                                <ArrowRight
                                  className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[#0F5C63] shrink-0"
                                  aria-hidden="true"
                                />
                              </span>
                              {link.description && (
                                <span className="mt-0.5 block text-xs text-[#4B6368]">
                                  {link.description}
                                </span>
                              )}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {activeMegaItem.featuredCard && (
                  <div
                    className={`${
                      activeMegaItem.columns.length === 3
                        ? 'col-span-3'
                        : 'col-span-4'
                    } rounded-md border p-5 space-y-3 ${
                      activeMegaItem.featuredCard.isEmergency
                        ? 'border-[#F5C6C3] bg-[#FEF3F2]'
                        : 'border-[#DCE6E6] bg-[#F4F8F8]'
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold ${
                        activeMegaItem.featuredCard.isEmergency
                          ? 'text-[#B42318]'
                          : 'text-[#0F5C63]'
                      }`}
                    >
                      {activeMegaItem.featuredCard.kicker}
                    </p>
                    <h4 className="font-display text-base font-bold text-[#0F2429] leading-snug">
                      {activeMegaItem.featuredCard.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-[#4B6368]">
                      {activeMegaItem.featuredCard.summary}
                    </p>
                    <a
                      href={activeMegaItem.featuredCard.href}
                      onClick={() => setOpenMenuId(null)}
                      className={`mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-xs font-semibold text-white transition-colors tabular-nums ${
                        activeMegaItem.featuredCard.isEmergency
                          ? 'bg-[#B42318] hover:bg-[#8F1B12]'
                          : 'bg-[#0F5C63] hover:bg-[#0B464C]'
                      }`}
                    >
                      <span>{activeMegaItem.featuredCard.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-3.5 border-t border-[#DCE6E6] flex items-center justify-between text-xs text-[#4B6368]">
                <span>
                  25+ page WordPress sitemap blueprint · Elementor Pro Mega Menu ready
                </span>
                <button
                  type="button"
                  onClick={() => setOpenMenuId(null)}
                  className="font-medium text-[#0F5C63] hover:underline cursor-pointer"
                >
                  Close menu
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Accordion Drawer for 25+ Pages */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#DCE6E6] bg-white max-h-[75vh] overflow-y-auto px-4 py-4">
            <div className="divide-y divide-[#DCE6E6]">
              {MEGA_MENU_ITEMS.map((item) => {
                if (!item.columns) {
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-sm font-semibold text-[#0F2429] hover:text-[#0F5C63]"
                    >
                      {item.label}
                    </a>
                  );
                }

                const expanded = mobileAccordion === item.id;
                return (
                  <div key={item.id} className="py-2">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() =>
                        setMobileAccordion((prev) =>
                          prev === item.id ? null : item.id
                        )
                      }
                      className="flex w-full items-center justify-between py-1.5 text-sm font-semibold text-[#0F2429] cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#4B6368] transition-transform ${
                          expanded ? 'rotate-180 text-[#0F5C63]' : ''
                        }`}
                      />
                    </button>
                    {expanded && (
                      <div className="mt-2 pb-2 pl-2 space-y-4">
                        {item.columns.map((col) => (
                          <div key={col.heading} className="space-y-1.5">
                            <p className="text-[11px] font-semibold tracking-wider text-[#0F5C63] uppercase">
                              {col.heading}
                            </p>
                            <ul className="space-y-1">
                              {col.links.map((link) => (
                                <li key={link.label}>
                                  <a
                                    href={link.href}
                                    onClick={(e) => handleMegaLinkClick(e, link)}
                                    className="block py-1 text-sm text-[#4B6368] hover:text-[#0F2429]"
                                  >
                                    {link.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
