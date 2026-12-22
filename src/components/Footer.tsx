import {
  ArrowUpRight,
  ChevronRight,
  Clock,
  Facebook,
  Instagram,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  DEPARTMENTS,
  Department,
  HOSPITAL_INFO,
  SOCIAL_LINKS,
} from '../data/hospitalData';

interface FooterProps {
  onSelectDepartment: (dept: Department) => void;
  onPlannedPageClick: (label: string) => void;
  onOpenSpec: () => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About National Hospital', href: '#top', plannedPage: true },
  { label: 'Clinical Departments', href: '#departments' },
  { label: 'Specialists & OPD Roster', href: '#doctors' },
  { label: 'Patient Reviews', href: '#reviews' },
  { label: 'Book Appointment', href: '#book-appointment' },
  { label: '24x7 Emergency Care', href: '#contact' },
  { label: 'Careers & Updates', href: '#contact', plannedPage: true },
];

export default function Footer({
  onSelectDepartment,
  onPlannedPageClick,
  onOpenSpec,
}: FooterProps) {
  return (
    <footer
      id="footer-map"
      data-elementor-section="07 · 4-Col Directory Footer + Embedded Map · #0C2329"
      className="w-full bg-[#0C2329] text-white scroll-mt-[56px]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-16 pb-8">
        {/* Top 4-Column Directory Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Hospital Logo Card, Tagline & Social Icons */}
          <div className="lg:col-span-3 space-y-5">
            <a
              href="#top"
              className="flex items-center justify-center rounded-md bg-white px-3 py-3 border border-white/20 hover:bg-[#F4F8F8] transition-colors"
            >
              <div className="relative h-11 w-[206px] overflow-hidden">
                <img
                  src="/assets/aistudio/image_ad764b8b.png"
                  alt="National Hospital Jammu"
                  className="absolute left-1/2 top-1/2 h-full w-auto max-w-none -translate-x-[49%] -translate-y-1/2 select-none"
                />
              </div>
            </a>

            <p className="text-sm leading-relaxed text-[#C7D6D9]">
              Because timely emergency response and clear clinical care matter most for every family in Jammu.
            </p>

            <div className="flex items-center gap-2.5">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/20 text-[#E8F3F3] hover:border-white hover:bg-white/10 transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/20 text-[#E8F3F3] hover:border-white hover:bg-white/10 transition-colors"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/20 text-[#E8F3F3] hover:border-white hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Our Departments (with chevron list) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-base font-bold text-white border-b border-white/15 pb-2.5">
              Our Departments
            </h3>
            <ul className="space-y-2 text-sm">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.id}>
                  <button
                    type="button"
                    onClick={() => onSelectDepartment(dept)}
                    className="group inline-flex items-center gap-1.5 text-left text-[#D7E4E7] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 text-[#5BB6BE] transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span>{dept.shortName}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-base font-bold text-white border-b border-white/15 pb-2.5">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  {link.plannedPage ? (
                    <button
                      type="button"
                      onClick={() => onPlannedPageClick(link.label)}
                      className="group inline-flex items-center gap-1.5 text-left text-[#D7E4E7] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 text-[#5BB6BE] transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span>{link.label}</span>
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-[#D7E4E7] hover:text-white transition-colors"
                    >
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 text-[#5BB6BE] transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span>{link.label}</span>
                    </a>
                  )}
                </li>
              ))}
              <li>
                <a
                  href={HOSPITAL_INFO.website}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#D7E4E7] hover:text-white transition-colors"
                >
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-[#5BB6BE] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>{HOSPITAL_INFO.websiteLabel}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-base font-bold text-white border-b border-white/15 pb-2.5">
              Contact Info
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin
                  className="h-4.5 w-4.5 shrink-0 text-[#E06A60] mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-white/75 uppercase">
                    Address
                  </p>
                  <p className="mt-0.5 text-[#D7E4E7] leading-relaxed">
                    {HOSPITAL_INFO.addressLine1}, {HOSPITAL_INFO.addressLine2}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  className="h-4.5 w-4.5 shrink-0 text-[#E06A60] mt-0.5"
                  aria-hidden="true"
                />
                <div className="tabular-nums">
                  <p className="text-[11px] font-semibold tracking-wider text-white/75 uppercase">
                    Phone
                  </p>
                  <a
                    href={HOSPITAL_INFO.primaryPhoneHref}
                    className="mt-0.5 block font-medium text-white hover:text-[#E8F3F3] transition-colors"
                  >
                    {HOSPITAL_INFO.primaryPhone}
                  </a>
                  <a
                    href={HOSPITAL_INFO.landlinePhoneHref}
                    className="block text-[#D7E4E7] hover:text-white transition-colors"
                  >
                    {HOSPITAL_INFO.landlinePhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  className="h-4.5 w-4.5 shrink-0 text-[#E06A60] mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-white/75 uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${HOSPITAL_INFO.email}`}
                    className="mt-0.5 block text-[#D7E4E7] hover:text-white transition-colors break-all"
                  >
                    {HOSPITAL_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="h-4.5 w-4.5 shrink-0 text-[#E06A60] mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-white/75 uppercase">
                    Hours
                  </p>
                  <p className="mt-0.5 text-[#D7E4E7]">{HOSPITAL_INFO.hours}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Full-Width Embedded Campus Map Strip with Floating Address Card */}
        <div className="relative mt-12 overflow-hidden rounded-xl border border-white/15 bg-[#E8F3F3]">
          <iframe
            title="Map of National Hospital on Karan Bagh Airport Road, Jammu"
            src={HOSPITAL_INFO.osmEmbedUrl}
            loading="lazy"
            className="h-[320px] sm:h-[340px] w-full border-0 block"
            referrerPolicy="no-referrer"
          />

          {/* Floating Address & Directions Card (Top-Left) */}
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 w-[calc(100%-24px)] max-w-[290px] rounded-lg border border-[#DCE6E6] bg-white p-4 text-[#0F2429] shadow-md">
            <p className="font-display text-sm font-bold text-[#0F2429]">
              {HOSPITAL_INFO.fullName}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4B6368]">
              Karan Bagh, Airport Road, near St. Peter’s School, Jammu 181101
            </p>
            <p className="mt-1 text-[11px] font-medium text-[#0F5C63]">
              {HOSPITAL_INFO.landmark}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <a
                href={HOSPITAL_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#0F5C63] px-3 py-2 text-xs font-medium text-white whitespace-nowrap hover:bg-[#0B464C] transition-colors"
              >
                <span>Open in Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={HOSPITAL_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Get directions to National Hospital"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#DCE6E6] text-[#0F5C63] hover:bg-[#E8F3F3] transition-colors"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Prototype Bar */}
        <div className="mt-8 border-t border-white/15 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#A5BCC1]">
          <p>
            © {new Date().getFullYear()} National Hospital, Jammu. All rights reserved. Design prototype for client review.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {['Privacy Policy', 'Terms of Service', 'Patient Rights', 'Sitemap'].map(
              (item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onPlannedPageClick(item)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {item}
                </button>
              )
            )}
            <button
              type="button"
              onClick={onOpenSpec}
              className="inline-flex items-center gap-1.5 text-[#E8F3F3] hover:text-white underline underline-offset-4 cursor-pointer"
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Elementor Spec</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
