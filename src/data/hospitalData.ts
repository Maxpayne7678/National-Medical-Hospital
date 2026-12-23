export interface Department {
  id: string;
  number: string;
  name: string;
  shortName: string;
  summary: string;
  flagship?: boolean;
  image?: string;
  imageAlt?: string;
  availability: string;
  locationFloor: string;
  leadNote: string;
  services: string[];
  elementorWidgetNote: string;
}

export interface Specialist {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  departmentId: string;
  departmentLabel: string;
  specialtyGroup: SpecialtyFilter;
  experience: string;
  opdSchedule: string;
  languages: string;
  image?: string;
  imagePosition?: string;
  initials: string;
  featured: boolean;
  bio: string;
}

export type SpecialtyFilter =
  | 'All'
  | 'Emergency & ICU'
  | 'Orthopedics'
  | 'Gynecology'
  | 'Pediatrics'
  | 'ENT & Medicine';

export interface Testimonial {
  id: string;
  headline: string;
  quote: string;
  patientName: string;
  department: string;
  visitContext: string;
  timeframe: string;
  avatar: string;
}

export interface ElementorSectionSpec {
  id: string;
  index: string;
  title: string;
  containerSpec: string;
  layoutRatio: string;
  widgets: string[];
  paddingDesktop: string;
  paddingMobile: string;
  notes: string;
}

export interface AppointmentRequest {
  id: string;
  patientName: string;
  phone: string;
  department: string;
  doctor: string;
  preferredDate: string;
  timeSlot: string;
  notes: string;
  submittedAt: string;
}

export const HOSPITAL_INFO = {
  name: 'National Hospital',
  fullName: 'National Hospital Jammu',
  addressLine1: 'Karan Bagh, Airport Road (Satwari–R.S. Pura Road)',
  addressLine2: 'Near St. Peter’s School, Gadigarh, Jammu, J&K 181101',
  fullAddress:
    'Karan Bagh, Airport Road (Satwari–R.S. Pura Road), near St. Peter’s School, Gadigarh, Jammu, Jammu and Kashmir 181101',
  landmark: '800 m from Jammu Airport',
  hours: 'Open 24 hours, Monday–Sunday',
  primaryPhone: '+91 94192 49455',
  primaryPhoneHref: 'tel:+919419249455',
  landlinePhone: '+91 191 226 3968',
  landlinePhoneHref: 'tel:+911912263968',
  email: 'info@nationalhospitaljk.com',
  website: 'https://nationalhospitaljk.com/',
  websiteLabel: 'nationalhospitaljk.com',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=National+Hospital+Karan+Bagh+Airport+Road+Jammu+181101',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=74.8220%2C32.6680%2C74.8470%2C32.6845&layer=mapnik&marker=32.6762%2C74.8345',
  heroImage: '/src/assets/images/hero_hospital_exterior_1797975564528.jpg',
  aboutImage: '/src/assets/images/about_hospital_reception_1797986060885.jpg',
  icuImage: '/src/assets/images/facility_icu_suite_1797975564602.jpg',
  diagnosticsImage: '/src/assets/images/facility_diagnostics_care_1797975561972.jpg',
};

