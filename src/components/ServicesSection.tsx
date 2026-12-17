import { useState } from 'react';
import {
  ArrowRight,
  Baby,
  Check,
  HeartPulse,
  Microscope,
  ShieldPlus,
  Stethoscope,
  Wind,
  X,
} from 'lucide-react';
import { CARE_SERVICES, type CareService, type ServiceCategory } from '../data/healthcareData';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string, clinic?: string) => void;
}

const CATEGORIES: Array<'All Services' | ServiceCategory> = [
  'All Services',
  'Primary Care',
  'Diagnostics',
  'Specialty Clinics',
  'Preventive Health',
];

function ServiceIcon({ iconName }: { iconName: CareService['iconName'] }) {
  const cls = 'w-5 h-5 text-[#1976B9]';
  switch (iconName) {
    case 'stethoscope':
      return <Stethoscope className={cls} aria-hidden="true" />;
    case 'microscope':
      return <Microscope className={cls} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldPlus className={cls} aria-hidden="true" />;
    case 'baby':
      return <Baby className={cls} aria-hidden="true" />;
    case 'wind':
      return <Wind className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All Services' | ServiceCategory>(
    'All Services',
  );
  const [selectedService, setSelectedService] = useState<CareService | null>(null);

  const visibleServices =
    activeCategory === 'All Services'
      ? CARE_SERVICES
      : CARE_SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#FAFCFB] scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#279B78] tracking-wide mb-2.5">
              Healthcare Services
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#123B5D] tracking-tight [text-wrap:balance]">
              Care designed around what helps you feel better—and stay well.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter medical services by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E4EBEF] rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1976B9] ${
                    isActive
                      ? 'bg-[#1976B9] text-white'
                      : 'text-[#667781] hover:text-[#123B5D]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="bg-white border border-[#E4EBEF] rounded-xl p-7 flex flex-col justify-between hover:border-[#1976B9]/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-[#E9F5F0] flex items-center justify-center shrink-0">
                    <ServiceIcon iconName={service.iconName} />
                  </div>
                  <span className="text-xs font-medium text-[#667781]">
                    {service.accessNote}
                  </span>
                </div>

                <h3 className="text-xl font-medium text-[#123B5D] tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm text-[#667781] leading-relaxed">{service.summary}</p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#E4EBEF] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-medium text-[#123B5D] hover:text-[#1976B9] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  See What’s Included
                </button>

                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(service.title, service.clinics[0])}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1976B9] hover:text-[#123B5D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1976B9]"
                >
                  <span>Book This Care</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#123B5D]/50"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white border border-[#E4EBEF] rounded-xl max-w-xl w-full p-7 lg:p-8 shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#279B78]">
                  {selectedService.category} <span aria-hidden="true">·</span>{' '}
                  <span className="text-[#667781]">{selectedService.duration}</span>
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-1 text-2xl font-bold text-[#123B5D]"
                >
                  {selectedService.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-[#667781] hover:bg-[#FAFCFB] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-sm text-[#26343D] leading-relaxed">{selectedService.summary}</p>

            <div className="mt-6 pt-6 border-t border-[#E4EBEF]">
              <h4 className="text-sm font-medium text-[#123B5D] mb-3">
                What to Expect During Your Visit
              </h4>
              <ol className="space-y-3">
                {selectedService.pathwaySteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-[#26343D]">
                    <span className="text-xs font-medium text-[#1976B9] mt-0.5 shrink-0 tabular-nums">
                      0{index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 p-4 rounded-lg bg-[#E9F5F0] border border-[#279B78]/20">
              <p className="text-xs font-medium text-[#123B5D] mb-1">Helpful Tip Before You Arrive</p>
              <p className="text-sm text-[#26343D]">{selectedService.preparationNote}</p>
            </div>

            <div className="mt-5 text-xs text-[#667781]">
              Available at: {selectedService.clinics.join(' · ')}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#667781] hover:text-[#26343D] rounded-lg cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedService.title;
                  const defaultClinic = selectedService.clinics[0];
                  setSelectedService(null);
                  onSelectServiceForBooking(title, defaultClinic);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors cursor-pointer"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Book This Care</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
