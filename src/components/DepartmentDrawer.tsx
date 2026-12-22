import { useEffect } from 'react';
import { ArrowRight, Check, Clock, MapPin, Phone, X } from 'lucide-react';
import { Department, HOSPITAL_INFO } from '../data/hospitalData';
import ResilientImage from './ResilientImage';

interface DepartmentDrawerProps {
  department: Department | null;
  onClose: () => void;
  onBookDepartment: (departmentName: string) => void;
}

export default function DepartmentDrawer({
  department,
  onClose,
  onBookDepartment,
}: DepartmentDrawerProps) {
  useEffect(() => {
    if (!department) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [department, onClose]);

  if (!department) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="department-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#0F2429]/45 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white border-l border-[#DCE6E6] overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#DCE6E6] bg-white px-6 py-4">
          <span className="font-mono text-xs font-medium text-[#4B6368] tabular-nums">
            Department {department.number}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close department details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DCE6E6] text-[#0F2429] hover:bg-[#F4F8F8] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 px-6 py-6 space-y-6">
          {department.image && (
            <div className="overflow-hidden rounded-md border border-[#DCE6E6] aspect-[16/10] bg-[#F4F8F8]">
              <ResilientImage
                src={department.image}
                alt={department.imageAlt || department.name}
                fallbackLabel={department.name}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div>
            <h3
              id="department-drawer-title"
              className="font-display text-2xl font-bold tracking-tight text-[#0F2429] text-balance"
            >
              {department.name}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4B6368]">
              {department.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[#DCE6E6] py-4 text-sm">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#4B6368]">
                <Clock className="h-3.5 w-3.5 text-[#0F5C63]" aria-hidden="true" />
                <span>Availability</span>
              </div>
              <p className="mt-1 font-medium text-[#0F2429]">
                {department.availability}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#4B6368]">
                <MapPin className="h-3.5 w-3.5 text-[#0F5C63]" aria-hidden="true" />
                <span>Campus Wing</span>
              </div>
              <p className="mt-1 font-medium text-[#0F2429]">
                {department.locationFloor}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#0F2429]">
              Core Clinical Services
            </h4>
            <ul className="mt-3 space-y-2.5">
              {department.services.map((service) => (
                <li
                  key={service}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F2429]"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-[#0F5C63] mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-md bg-[#F4F8F8] border border-[#DCE6E6] p-4">
            <p className="text-xs font-medium text-[#4B6368]">
              Clinical Coordination
            </p>
            <p className="mt-1 text-sm text-[#0F2429]">{department.leadNote}</p>
            <p className="mt-3 pt-3 border-t border-[#DCE6E6] font-mono text-[11px] text-[#4B6368]">
              Elementor Pro note: {department.elementorWidgetNote}
            </p>
          </div>
        </div>

        <div className="sticky bottom-0 flex flex-col sm:flex-row gap-3 border-t border-[#DCE6E6] bg-white px-6 py-4">
          <button
            type="button"
            onClick={() => onBookDepartment(department.shortName)}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#0F5C63] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0B464C] transition-colors cursor-pointer"
          >
            <span>Book Consultation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <a
            href={HOSPITAL_INFO.primaryPhoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#DCE6E6] px-4 py-2.5 text-sm font-medium text-[#0F2429] hover:bg-[#F4F8F8] transition-colors tabular-nums"
          >
            <Phone className="h-4 w-4 text-[#B42318]" aria-hidden="true" />
            <span>Call 24x7 Desk</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
