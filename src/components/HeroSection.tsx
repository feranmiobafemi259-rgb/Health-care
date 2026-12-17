import { ArrowRight, Calendar, Clock, Phone, ShieldCheck } from 'lucide-react';
import { HERO_CONSULTATION_IMAGE } from '../data/healthcareData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section id="top" className="py-12 lg:py-20 bg-[#FAFCFB]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value-led headline, patient benefits, primary & secondary CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E9F5F0] text-[#123B5D] text-xs font-medium mb-6">
              <ShieldCheck className="w-4 h-4 text-[#279B78] shrink-0" aria-hidden="true" />
              <span>Attentive Primary Care, Specialists &amp; On-Site Labs</span>
            </div>

            <h1
              className="font-bold text-[#123B5D] tracking-tight leading-[1.12] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.125rem, 4vw, 3.25rem)' }}
            >
              Personal healthcare that gives you time, clarity, and peace of mind.
            </h1>

            <p className="mt-5 text-base lg:text-lg text-[#667781] leading-relaxed max-w-[52ch]">
              See attentive family doctors, heart specialists, and on-site lab teams under one
              roof—without rushed visits or confusing referrals. Request an in-person or video
              appointment built around your schedule.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1976B9]"
              >
                Book an Appointment
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#123B5D] bg-white border border-[#E4EBEF] rounded-lg hover:border-[#1976B9] hover:text-[#1976B9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1976B9]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Authentic consultation photo + Care & Appointment Panel */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-[#E4EBEF] rounded-xl p-3 sm:p-4 shadow-xs">
              <div className="rounded-lg overflow-hidden aspect-[4/3] bg-[#E9F5F0]">
                <ResilientImage
                  src={HERO_CONSULTATION_IMAGE.src}
                  alt={HERO_CONSULTATION_IMAGE.alt}
                  fallbackTitle="Alderwood Health Consultation"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-4 pt-4 border-t border-[#E4EBEF] grid grid-cols-1 sm:grid-cols-3 gap-4 px-1 pb-1 items-center">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#279B78] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#123B5D]">Extended Hours</p>
                    <p className="text-xs text-[#667781] mt-0.5">Mon–Sat Clinics</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#1976B9] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#123B5D]">Visit Options</p>
                    <p className="text-xs text-[#667781] mt-0.5">Clinic or Video Visit</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#123B5D] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#123B5D]">Care Desk</p>
                    <a
                      href="tel:5035550140"
                      className="text-xs font-medium text-[#1976B9] hover:underline mt-0.5 block tabular-nums"
                    >
                      (503) 555-0140
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