export const QUICK_ACCESS_ITEMS = [
  {
    label: '24x7 Emergency & Trauma',
    value: HOSPITAL_INFO.primaryPhone,
    detail: 'Direct ambulance & triage desk',
    href: HOSPITAL_INFO.primaryPhoneHref,
    isEmergency: true,
  },
  {
    label: 'Airport Road Campus',
    value: 'Karan Bagh, Jammu',
    detail: 'Near St. Peter’s School · 800 m from airport',
    href: '#location',
    isEmergency: false,
  },
  {
    label: 'Hospital Hours',
    value: 'Open 24 Hours',
    detail: 'Monday–Sunday · ICU & Pharmacy on-site',
    href: '#departments',
    isEmergency: false,
  },
  {
    label: 'Reception Landline',
    value: HOSPITAL_INFO.landlinePhone,
    detail: 'OPD inquiries & report collection',
    href: HOSPITAL_INFO.landlinePhoneHref,
    isEmergency: false,
  },
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'emergency-icu',
    number: '01',
    name: '24x7 Emergency & Intensive Care (ICU)',
    shortName: 'Emergency & ICU',
    summary:
      'Round-the-clock trauma resuscitation, cardiac and respiratory stabilization, and continuous critical care monitoring near Jammu Airport.',
    flagship: true,
    image: '/src/assets/images/facility_icu_suite_1797975564602.jpg',
    imageAlt: 'Modern Intensive Care Unit room with patient monitor and adjustable bed',
    availability: 'Open 24x7, all days',
    locationFloor: 'Ground & First Floor · Direct Ambulance Bay',
    leadNote: 'Continuous specialist & critical care nursing coverage',
    services: [
      'Acute trauma and highway accident stabilization',
      'Multi-parameter monitored ICU & ventilator support',
      'Emergency surgical triage and rapid stabilization',
      'Immediate bedside ultrasonography and lab coordination',
    ],
    elementorWidgetNote: 'Container (Row) → Image Box + Icon List + Emergency Button',
  },
  {
    id: 'orthopedics',
    number: '02',
    name: 'Orthopedics, Spine & Joint Care',
    shortName: 'Orthopedics',
    summary:
      'Comprehensive fracture management, joint replacement consultations, spine evaluation, and integrated post-operative pain management.',
    flagship: true,
    availability: 'OPD Mon–Sat · Trauma 24x7',
    locationFloor: 'First Floor · Wing A',
    leadNote: 'Direct coordination with in-house physiotherapy unit',
    services: [
      'Simple and complex fracture fixation & trauma surgery',
      'Hip and knee joint replacement assessment',
      'Back pain, slip disc, and spine care consultations',
      'Sports injury management & pain clinic support',
    ],
    elementorWidgetNote: 'Container (Column) → Heading + Text Editor + Action Link',
  },
  {
    id: 'gynecology',
    number: '03',
    name: 'Obstetrics & Gynecology',
    shortName: 'Gynecology & Obstetrics',
    summary:
      'Maternal care from antenatal planning through delivery, alongside routine and emergency gynecological procedures in a calm private setting.',
    flagship: true,
    availability: 'OPD Mon–Sat · Maternity 24x7',
    locationFloor: 'Second Floor · Maternity Wing',
    leadNote: 'Dedicated antenatal ultrasound & postnatal recovery rooms',
    services: [
      'Antenatal checkups, high-risk pregnancy monitoring',
      'Normal delivery and cesarean section suites',
      'Emergency gynecological and laparoscopic procedures',
      'Adolescent, fertility, and menopausal health guidance',
    ],
    elementorWidgetNote: 'Container (Column) → Heading + Text Editor + Action Link',
  },
  {
    id: 'diagnostics',
    number: '04',
    name: 'Ultrasonography & Clinical Diagnostics',
    shortName: 'Ultrasonography',
    summary:
      'In-house ultrasound imaging and diagnostic laboratory services designed to shorten turnaround times for emergency and outpatient visits.',
    flagship: true,
    image: '/src/assets/images/facility_diagnostics_care_1797975561972.jpg',
    imageAlt: 'Bright hospital ultrasonography and clinical diagnostics consultation room',
    availability: 'Daily · Priority Emergency Access',
    locationFloor: 'Ground Floor · Diagnostics Corridor',
    leadNote: 'Same-day reports coordinated directly with consulting doctors',
    services: [
      'Abdominal, pelvic, and obstetric ultrasonography',
      'Bedside emergency ultrasound for ICU & trauma cases',
      'Routine blood pathology and biochemical panels',
      'Pre-operative fitness and diagnostic screening',
    ],
    elementorWidgetNote: 'Container (Row 50/50) → Image + Heading + Service List',
  },
  {
    id: 'pediatrics',
    number: '05',
    name: 'Pediatrics & Child Health',
    shortName: 'Pediatrics',
    summary:
      'Preventive immunizations, growth tracking, newborn follow-ups, and acute fever or respiratory care for infants, children, and teens.',
    availability: 'OPD Mon–Sat · Acute Care 24x7',
    locationFloor: 'Second Floor · Family Wing',
    leadNote: 'Quiet waiting zone separate from adult trauma intake',
    services: [
      'Newborn screening and developmental milestones',
      'Childhood vaccination schedules and counseling',
      'Acute pediatric fever, infection, and asthma care',
      'Nutritional guidance for growing children',
    ],
    elementorWidgetNote: 'Loop Grid Card / Compact Heading + Summary',
  },
  {
    id: 'ent',
    number: '06',
    name: 'ENT (Ear, Nose & Throat)',
    shortName: 'ENT',
    summary:
      'Diagnostic evaluation and surgical treatment for sinus conditions, ear infections, hearing issues, vertigo, and throat disorders.',
    availability: 'OPD Mon–Sat',
    locationFloor: 'First Floor · Wing B',
    leadNote: 'Outpatient endoscopy and minor procedure support',
    services: [
      'Chronic sinusitis and nasal allergy treatment',
      'Microscopic ear evaluation and infection management',
      'Tonsillitis, voice, and swallowing consultations',
      'Minor ENT procedures and post-op follow-up',
    ],
    elementorWidgetNote: 'Loop Grid Card / Compact Heading + Summary',
  },
  {
    id: 'general-medicine',
    number: '07',
    name: 'General & Internal Medicine',
    shortName: 'General Medicine',
    summary:
      'First-line adult consultations managing diabetes, hypertension, thyroid conditions, seasonal fevers, and ongoing chronic care.',
    availability: 'OPD Mon–Sat · Inpatient 24x7',
    locationFloor: 'Ground Floor · OPD Block',
    leadNote: 'Coordinated referrals across surgical & ICU teams',
    services: [
      'Hypertension, diabetes, and cholesterol management',
      'Acute viral, bacterial, and respiratory infections',
      'Preventive adult health checkups and evaluations',
      'Inpatient medical supervision and stabilization',
    ],
    elementorWidgetNote: 'Loop Grid Card / Compact Heading + Summary',
  },
  {
    id: 'nephrology-dialysis',
    number: '08',
    name: 'Nephrology & Dialysis Unit',
    shortName: 'Nephrology & Dialysis',
    summary:
      'Dedicated renal consultation and scheduled hemodialysis support supervised by trained clinical staff in a strict infection-control zone.',
    availability: 'Scheduled Shifts · Mon–Sun',
    locationFloor: 'Third Floor · Renal Care Zone',
    leadNote: 'Strict water purity and sterilized dialysis bays',
    services: [
      'Routine and maintenance hemodialysis sessions',
      'Chronic kidney disease monitoring and diet advice',
      'Acute renal injury stabilization with ICU team',
      'Vascular access care and routine lab panels',
    ],
    elementorWidgetNote: 'Loop Grid Card / Compact Heading + Summary',
  },
  {
    id: 'physiotherapy',
    number: '09',
    name: 'Physiotherapy & Rehabilitation',
    shortName: 'Physiotherapy',
    summary:
      'Structured mobility recovery, post-fracture rehabilitation, stroke recovery exercises, and targeted therapy for neck, knee, and back pain.',
    availability: 'Mon–Sat · 9:00 AM – 6:00 PM',
    locationFloor: 'Ground Floor · Rehab Wing',
    leadNote: 'Works hand-in-hand with Orthopedics & ICU recovery',
    services: [
      'Post-joint replacement and fracture mobilization',
      'Cervical and lumbar pain relief therapy',
      'Electrotherapy, ultrasound therapy, and guided rehab',
      'Senior balance, posture, and gait training',
    ],
    elementorWidgetNote: 'Loop Grid Card / Compact Heading + Summary',
  },
  {
    id: 'pharmacy-support',
    number: '10',
    name: 'In-House Pharmacy & Patient Support',
    shortName: 'Pharmacy',
    summary:
      'Convenient on-premises dispensing for emergency prescriptions, ICU consumables, and outpatient medication needs around the clock.',
    availability: 'Open 24x7',
    locationFloor: 'Ground Floor · Main Lobby',
    leadNote: 'Direct billing coordination for admitted families',
    services: [
      '24-hour emergency and inpatient drug supply',
      'Surgical consumables and orthopedic braces',
      'Prescription verification and dosage guidance',
      'Parking access for visiting patients and families',
    ],
    elementorWidgetNote: 'Loop Grid Card / Compact Heading + Summary',
  },
];

