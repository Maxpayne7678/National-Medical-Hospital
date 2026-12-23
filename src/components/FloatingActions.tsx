import {
  Facebook,
  Instagram,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { HOSPITAL_INFO, SOCIAL_LINKS } from '../data/hospitalData';

interface FloatingActionsProps {
  onOpenSpec: () => void;
}

export default function FloatingActions({ onOpenSpec }: FloatingActionsProps) {
  const actions = [
    {
      label: 'WhatsApp Desk',
      href: SOCIAL_LINKS.whatsapp,
      external: true,
      bgClass: 'bg-[#25D366] text-white hover:bg-[#1EBE5B]',
      icon: <MessageCircle className="h-5 w-5" aria-hidden="true" />,
    },
    {
      label: 'Instagram',
      href: SOCIAL_LINKS.instagram,
      external: true,
      bgClass:
        'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white hover:brightness-95',
      icon: <Instagram className="h-5 w-5" aria-hidden="true" />,
    },
    {
      label: 'Facebook Page',
      href: SOCIAL_LINKS.facebook,
      external: true,
      bgClass: 'bg-[#1877F2] text-white hover:bg-[#1465CE]',
      icon: <Facebook className="h-5 w-5" aria-hidden="true" />,
    },
    {
      label: 'Google Directions',
      href: SOCIAL_LINKS.googleMaps,
      external: true,
      bgClass:
        'bg-white text-[#0F5C63] border border-[#DCE6E6] hover:border-[#0F5C63] hover:bg-[#E8F3F3]',
      icon: <MapPin className="h-5 w-5" aria-hidden="true" />,
    },
    {
      label: `Call 24x7: ${HOSPITAL_INFO.primaryPhone}`,
      href: HOSPITAL_INFO.primaryPhoneHref,
      external: false,
      bgClass: 'bg-[#B42318] text-white hover:bg-[#8F1B12]',
      icon: <Phone className="h-4.5 w-4.5" aria-hidden="true" />,
    },
  ];

  return (
    <div
      aria-label="Quick contact and handoff actions"
      data-elementor-section="08 · Floating Action Rail · Fixed Bottom-Right"
      className="fixed bottom-4 right-2.5 xl:right-5 sm:bottom-5 z-30 flex flex-col items-end gap-2"
    >
      {actions.map((action, idx) => {
        const showOnMobile = idx === 0 || idx === 4;
        return (
          <a
            key={action.label}
            href={action.href}
            target={action.external ? '_blank' : undefined}
            rel={action.external ? 'noreferrer' : undefined}
            aria-label={action.label}
            className={`group relative items-center ${
              showOnMobile ? 'flex' : 'hidden sm:flex'
            }`}
          >
            <span className="pointer-events-none mr-2.5 hidden lg:inline-flex whitespace-nowrap rounded-md bg-[#0F2429] px-2.5 py-1 text-xs font-medium text-white shadow-clinical-md opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0">
              {action.label}
            </span>
            <span
              className={`inline-flex h-10 w-10 xl:h-11 xl:w-11 items-center justify-center rounded-full shadow-clinical-md transition-transform duration-150 group-hover:scale-105 ${action.bgClass}`}
            >
              {action.icon}
            </span>
          </a>
        );
      })}

      {/* Discreet Elementor Pro Handoff Trigger (tablet/desktop; accessible via Footer on mobile) */}
      <button
        type="button"
        onClick={onOpenSpec}
        aria-label="Open Elementor Pro Handoff Spec"
        className="group relative hidden sm:flex items-center cursor-pointer mt-1"
      >
        <span className="pointer-events-none mr-2.5 hidden lg:inline-flex whitespace-nowrap rounded-md bg-[#0F2429] px-2.5 py-1 text-xs font-medium text-white shadow-clinical-md opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0">
          Elementor Pro Spec
        </span>
        <span className="inline-flex h-10 w-10 xl:h-11 xl:w-11 items-center justify-center rounded-full border border-[#0F5C63] bg-white text-[#0F5C63] shadow-clinical-md transition-colors group-hover:bg-[#0F5C63] group-hover:text-white">
          <Layers className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}
