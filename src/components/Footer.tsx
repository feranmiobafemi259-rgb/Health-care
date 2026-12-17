import { useState } from 'react';
import { Globe, Mail, Share2, X } from 'lucide-react';
import { CARE_SERVICES, CLINIC_LOCATIONS } from '../data/healthcareData';

type LegalModalType = 'privacy' | 'accessibility' | null;

export function Footer() {
  const [activeModal, setActiveModal] = useState<LegalModalType>(null);

  return (
    <footer className="border-t border-[#E4EBEF] bg-[#FAFCFB] py-14">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E4EBEF]">
          {/* Brand & Contact */}
          <div className="md:col-span-4">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <svg
                width="26"
                height="26"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="28" height="28" rx="6" fill="#123B5D" />
                <path
                  d="M14 7V21M7 14H21"
                  stroke="#279B78"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="14" cy="14" r="2.2" fill="#FFFFFF" />
              </svg>
              <span className="text-lg font-bold text-[#123B5D] tracking-tight">
                Alderwood Health
              </span>
            </a>

            <p className="mt-3 text-sm text-[#667781] leading-relaxed max-w-xs">
              Human-centered primary care, preventive cardiology, pediatrics, and on-site
              diagnostics designed around clarity and patient comfort.
            </p>

            <div className="mt-4 space-y-1 text-xs text-[#26343D]">
              <p>
                Patient Desk:{' '}
                <a
                  href="tel:5035550140"
                  className="font-medium text-[#1976B9] hover:underline tabular-nums"
                >
                  (503) 555-0140
                </a>
              </p>
              <p>
                24/7 Nurse Triage:{' '}
                <a
                  href="tel:5035550194"
                  className="font-medium text-[#1976B9] hover:underline tabular-nums"
                >
                  (503) 555-0194
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href="mailto:care@alderwoodhealth.example"
                  className="font-medium text-[#1976B9] hover:underline"
                >
                  care@alderwoodhealth.example
                </a>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-bold text-[#123B5D] tracking-wide mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#667781]">
              <li>
                <a href="#top" className="hover:text-[#1976B9] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#1976B9] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#doctors" className="hover:text-[#1976B9] transition-colors">
                  Find a Doctor
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#1976B9] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#1976B9] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#1976B9] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold text-[#123B5D] tracking-wide mb-4">
              Clinical Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#667781]">
              {CARE_SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-[#1976B9] transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinics & Social */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold text-[#123B5D] tracking-wide mb-4">
              Clinic Locations
            </h3>
            <div className="space-y-3 text-xs text-[#667781]">
              {CLINIC_LOCATIONS.map((loc) => (
                <div key={loc.id}>
                  <p className="font-medium text-[#123B5D]">{loc.name}</p>
                  <p>
                    {loc.address}, {loc.cityStateZip}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-[#E4EBEF]">
              <p className="text-xs font-medium text-[#123B5D] mb-2">Connect</p>
              <div className="flex items-center gap-2.5">
                <a
                  href="#contact"
                  aria-label="Contact Alderwood Health Care Team"
                  className="w-9 h-9 rounded-lg border border-[#E4EBEF] bg-white flex items-center justify-center text-[#123B5D] hover:border-[#1976B9] hover:text-[#1976B9] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#about"
                  aria-label="Explore Regional Clinics"
                  className="w-9 h-9 rounded-lg border border-[#E4EBEF] bg-white flex items-center justify-center text-[#123B5D] hover:border-[#1976B9] hover:text-[#1976B9] transition-colors"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#testimonials"
                  aria-label="Patient Experience Stories"
                  className="w-9 h-9 rounded-lg border border-[#E4EBEF] bg-white flex items-center justify-center text-[#123B5D] hover:border-[#1976B9] hover:text-[#1976B9] transition-colors"
                >
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#667781]">
          <p>© 2026 Alderwood Health Medical Group. Demonstration Healthcare Interface.</p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveModal('privacy')}
              className="font-medium text-[#26343D] hover:text-[#1976B9] underline underline-offset-4 cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('accessibility')}
              className="font-medium text-[#26343D] hover:text-[#1976B9] underline underline-offset-4 cursor-pointer"
            >
              Accessibility Information
            </button>
          </div>
        </div>
      </div>

      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#123B5D]/50"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white border border-[#E4EBEF] rounded-xl max-w-lg w-full p-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id="footer-modal-title" className="text-2xl font-bold text-[#123B5D]">
                {activeModal === 'privacy'
                  ? 'Privacy Policy & HIPAA Notice'
                  : 'Accessibility Information'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close dialog"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#667781] hover:bg-[#FAFCFB] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeModal === 'privacy' ? (
              <div className="mt-4 space-y-3 text-sm text-[#26343D] leading-relaxed">
                <p>
                  Alderwood Health is designed around HIPAA-aligned privacy safeguards. Patient
                  records in a production deployment are accessible only to authorized care team
                  members involved in your clinical treatment.
                </p>
                <p>
                  Notice for this website preview: Form inputs on this page validate locally in your
                  browser and are not sent to any backend server.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm text-[#26343D] leading-relaxed">
                <p>
                  We design both our physical clinics and digital services to meet modern
                  accessibility standards, with high-contrast text, full keyboard navigation, and
                  screen-reader landmarks.
                </p>
                <p>
                  Our clinics provide step-free access, adjustable exam equipment, and complimentary
                  medical interpretation services including ASL and Spanish.
                </p>
                <p>
                  For assistance, call{' '}
                  <span className="font-medium text-[#1976B9] tabular-nums">(503) 555-0140</span>.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 text-sm font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