export const SPECIALTY_FILTERS: SpecialtyFilter[] = [
  'All',
  'Emergency & ICU',
  'Orthopedics',
  'Gynecology',
  'Pediatrics',
  'ENT & Medicine',
];

export const SPECIALISTS: Specialist[] = [
  {
    id: 'dr-rajiv-sharma',
    name: 'Dr. Rajiv Sharma',
    role: 'Head of Critical Care & Emergency',
    qualifications: 'MBBS, MD (Anesthesia & Critical Care)',
    departmentId: 'emergency-icu',
    departmentLabel: 'Emergency & ICU',
    specialtyGroup: 'Emergency & ICU',
    experience: '15+ years experience',
    opdSchedule: '24x7 On-Call · ICU Rounds 9:00 AM',
    languages: 'English, Hindi, Dogri',
    image: '/src/assets/images/doc_critical_care_1797975565226.jpg',
    imagePosition: 'object-[50%_18%]',
    initials: 'RS',
    featured: true,
    bio: 'Sample consultant profile — replace with verified hospital bio and registration number before WordPress launch.',
  },
  {
    id: 'dr-anjali-sharma',
    name: 'Dr. Anjali Sharma',
    role: 'Senior Consultant, Obstetrics & Gynecology',
    qualifications: 'MBBS, MS (OBG)',
    departmentId: 'gynecology',
    departmentLabel: 'Gynecology & Obstetrics',
    specialtyGroup: 'Gynecology',
    experience: '13+ years experience',
    opdSchedule: 'Mon–Sat · 10:00 AM – 2:30 PM',
    languages: 'English, Hindi, Dogri',
    image: '/src/assets/images/doc_gynecologist_1797975564961.jpg',
    imagePosition: 'object-[50%_15%]',
    initials: 'AS',
    featured: true,
    bio: 'Sample consultant profile — swap with client-supplied gynecology faculty credentials and real OPD slot times.',
  },
  {
    id: 'dr-karan-mahajan',
    name: 'Dr. Karan Mahajan',
    role: 'Senior Orthopedic & Trauma Surgeon',
    qualifications: 'MBBS, MS (Orthopedics)',
    departmentId: 'orthopedics',
    departmentLabel: 'Orthopedics',
    specialtyGroup: 'Orthopedics',
    experience: '14+ years experience',
    opdSchedule: 'Mon–Sat · 10:30 AM – 3:00 PM',
    languages: 'English, Hindi, Punjabi',
    image: '/src/assets/images/doc_ortho_surgeon_1797975564118.jpg',
    imagePosition: 'object-[50%_14%]',
    initials: 'KM',
    featured: true,
    bio: 'Sample consultant profile — update with actual orthopedic surgeon bio, fellowship details, and surgical hours.',
  },
  {
    id: 'dr-meera-koul',
    name: 'Dr. Meera Koul',
    role: 'Consultant Pediatrician',
    qualifications: 'MBBS, DCH (Pediatrics)',
    departmentId: 'pediatrics',
    departmentLabel: 'Pediatrics',
    specialtyGroup: 'Pediatrics',
    experience: '10+ years experience',
    opdSchedule: 'Mon–Sat · 9:30 AM – 1:30 PM',
    languages: 'English, Hindi, Kashmiri',
    image: '/src/assets/images/doc_pediatrician_female_1797985339050.jpg',
    imagePosition: 'object-[50%_16%]',
    initials: 'MK',
    featured: true,
    bio: 'Child health, immunization counseling, and newborn follow-up care. Sample profile for layout demonstration.',
  },
  {
    id: 'dr-sandeep-gupta',
    name: 'Dr. Sandeep Gupta',
    role: 'Consultant ENT Surgeon',
    qualifications: 'MBBS, MS (ENT)',
    departmentId: 'ent',
    departmentLabel: 'ENT',
    specialtyGroup: 'ENT & Medicine',
    experience: '11+ years experience',
    opdSchedule: 'Mon, Wed, Fri · 11:00 AM – 4:00 PM',
    languages: 'English, Hindi, Dogri',
    image: '/src/assets/images/doc_ent_male_1797985340071.jpg',
    imagePosition: 'object-[50%_15%]',
    initials: 'SG',
    featured: true,
    bio: 'Sinus, ear microscopy, allergy, and throat consultations. Sample profile for layout demonstration.',
  },
  {
    id: 'dr-arjun-singh',
    name: 'Dr. Arjun Singh',
    role: 'Internal Medicine & Dialysis Lead',
    qualifications: 'MBBS, MD (General Medicine)',
    departmentId: 'general-medicine',
    departmentLabel: 'General Medicine',
    specialtyGroup: 'ENT & Medicine',
    experience: '12+ years experience',
    opdSchedule: 'Mon–Sat · 10:00 AM – 2:00 PM · 5:00 PM – 7:00 PM',
    languages: 'English, Hindi, Dogri, Punjabi',
    image: '/src/assets/images/doc_internal_med_male_1797985340103.jpg',
    imagePosition: 'object-[50%_15%]',
    initials: 'AS',
    featured: true,
    bio: 'Chronic disease management, fever clinic, and dialysis unit supervision. Sample profile for layout demonstration.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    headline: 'Stabilized within minutes when we needed help',
    quote:
      'We brought my father straight from Satwari late at night after a severe fall. The emergency team kept us informed clearly at every step and arranged his fracture review the very next morning.',
    patientName: 'Suresh Dogra',
    department: 'Emergency & Orthopedics',
    visitContext: 'Sample review — replace with verified Google Review',
    timeframe: 'Karan Bagh, Jammu',
    avatar: '/src/assets/images/patient_suresh_portrait_1797986059609.jpg',
  },
  {
    id: 'rev-2',
    headline: 'Calm, reassuring maternity care from day one',
    quote:
      'From routine checkups and ultrasound scans to delivery day, the maternity nurses and doctors stayed warm and attentive. Being right on Airport Road made it easy for our family to visit.',
    patientName: 'Priya Choudhary',
    department: 'Obstetrics & Gynecology',
    visitContext: 'Sample review — replace with verified Google Review',
    timeframe: 'Gadigarh, Jammu',
    avatar: '/src/assets/images/patient_priya_portrait_1797986060702.jpg',
  },
  {
    id: 'rev-3',
    headline: 'Clean wards and honest communication',
    quote:
      'Responsive ICU nursing and clear updates about recovery timelines. We did not have to run outside for blood tests or medicines because diagnostics and pharmacy were right on the ground floor.',
    patientName: 'Harpreet Kaur',
    department: 'ICU & Diagnostics',
    visitContext: 'Sample review — replace with verified Google Review',
    timeframe: 'R.S. Pura Road, Jammu',
    avatar: '/src/assets/images/patient_harpreet_portrait_1797986059634.jpg',
  },
  {
    id: 'rev-4',
    headline: 'Fast pediatric attention without the stress',
    quote:
      'Our son had a high fever late in the evening. The duty doctor checked him patiently, explained every medicine carefully, and the follow-up consultation put our whole family at ease.',
    patientName: 'Vikram Jamwal',
    department: 'Pediatrics & OPD',
    visitContext: 'Sample review — replace with verified Google Review',
    timeframe: 'Satwari, Jammu',
    avatar: '/src/assets/images/patient_vikram_portrait_1797986060525.jpg',
  },
  {
    id: 'rev-5',
    headline: 'Everything under one roof for elderly parents',
    quote:
      'My mother visits for regular checkups and lab panels. Having caring staff, elevator access across floors, and on-site diagnostics makes every hospital visit smooth and dignified.',
    patientName: 'Sunita Mahajan',
    department: 'General Medicine',
    visitContext: 'Sample review — replace with verified Google Review',
    timeframe: 'Model Town, Jammu',
    avatar: '/src/assets/images/patient_sunita_portrait_1797986061994.jpg',
  },
];

