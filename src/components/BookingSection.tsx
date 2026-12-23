import { FormEvent, useEffect, useState } from 'react';
import { Check, Clock, Copy, Mail, Phone, Trash2 } from 'lucide-react';
import {
  AppointmentRequest,
  DEPARTMENTS,
  HOSPITAL_INFO,
  SPECIALISTS,
} from '../data/hospitalData';
import Reveal from './Reveal';

interface BookingSectionProps {
  selectedDepartment: string;
  selectedDoctor: string;
  onSelectionChange: (department: string, doctor: string) => void;
}

const STORAGE_KEY = 'nh_jammu_demo_appointments_v1';

const TIME_SLOTS = [
  'Morning (9:00 AM – 12:00 PM)',
  'Midday (12:00 PM – 3:00 PM)',
  'Evening (4:00 PM – 7:00 PM)',
];

function getTomorrowIso(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}

export default function BookingSection({
  selectedDepartment,
  selectedDoctor,
  onSelectionChange,
}: BookingSectionProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(
    selectedDepartment || DEPARTMENTS[1].shortName
  );
  const [doctor, setDoctor] = useState(selectedDoctor || 'Any Available Specialist');
  const [preferredDate, setPreferredDate] = useState(getTomorrowIso());
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [latestConfirmation, setLatestConfirmation] =
    useState<AppointmentRequest | null>(null);
  const [savedRequests, setSavedRequests] = useState<AppointmentRequest[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AppointmentRequest[]) : [];
    } catch {
      return [];
    }
  });
  const [showHistory, setShowHistory] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    if (selectedDepartment) {
      setDepartment(selectedDepartment);
      setLatestConfirmation(null);
    }
  }, [selectedDepartment]);

  useEffect(() => {
    if (selectedDoctor) {
      setDoctor(selectedDoctor);
      setLatestConfirmation(null);
    }
  }, [selectedDoctor]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(HOSPITAL_INFO.primaryPhone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanedName = patientName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanedName.length < 2) {
      setErrorMsg('Please enter the patient’s full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number so the desk can confirm.');
      return;
    }
    if (!department) {
      setErrorMsg('Please select a department.');
      return;
    }
    if (!preferredDate) {
      setErrorMsg('Please choose a preferred date.');
      return;
    }

    setErrorMsg('');

    const referenceSuffix = String(Math.floor(1000 + Math.random() * 9000));
    const newRequest: AppointmentRequest = {
      id: `NH-${referenceSuffix}`,
      patientName: cleanedName,
      phone: phone.trim(),
      department,
      doctor,
      preferredDate,
      timeSlot,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updated = [newRequest, ...savedRequests].slice(0, 6);
    setSavedRequests(updated);
    setLatestConfirmation(newRequest);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setPatientName('');
    setPhone('');
    setNotes('');
  };

  const handleResetConfirmation = () => {
    setLatestConfirmation(null);
    onSelectionChange('', '');
  };

  const handleClearHistory = () => {
    setSavedRequests([]);
    setShowHistory(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="book-appointment"
      data-elementor-section="05 · Appointment Request · Boxed 1200px · Row 42/58"
      className="w-full bg-[#F4F8F8] bg-clinical-dots py-16 sm:py-20 lg:py-24 border-t border-[#DCE6E6] scroll-mt-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Appointment Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0F2429] text-balance leading-[1.15]">
                Request an Appointment
              </h2>
              <span
                aria-hidden="true"
                className="mt-3 block h-[3px] w-11 rounded-full bg-[#0F5C63]"
              />
              <p className="mt-4 text-[15px] leading-relaxed text-[#4B6368]">
                Submit your preferred department and time window. Our reception desk confirms your consultation slot by phone.
              </p>
            </div>

            <div className="divide-y divide-[#DCE6E6] border-y border-[#DCE6E6]">
              <div className="py-4 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Phone
                    className="h-4 w-4 text-[#0F5C63] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#4B6368]">
                      24x7 Helpline & Emergency
                    </p>
                    <a
                      href={HOSPITAL_INFO.primaryPhoneHref}
                      className="mt-0.5 block font-display text-base font-semibold text-[#0F2429] hover:text-[#0F5C63] tabular-nums"
                    >
                      {HOSPITAL_INFO.primaryPhone}
                    </a>
                    <a
                      href={HOSPITAL_INFO.landlinePhoneHref}
                      className="block text-sm text-[#4B6368] hover:text-[#0F5C63] tabular-nums"
                    >
                      {HOSPITAL_INFO.landlinePhone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1 rounded border border-[#DCE6E6] px-2.5 py-1 text-xs font-medium text-[#4B6368] hover:text-[#0F2429] hover:border-[#0F5C63] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0F5C63]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Clock
                  className="h-4 w-4 text-[#0F5C63] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#4B6368]">
                    OPD & Emergency Timings
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#0F2429]">
                    Emergency, ICU & Pharmacy: Open 24 hours
                  </p>
                  <p className="text-sm text-[#4B6368]">
                    Specialist OPD: Monday–Saturday, 9:00 AM – 7:00 PM
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Mail
                  className="h-4 w-4 text-[#0F5C63] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#4B6368]">
                    Email Inquiries
                  </p>
                  <a
                    href={`mailto:${HOSPITAL_INFO.email}`}
                    className="mt-0.5 block text-sm font-medium text-[#0F2429] hover:text-[#0F5C63]"
                  >
                    {HOSPITAL_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-md bg-[#FEF3F2] border border-[#F5C6C3] p-4">
              <p className="text-sm font-semibold text-[#B42318]">
                Medical emergency? Do not wait for a callback.
              </p>
              <p className="mt-1 text-sm text-[#4B6368]">
                Walk straight into our Ground Floor Emergency Bay on Airport Road or call{' '}
                <a
                  href={HOSPITAL_INFO.primaryPhoneHref}
                  className="font-medium text-[#0F2429] underline underline-offset-2 tabular-nums"
                >
                  {HOSPITAL_INFO.primaryPhone}
                </a>
                .
              </p>
            </div>
          </div>

          {/* Right Column: Validated Booking Form */}
          <Reveal delayMs={80} className="lg:col-span-7 rounded-xl border border-[#DCE6E6] bg-white p-5 sm:p-8 shadow-clinical-md">
            {latestConfirmation ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0F5C63] text-white">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0F2429]">
                      Request Received
                    </h3>
                    <p className="mt-1 text-sm text-[#4B6368]">
                      Thank you. This preview saves your request in your browser—for a real booking, please call our reception desk.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-[#DCE6E6] rounded-md border border-[#DCE6E6] bg-white text-sm">
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-[#4B6368]">Reference ID</dt>
                    <dd className="font-mono font-medium text-[#0F5C63] tabular-nums">
                      {latestConfirmation.id}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-[#4B6368]">Patient</dt>
                    <dd className="font-medium text-[#0F2429]">
                      {latestConfirmation.patientName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-[#4B6368]">Phone</dt>
                    <dd className="font-medium text-[#0F2429] tabular-nums">
                      {latestConfirmation.phone}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-[#4B6368]">Department</dt>
                    <dd className="font-medium text-[#0F2429] text-right">
                      {latestConfirmation.department}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-[#4B6368]">Doctor</dt>
                    <dd className="font-medium text-[#0F2429] text-right">
                      {latestConfirmation.doctor}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-[#4B6368]">Preferred Slot</dt>
                    <dd className="font-medium text-[#0F2429] text-right tabular-nums">
                      {latestConfirmation.preferredDate} · {latestConfirmation.timeSlot}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleResetConfirmation}
                    className="rounded-md bg-[#0F5C63] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B464C] transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowHistory((prev) => !prev)}
                    className="rounded-md border border-[#DCE6E6] bg-white px-4 py-2.5 text-sm font-medium text-[#0F2429] hover:border-[#0F5C63] transition-colors cursor-pointer"
                  >
                    {showHistory
                      ? 'Hide Demo Requests'
                      : `View Demo Requests (${savedRequests.length})`}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#DCE6E6] pb-4">
                  <h3 className="font-display text-lg font-semibold text-[#0F2429]">
                    Appointment Details
                  </h3>
                  <span className="text-xs text-[#4B6368]">
                    Our desk calls to confirm
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-medium text-[#0F2429] mb-1.5"
                    >
                      Patient Full Name
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="e.g. Rajesh Verma"
                      required
                      className="w-full rounded-md border border-[#DCE6E6] bg-white px-3.5 py-2.5 text-sm text-[#0F2429] placeholder:text-[#7D9297] focus:border-[#0F5C63] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-medium text-[#0F2429] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      required
                      className="w-full rounded-md border border-[#DCE6E6] bg-white px-3.5 py-2.5 text-sm text-[#0F2429] placeholder:text-[#7D9297] focus:border-[#0F5C63] focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-department"
                      className="block text-sm font-medium text-[#0F2429] mb-1.5"
                    >
                      Department
                    </label>
                    <select
                      id="booking-department"
                      value={department}
                      onChange={(e) => {
                        setDepartment(e.target.value);
                        onSelectionChange(e.target.value, doctor);
                      }}
                      className="w-full rounded-md border border-[#DCE6E6] bg-white px-3.5 py-2.5 text-sm text-[#0F2429] focus:border-[#0F5C63] focus:outline-none"
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.shortName}>
                          {dept.shortName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="booking-doctor"
                      className="block text-sm font-medium text-[#0F2429] mb-1.5"
                    >
                      Preferred Specialist
                    </label>
                    <select
                      id="booking-doctor"
                      value={doctor}
                      onChange={(e) => setDoctor(e.target.value)}
                      className="w-full rounded-md border border-[#DCE6E6] bg-white px-3.5 py-2.5 text-sm text-[#0F2429] focus:border-[#0F5C63] focus:outline-none"
                    >
                      <option value="Any Available Specialist">
                        Any Available Specialist
                      </option>
                      {SPECIALISTS.map((spec) => (
                        <option key={spec.id} value={spec.name}>
                          {spec.name} ({spec.departmentLabel})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-medium text-[#0F2429] mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      required
                      className="w-full rounded-md border border-[#DCE6E6] bg-white px-3.5 py-2.5 text-sm text-[#0F2429] focus:border-[#0F5C63] focus:outline-none tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-slot"
                      className="block text-sm font-medium text-[#0F2429] mb-1.5"
                    >
                      Time Preference
                    </label>
                    <select
                      id="booking-slot"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full rounded-md border border-[#DCE6E6] bg-white px-3.5 py-2.5 text-sm text-[#0F2429] focus:border-[#0F5C63] focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-medium text-[#0F2429] mb-1.5"
                  >
                    Reason for Visit (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly describe symptoms, follow-up need, or scan request..."
                    className="w-full rounded-md border border-[#DCE6E6] bg-white px-3.5 py-2.5 text-sm text-[#0F2429] placeholder:text-[#7D9297] focus:border-[#0F5C63] focus:outline-none resize-none"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-md border border-[#F5C6C3] bg-[#FEF3F2] px-3.5 py-2.5 text-sm font-medium text-[#B42318]"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-md bg-[#0F5C63] px-6 py-3 text-sm font-medium text-white hover:bg-[#0B464C] transition-colors cursor-pointer"
                  >
                    Submit Appointment Request
                  </button>
                  {savedRequests.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowHistory((prev) => !prev)}
                      className="text-xs font-medium text-[#4B6368] underline underline-offset-4 hover:text-[#0F5C63] cursor-pointer"
                    >
                      {showHistory
                        ? 'Hide saved demo requests'
                        : `Recent demo requests (${savedRequests.length})`}
                    </button>
                  )}
                </div>
              </form>
            )}

            {/* Local Demo History */}
            {showHistory && savedRequests.length > 0 && (
              <div className="mt-6 border-t border-[#DCE6E6] pt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-[#0F2429]">
                    Saved locally in this browser
                  </h4>
                  <button
                    type="button"
                    onClick={handleClearHistory}
                    className="inline-flex items-center gap-1 text-xs text-[#B42318] hover:underline cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear list</span>
                  </button>
                </div>
                <div className="divide-y divide-[#DCE6E6] rounded-md border border-[#DCE6E6] bg-white">
                  {savedRequests.map((req) => (
                    <div
                      key={req.id}
                      className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
                    >
                      <div>
                        <span className="font-mono text-[#0F5C63] font-medium mr-2 tabular-nums">
                          {req.id}
                        </span>
                        <span className="font-medium text-[#0F2429]">
                          {req.patientName}
                        </span>
                        <span className="text-[#4B6368]">
                          {' '}
                          · {req.department}
                        </span>
                      </div>
                      <span className="text-[#4B6368] tabular-nums">
                        {req.preferredDate}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
