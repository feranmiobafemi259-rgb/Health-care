import { useState } from 'react';
import { Menu, X, Lock } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Find a Doctor', href: '#doctors' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-[#E4EBEF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Original Brand Logo & Wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1976B9]"
          >
            <svg
              width="28"
              height="28"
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
            <span className="text-lg font-bold tracking-tight text-[#123B5D]">
              Alderwood Health
            </span>
          </a>

          {/* Primary Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#26343D]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#1976B9] transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1976B9]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Login & Prominent Book Appointment */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setLoginModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#123B5D] hover:text-[#1976B9] rounded-lg hover:bg-[#FAFCFB] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1976B9]"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Login</span>
            </button>

            <button
              type="button"
              onClick={onBookClick}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1976B9]"
            >
              Book Appointment
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#123B5D] hover:bg-[#FAFCFB] border border-[#E4EBEF] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E4EBEF] bg-white px-5 py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-base font-medium text-[#26343D] border-b border-[#E4EBEF] last:border-b-0"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setLoginModalOpen(true);
                  }}
                  className="w-full py-2.5 px-4 text-sm font-medium text-[#123B5D] border border-[#E4EBEF] rounded-lg hover:bg-[#FAFCFB] transition-colors cursor-pointer"
                >
                  Patient Portal Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookClick();
                  }}
                  className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors cursor-pointer"
                >
                  Book Appointment
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Honest Patient Portal Preview Modal */}
      {loginModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#123B5D]/50"
          onClick={() => setLoginModalOpen(false)}
        >
          <div
            className="bg-white border border-[#E4EBEF] rounded-xl max-w-md w-full p-7 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#279B78]">Patient Portal Notice</p>
                <h3 id="portal-modal-title" className="mt-1 text-xl font-bold text-[#123B5D]">
                  Patient Portal Sign-In
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLoginModalOpen(false)}
                aria-label="Close patient portal dialog"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#667781] hover:bg-[#FAFCFB] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm text-[#26343D] leading-relaxed">
              <p>
                Live patient portal authentication, encrypted lab records, and prescription refills
                require an active medical records backend integration.
              </p>
              <p className="text-[#667781]">
                This frontend showcase demonstrates the public website experience. To request a
                visit or speak with a care coordinator, use our appointment request form below.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setLoginModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-[#667781] hover:text-[#26343D] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setLoginModalOpen(false);
                  onBookClick();
                }}
                className="px-5 py-2 text-sm font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors cursor-pointer"
              >
                Request Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