export const COLOR_TOKENS = [
  {
    name: 'Clinical Deep Teal',
    cssVar: '--primary',
    hex: '#0F5C63',
    usage: 'Primary CTAs, active tabs, icons, focus rings',
  },
  {
    name: 'Deep Teal Hover',
    cssVar: '--primary-hover',
    hex: '#0B464C',
    usage: 'Hover & active state for primary buttons',
  },
  {
    name: 'Seafoam Soft Tint',
    cssVar: '--primary-soft',
    hex: '#E8F3F3',
    usage: 'Quiet highlights, monogram tiles, active rows',
  },
  {
    name: 'Pure Canvas White',
    cssVar: '--background',
    hex: '#FFFFFF',
    usage: 'Primary background (60% viewport share)',
  },
  {
    name: 'Clinical Mist Surface',
    cssVar: '--surface-alt',
    hex: '#F4F8F8',
    usage: 'Alternating band background & form surface',
  },
  {
    name: 'Hairline Slate Border',
    cssVar: '--border',
    hex: '#DCE6E6',
    usage: '1px section & card dividers (single depth)',
  },
  {
    name: 'Ink Charcoal',
    cssVar: '--foreground',
    hex: '#0F2429',
    usage: 'Display headings and primary body copy',
  },
  {
    name: 'Muted Clinical Slate',
    cssVar: '--muted-foreground',
    hex: '#4B6368',
    usage: 'Secondary prose, metadata, captions',
  },
  {
    name: 'Emergency Crimson',
    cssVar: '--emergency',
    hex: '#B42318',
    usage: '24x7 emergency phone action only',
  },
];

