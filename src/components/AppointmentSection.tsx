import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Copy, Check, Loader2, ArrowRight } from 'lucide-react';
import { CARE_SERVICES, CLINIC_LOCATIONS, PHYSICIANS } from '../data/healthcareData';

export interface BookingPrefill {
  service?: string;
  clinic?: string;
  physician?: string;
  timestamp: number;
}

interface AppointmentSectionProps {
  prefill: BookingPrefill | null;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
}

interface PreparedInquiry {
  fullName: string;
  email: string;
  phone: string;
  clinic: string;
  service: string;
  physician: string;
  visitMode: 'In-Person Visit' | 'Video Telehealth';
  preferredDate: string;
  timeWindow: string;
  notes: string;
}

const TIME_WINDOWS = [
  'Morning (8:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Late Afternoon (4:00 PM – 6:30 PM)',
];

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toISOString().split('T')[0];
}

export function AppointmentSection({ prefill }: AppointmentSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [clinic, setClinic] = useState(CLINIC_LOCATIONS[0].name);
  const [service, setService] = useState(CARE_SERVICES[0].title);
  const [physician, setPhysician] = useState('First Available Clinician');
  const [visitMode, setVisitMode] = useState<'In-Person Visit' | 'Video Telehealth'>(
    'In-Person Visit',
  );
  const [preferredDate, setPreferredDate] = useState(getDefaultDate);
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [prepared, setPrepared] = useState<PreparedInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setPrepared(null);
    if (prefill.clinic) {
      const matchedClinic = CLINIC_LOCATIONS.find((c) => c.name === prefill.clinic);
      if (matchedClinic) setClinic(matchedClinic.name);
    }
    if (prefill.service) {
      const matchedService = CARE_SERVICES.find(
        (s) => s.title === prefill.service || s.category === prefill.service,
      );
      if (matchedService) setService(matchedService.title);
    }
    if (prefill.physician) {
      setPhysician(prefill.physician);
    }
  }, [prefill]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter the patient’s full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address for follow-up.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Enter a 10-digit phone number for scheduling callback.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Select a preferred appointment date.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setCopied(false);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setPrepared({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        clinic,
        service,
        physician,
        visitMode,
        preferredDate,
        timeWindow,
        notes: notes.trim(),
      });
    }, 250);
  };

  const handleCopySummary = async () => {
    if (!prepared) return;
    const summaryText = [
      `Alderwood Health — Appointment Inquiry Summary`,
      `Patient: ${prepared.fullName}`,
      `Email: ${prepared.email}`,
      `Phone: ${prepared.phone}`,
      `Clinic: ${prepared.clinic}`,
      `Service: ${prepared.service}`,
      `Clinician: ${prepared.physician}`,
      `Visit Format: ${prepared.visitMode}`,
      `Preferred Window: ${prepared.preferredDate} · ${prepared.timeWindow}`,
      prepared.notes ? `Notes: ${prepared.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setPrepared(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setErrors({});
    setCopied(false);
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 border-t border-[#E4EBEF] bg-white scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 space-y-14">
        {/* Final CTA Banner */}
        <div className="bg-[#E9F5F0] border border-[#279B78]/20 rounded-xl p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#279B78] mb-2">
              Take the Next Step With Confidence
            </p>
            <h2 className="text-2xl lg:text-3xl font-bold text-[#123B5D] tracking-tight [text-wrap:balance]">
              Your health deserves unhurried attention and clear answers.
            </h2>
            <p className="mt-2 text-sm text-[#26343D] leading-relaxed">
              Share your preferred visit window below to organize your appointment request, or call
              our care team directly for friendly help choosing the right clinician.
            </p>
          </div>

          <a
            href="#book"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>Book an Appointment</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Appointment Inquiry & Contact Form */}
        <div id="book" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start scroll-mt-24">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#279B78] tracking-wide mb-2.5">
              Appointment Request &amp; Contact
            </p>
            <h3 className="text-2xl lg:text-3xl font-bold text-[#123B5D] tracking-tight [text-wrap:balance]">
              Prepare your appointment preferences.
            </h3>
            <p className="mt-4 text-sm lg:text-base text-[#667781] leading-relaxed">
              This interactive form validates your visit details locally and prepares a clean
              scheduling summary. Live EHR booking requires a backend clinic connection.
            </p>

            <div className="mt-8 pt-7 border-t border-[#E4EBEF] space-y-5 text-sm">
              <div>
                <p className="font-medium text-[#123B5D]">Emergency Medical Guidance</p>
                <p className="mt-1 text-[#667781] leading-relaxed">
                  For chest pain, severe shortness of breath, or urgent emergencies, please call 911
                  or visit your nearest emergency department immediately.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-xl bg-[#FAFCFB] border border-[#E4EBEF]">
                  <p className="text-xs text-[#667781]">Scheduling Desk</p>
                  <a
                    href="tel:5035550140"
                    className="mt-1 block text-sm font-bold text-[#123B5D] hover:text-[#1976B9] tabular-nums"
                  >
                    (503) 555-0140
                  </a>
                </div>
                <div className="p-4 rounded-xl bg-[#E9F5F0] border border-[#279B78]/20">
                  <p className="text-xs text-[#26343D]">24/7 Nurse Triage</p>
                  <a
                    href="tel:5035550194"
                    className="mt-1 block text-sm font-bold text-[#123B5D] hover:text-[#1976B9] tabular-nums"
                  >
                    (503) 555-0194
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {prepared ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#FAFCFB] border border-[#279B78]/35 rounded-xl p-7 lg:p-9"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#279B78] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#279B78]">
                      Frontend Demonstration · Inquiry Summary Prepared
                    </p>
                    <h4 className="mt-1 text-2xl font-bold text-[#123B5D]">
                      Visit preferences ready for {prepared.fullName}
                    </h4>
                    <p className="mt-2 text-sm text-[#667781] leading-relaxed">
                      Your inputs have been validated locally. Because this frontend showcase is not
                      connected to a live clinic EHR server, no personal data was transmitted—copy
                      this summary or call{' '}
                      <span className="font-medium text-[#123B5D] tabular-nums">
                        (503) 555-0140
                      </span>{' '}
                      for live scheduling.
                    </p>
                  </div>
                </div>

                <dl className="mt-7 pt-6 border-t border-[#E4EBEF] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#667781]">Clinic Location</dt>
                    <dd className="mt-0.5 font-medium text-[#123B5D]">{prepared.clinic}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667781]">Care Department</dt>
                    <dd className="mt-0.5 font-medium text-[#123B5D]">{prepared.service}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667781]">Preferred Clinician</dt>
                    <dd className="mt-0.5 font-medium text-[#123B5D]">{prepared.physician}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667781]">Preferred Window</dt>
                    <dd className="mt-0.5 font-medium text-[#123B5D] tabular-nums">
                      {prepared.preferredDate} · {prepared.timeWindow} ({prepared.visitMode})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667781]">Contact Email</dt>
                    <dd className="mt-0.5 font-medium text-[#26343D]">{prepared.email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667781]">Callback Number</dt>
                    <dd className="mt-0.5 font-medium text-[#26343D] tabular-nums">
                      {prepared.phone}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 pt-6 border-t border-[#E4EBEF] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#123B5D] bg-white border border-[#E4EBEF] rounded-lg hover:border-[#1976B9] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#279B78]" aria-hidden="true" />
                        <span>Copied Summary</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPrepared(null)}
                      className="px-4 py-2 text-xs font-medium text-[#667781] hover:text-[#26343D] cursor-pointer"
                    >
                      Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2 text-xs font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors cursor-pointer"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#FAFCFB] border border-[#E4EBEF] rounded-xl p-7 lg:p-9 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E4EBEF]">
                  <span className="text-sm font-medium text-[#123B5D]">Preferred Visit Format</span>
                  <div className="inline-flex p-1 bg-white border border-[#E4EBEF] rounded-lg self-start">
                    {(['In-Person Visit', 'Video Telehealth'] as const).map((mode) => {
                      const active = visitMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setVisitMode(mode)}
                          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#1976B9] text-white'
                              : 'text-[#667781] hover:text-[#123B5D]'
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs font-medium text-[#123B5D] mb-1.5"
                    >
                      Patient Full Name
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="Jordan Alvarez"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#26343D] placeholder:text-[#667781]/70 focus:outline-none focus:border-[#1976B9] ${
                        errors.fullName ? 'border-[#B91C1C]' : 'border-[#E4EBEF]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-xs font-medium text-[#123B5D] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="(503) 555-0124"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#26343D] placeholder:text-[#667781]/70 focus:outline-none focus:border-[#1976B9] ${
                        errors.phone ? 'border-[#B91C1C]' : 'border-[#E4EBEF]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patient-email"
                      className="block text-xs font-medium text-[#123B5D] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="patient-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="jordan.alvarez@example.com"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#26343D] placeholder:text-[#667781]/70 focus:outline-none focus:border-[#1976B9] ${
                        errors.email ? 'border-[#B91C1C]' : 'border-[#E4EBEF]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="clinic-select"
                      className="block text-xs font-medium text-[#123B5D] mb-1.5"
                    >
                      Preferred Clinic
                    </label>
                    <select
                      id="clinic-select"
                      value={clinic}
                      onChange={(e) => setClinic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4EBEF] rounded-lg text-[#26343D] focus:outline-none focus:border-[#1976B9]"
                    >
                      {CLINIC_LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.name}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="service-select"
                      className="block text-xs font-medium text-[#123B5D] mb-1.5"
                    >
                      Care Service
                    </label>
                    <select
                      id="service-select"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4EBEF] rounded-lg text-[#26343D] focus:outline-none focus:border-[#1976B9]"
                    >
                      {CARE_SERVICES.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="physician-select"
                      className="block text-xs font-medium text-[#123B5D] mb-1.5"
                    >
                      Preferred Clinician
                    </label>
                    <select
                      id="physician-select"
                      value={physician}
                      onChange={(e) => setPhysician(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4EBEF] rounded-lg text-[#26343D] focus:outline-none focus:border-[#1976B9]"
                    >
                      <option value="First Available Clinician">First Available Clinician</option>
                      {PHYSICIANS.map((doc) => (
                        <option key={doc.id} value={doc.name}>
                          {doc.name} ({doc.specialty})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block text-xs font-medium text-[#123B5D] mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="preferred-date"
                      type="date"
                      value={preferredDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#26343D] tabular-nums focus:outline-none focus:border-[#1976B9] ${
                        errors.preferredDate ? 'border-[#B91C1C]' : 'border-[#E4EBEF]'
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="time-window"
                      className="block text-xs font-medium text-[#123B5D] mb-1.5"
                    >
                      Time Window
                    </label>
                    <select
                      id="time-window"
                      value={timeWindow}
                      onChange={(e) => setTimeWindow(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4EBEF] rounded-lg text-[#26343D] focus:outline-none focus:border-[#1976B9]"
                    >
                      {TIME_WINDOWS.map((win) => (
                        <option key={win} value={win}>
                          {win}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="visit-notes"
                    className="block text-xs font-medium text-[#123B5D] mb-1.5"
                  >
                    Reason for Visit or Insurance Carrier (Optional)
                  </label>
                  <textarea
                    id="visit-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Annual preventive checkup, follow-up labs, or insurance plan name..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4EBEF] rounded-lg text-[#26343D] placeholder:text-[#667781]/70 focus:outline-none focus:border-[#1976B9]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#667781] max-w-sm">
                    Client-side demonstration only—validates locally without transmitting data.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] disabled:opacity-70 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1976B9]"
                  >
                    {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    <span>{isSubmitting ? 'Preparing Summary...' : 'Prepare Appointment Request'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