export interface MegaMenuColumn {
  heading: string;
  links: {
    label: string;
    description?: string;
    href: string;
    departmentId?: string;
    plannedPage?: boolean;
  }[];
}

export interface MegaMenuItem {
  id: string;
  label: string;
  href?: string;
  columns?: MegaMenuColumn[];
  featuredCard?: {
    kicker: string;
    title: string;
    summary: string;
    ctaLabel: string;
    href: string;
    isEmergency?: boolean;
  };
}

export const HERO_HIGHLIGHTS = [
  {
    title: '24×7 Emergency & ICU',
    subtitle: 'Trauma bay & critical care monitoring',
    icon: 'siren' as const,
  },
  {
    title: '10+ Clinical Specialties',
    subtitle: 'Orthopedics, OBG, Pediatrics & ENT',
    icon: 'stethoscope' as const,
  },
  {
    title: 'In-House Diagnostics',
    subtitle: 'Ultrasonography & clinical lab',
    icon: 'activity' as const,
  },
  {
    title: 'On-Site Pharmacy & Parking',
    subtitle: '800 m from Jammu Airport',
    icon: 'building' as const,
  },
];

export const HERO_TRUST_STRIP = [
  { value: '24×7', label: 'Emergency & Trauma', icon: 'clock' as const },
  { value: '10+', label: 'Specialty Departments', icon: 'layers' as const },
  { value: '800 m', label: 'From Jammu Airport', icon: 'mappin' as const },
  { value: 'ICU', label: 'Critical Care Suite', icon: 'heart' as const },
  { value: 'In-House', label: 'Ultrasound & Lab', icon: 'scan' as const },
  { value: 'Mon–Sun', label: 'Open Every Day', icon: 'shield' as const },
];

/**
 * Full 28-page WordPress / Elementor Pro site architecture showcased via Mega Menus.
 * Active on-page targets jump/open drawers directly; future subpages open a clear preview toast.
 */
export const MEGA_MENU_ITEMS: MegaMenuItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '#top',
  },
  {
    id: 'about',
    label: 'About',
    columns: [
      {
        heading: 'Our Hospital',
        links: [
          { label: 'About National Hospital', description: 'Our story & care values', href: '#about' },
          { label: 'How a Visit Works', description: '5-step patient journey', href: '#patient-journey' },
          { label: 'Patient Reviews', description: 'Stories from local families', href: '#reviews' },
          { label: 'Our Specialists', description: 'Meet our medical team', href: '#doctors' },
        ],
      },
      {
        heading: 'Location & Contact',
        links: [
          { label: 'Airport Road Campus', description: '800 m from Jammu Airport', href: '#footer-map' },
          { label: '24×7 Emergency Desk', description: 'Direct helpline & intake', href: '#contact' },
          { label: 'Request Appointment', description: 'Online OPD slot request', href: '#book-appointment' },
          { label: 'Explore All Wings', description: 'Browse departments visually', href: '#departments' },
        ],
      },
    ],
    featuredCard: {
      kicker: 'Karan Bagh, Airport Road',
      title: 'Care for Jammu Families, Day & Night',
      summary: 'Easy access off Satwari–R.S. Pura Road near St. Peter’s School with parking and ambulance bay.',
      ctaLabel: 'Get Directions',
      href: '#footer-map',
    },
  },
  {
    id: 'departments',
    label: 'Departments',
    columns: [
      {
        heading: 'Critical & Surgical Care',
        links: [
          { label: 'Emergency & Trauma', description: 'Rapid triage & ambulance bay', href: '#departments', departmentId: 'emergency-icu' },
          { label: 'Intensive Care Unit (ICU)', description: 'Continuously monitored beds', href: '#departments', departmentId: 'emergency-icu' },
          { label: 'Orthopedics & Spine', description: 'Fractures, joints & spine care', href: '#departments', departmentId: 'orthopedics' },
          { label: 'Obstetrics & Gynecology', description: 'Maternity & women’s health', href: '#departments', departmentId: 'gynecology' },
        ],
      },
      {
        heading: 'Outpatient Specialties',
        links: [
          { label: 'Pediatrics & Child Care', description: 'Babies, children & vaccines', href: '#departments', departmentId: 'pediatrics' },
          { label: 'ENT (Ear, Nose & Throat)', description: 'Sinus, ear & throat care', href: '#departments', departmentId: 'ent' },
          { label: 'General Medicine', description: 'Fever, diabetes & BP care', href: '#departments', departmentId: 'general-medicine' },
          { label: 'Nephrology & Dialysis', description: 'Kidney care & dialysis bays', href: '#departments', departmentId: 'nephrology-dialysis' },
        ],
      },
      {
        heading: 'Diagnostics & Recovery',
        links: [
          { label: 'Ultrasound & Lab', description: 'In-house scans & blood tests', href: '#departments', departmentId: 'diagnostics' },
          { label: 'Physiotherapy & Rehab', description: 'Mobility & post-op recovery', href: '#departments', departmentId: 'physiotherapy' },
          { label: 'In-House Pharmacy', description: 'Emergency & OPD medicines', href: '#departments', departmentId: 'pharmacy-support' },
        ],
      },
    ],
    featuredCard: {
      kicker: 'Immediate Care',
      title: 'Emergency & Trauma Bay',
      summary: 'Direct ground-floor entry for accidents, sudden pain, breathing distress, and critical stabilization.',
      ctaLabel: 'Call +91 94192 49455',
      href: HOSPITAL_INFO.primaryPhoneHref,
      isEmergency: true,
    },
  },
  {
    id: 'patient-care',
    label: 'Patient Care',
    columns: [
      {
        heading: 'Plan Your Visit',
        links: [
          { label: 'Book OPD Appointment', description: 'Choose your preferred slot', href: '#book-appointment' },
          { label: 'How Your Visit Works', description: 'Check-in to recovery guide', href: '#patient-journey' },
          { label: 'Find a Specialist', description: 'Browse doctors & timings', href: '#doctors' },
          { label: 'Emergency Helpline', description: 'Call directly anytime', href: '#contact' },
        ],
      },
      {
        heading: 'Support & Guidance',
        links: [
          { label: 'Inside Our Care Spaces', description: 'Photos of clinical wings', href: '#departments' },
          { label: 'Diagnostics & Pharmacy', description: 'Lab, scans & medicines', href: '#departments', departmentId: 'diagnostics' },
          { label: 'What Patients Say', description: 'Local family experiences', href: '#reviews' },
          { label: 'Directions & Map', description: 'Find us near the airport', href: '#footer-map' },
        ],
      },
    ],
    featuredCard: {
      kicker: 'Skip the Wait',
      title: 'Request an OPD Slot Online',
      summary: 'Pick your department and preferred time window. Our reception desk calls to confirm.',
      ctaLabel: 'Book Appointment',
      href: '#book-appointment',
    },
  },
  {
    id: 'doctors',
    label: 'Doctors',
    href: '#doctors',
  },
  {
    id: 'reviews',
    label: 'Reviews',
    href: '#reviews',
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '#footer-map',
  },
];

export const SOCIAL_LINKS = {
  whatsapp: 'https://wa.me/919419249455?text=Hello%20National%20Hospital%20Jammu%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.',
  facebook: 'https://www.facebook.com/mynationalhospitaljammu/',
  instagram: 'https://www.instagram.com/reel/DSwudDRD5Je/',
  googleMaps: HOSPITAL_INFO.googleMapsUrl,
};

export const ELEMENTOR_SECTION_SPECS: ElementorSectionSpec[] = [
  {
    id: 'header',
    index: '00',
    title: 'Two-Tier Header + Mega Menu (Theme Builder)',
    containerSpec: 'Tier 1: Full Width #0F5C63 (Identity & Contacts) · Tier 2: Sticky White Mega Menu Bar',
    layoutRatio: 'Top: Logo+Location | Phones+Email+24x7 · Menu: 7 Links + Mega Panels | 2 CTAs',
    widgets: ['Site Logo / Heading', 'Icon List (inline)', 'Elementor Pro Mega Menu (25+ pages)', 'Button x2'],
    paddingDesktop: 'Tier 1: 12px 24px · Tier 2: 0px 24px (56px height)',
    paddingMobile: '10px 16px + Accordion Drawer',
    notes: 'Set Sticky: Top ONLY on Tier 2 (the white menu strip) so the top teal details strip scrolls out cleanly, keeping sticky mobile height well under 15%. Build dropdowns with Elementor Pro Menu widget → Dropdown Content.',
  },
  {
    id: 'hero',
    index: '01',
    title: 'Panoramic Hero + Overlapping 6-Item Strip',
    containerSpec: 'Full Width Split Blend → Overlapping Boxed 1200px Trust Bar (-mt)',
    layoutRatio: '52% Copy + 2×2 Highlights / 48% Soft-Faded Photo · Below: 6-Col Strip',
    widgets: ['Heading (H1)', 'Text Editor', 'Icon Box x4 (2×2)', 'Button x2', 'Image + CSS mask', 'Icon Box x6'],
    paddingDesktop: '56px 24px 72px',
    paddingMobile: '36px 16px 40px',
    notes: 'Apply a white-to-transparent linear gradient overlay on the left edge of the hero image container. Pull the 6-item white bar upward with `-44px` top margin and soft shadow.',
  },
  {
    id: 'departments',
    index: '02',
    title: 'Departments & Facilities Grid',
    containerSpec: 'Boxed 1200px · Grid / Nested Flexbox · Background #F4F8F8',
    layoutRatio: 'Bento Top (7/5 cols) + Diagnostics Split + 3×2 Specialty Grid',
    widgets: ['Heading (H2)', 'Image Box (ICU & USG)', 'Call to Action / Cards', 'Off-Canvas (optional details)'],
    paddingDesktop: '88px 24px',
    paddingMobile: '56px 16px',
    notes: 'Swap card detail drawer with Elementor Pro Off-Canvas widget or link each card to its dedicated department subpage from the 25+ page sitemap.',
  },
  {
    id: 'doctors',
    index: '03',
    title: 'Specialists Directory & Roster',
    containerSpec: 'Boxed 1200px · Flexbox Column · Background #FFFFFF',
    layoutRatio: 'Filter Bar → 3-Column Lead Grid → Clean Roster List',
    widgets: ['Nested Tabs (Filter)', 'Loop Grid (Doctors CPT)', 'Image (4:3 top-cropped)', 'Button'],
    paddingDesktop: '88px 24px',
    paddingMobile: '56px 16px',
    notes: 'Create a lightweight "Doctors" Custom Post Type via ACF/JetEngine and bind to Elementor Pro Loop Grid for easy hospital staff updates.',
  },
  {
    id: 'reviews',
    index: '04',
    title: 'Patient Testimonials & Trust',
    containerSpec: 'Boxed 1200px · 3-Column Equal Grid · Background #F4F8F8',
    layoutRatio: '33.3% / 33.3% / 33.3% (1 col mobile)',
    widgets: ['Heading (H2)', 'Text Editor / Blockquote', 'Trustindex Google Reviews shortcode'],
    paddingDesktop: '88px 24px',
    paddingMobile: '56px 16px',
    notes: 'Replace sample pitch reviews with live verified Google Reviews pulled from the hospital Business Profile.',
  },
  {
    id: 'book-appointment',
    index: '05',
    title: 'Appointment Request Section',
    containerSpec: 'Boxed 1200px · Flexbox Row (42% / 58%) · Background #FFFFFF',
    layoutRatio: 'Info Column | Validated Booking Form Card',
    widgets: ['Heading', 'Icon List (Hours/Phone)', 'Elementor Pro Form Widget'],
    paddingDesktop: '88px 24px',
    paddingMobile: '56px 16px',
    notes: 'Configure Pro Form Actions After Submit: Email to info@nationalhospitaljk.com, Webhook/Google Sheet backup, and inline confirmation.',
  },
  {
    id: 'emergency-banner',
    index: '06',
    title: '24x7 Emergency Callout Band',
    containerSpec: 'Boxed 1200px · Deep Teal #0F5C63 Banner · Background #F4F8F8',
    layoutRatio: '60% Emergency Message / 40% Direct Call Buttons',
    widgets: ['Callout Container (#0F5C63)', 'Heading', 'Button x2 (tel:)'],
    paddingDesktop: '48px 24px',
    paddingMobile: '36px 16px',
    notes: 'High-contrast pre-footer emergency strip giving mobile and desktop visitors instant access before entering the directory footer.',
  },
  {
    id: 'footer',
    index: '07',
    title: '4-Col Directory Footer + Embedded Map (Theme Builder)',
    containerSpec: 'Full Width #0C2329 → Boxed 1200px (4 Cols) + Full-Width Map Card + Legal Bar',
    layoutRatio: '26% Brand+Social | 26% Departments | 22% Quick Links | 26% Contact Info',
    widgets: ['Image/Logo Box', 'Social Icons', 'Icon List x2 (Chevrons)', 'Icon List (Contact)', 'Google Maps Widget'],
    paddingDesktop: '68px 24px 28px',
    paddingMobile: '48px 16px 24px',
    notes: 'In Elementor Pro, embed the native Google Maps widget inside the rounded container below the 4 columns, and position an absolute white address card at top-left.',
  },
  {
    id: 'floating-actions',
    index: '08',
    title: 'Floating Quick-Action Rail (Site-Wide Popup / Custom HTML)',
    containerSpec: 'Fixed Bottom-Right · Vertical Flex Column · 8px Gap',
    layoutRatio: '5 Circular Action Buttons (WhatsApp, Call, Instagram, Facebook, Maps)',
    widgets: ['Floating Elements (Elementor Pro) or Fixed Container in Footer Template'],
    paddingDesktop: 'Bottom 20px, Right 16px',
    paddingMobile: 'Bottom 14px, Right 12px (40px buttons)',
    notes: 'Use Elementor Pro Floating Buttons / Fixed Container z-index 40 inside the Footer template so it appears globally across all 25+ pages.',
  },
];

export const ELEMENTOR_CSS_SNIPPET = `/* Paste into Elementor Pro → Site Settings → Custom CSS */
:root {
  --nh-teal: #0F5C63;
  --nh-teal-dark: #0B464C;
  --nh-teal-soft: #E8F3F3;
  --nh-canvas: #FFFFFF;
  --nh-surface-alt: #F4F8F8;
  --nh-border: #DCE6E6;
  --nh-ink: #0F2429;
  --nh-ink-muted: #4B6368;
  --nh-footer-bg: #0C2329;
  --nh-emergency: #B42318;
  --nh-container: 1200px;
}

body {
  font-family: "DM Sans", system-ui, sans-serif;
  color: var(--nh-ink);
  background-color: var(--nh-canvas);
}

h1, h2, h3, h4, .nh-display {
  font-family: "Plus Jakarta Sans", system-ui, sans-serif;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.nh-tabular {
  font-variant-numeric: tabular-nums;
}

.nh-hero-photo-fade {
  background: linear-gradient(90deg, #FFFFFF 0%, rgba(255,255,255,0.88) 18%, rgba(255,255,255,0) 52%);
}

.nh-card {
  border: 1px solid var(--nh-border);
  border-radius: 6px;
  background-color: var(--nh-canvas);
  transition: border-color 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.nh-card:hover {
  border-color: var(--nh-teal);
}

@media (prefers-reduced-motion: reduce) {
  * { transition-duration: 0.01ms !important; }
}`;
