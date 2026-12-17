import { useState } from 'react';
import { Check, CheckCircle2, Clock, MapPin, Phone, Search } from 'lucide-react';
import {
  CLINIC_LOCATIONS,
  FACILITY_IMAGE,
  INSURANCE_PLANS,
  WHY_CHOOSE_POINTS,
  type InsurancePlan,
} from '../data/healthcareData';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onBookClick: () => void;
  onSelectClinicForBooking: (clinicName: string) => void;
}

const PLAN_FILTERS: Array<'All' | InsurancePlan['networkType']> = [
  'All',
  'PPO',
  'HMO',
  'Medicare',
  'EPO',
];

export function AboutSection({ onBookClick, onSelectClinicForBooking }: AboutSectionProps) {
  const [selectedClinicId, setSelectedClinicId] = useState(CLINIC_LOCATIONS[0].id);
  const [insuranceQuery, setInsuranceQuery] = useState('');
  const [planTypeFilter, setPlanTypeFilter] = useState<'All' | InsurancePlan['networkType']>('All');

  const activeClinic =
    CLINIC_LOCATIONS.find((loc) => loc.id === selectedClinicId) || CLINIC_LOCATIONS[0];

  const matchingPlans = INSURANCE_PLANS.filter((plan) => {
    const matchesType = planTypeFilter === 'All' || plan.networkType === planTypeFilter;
    const q = insuranceQuery.trim().toLowerCase();
    const matchesQuery =
      q.length === 0 ||
      plan.carrier.toLowerCase().includes(q) ||
      plan.planName.toLowerCase().includes(q) ||
      plan.notes.toLowerCase().includes(q);
    return matchesType && matchesQuery;
  });

  return (
    <section
      id="about"
      className="py-16 lg:py-24 bg-white border-t border-[#E4EBEF] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 space-y-16">
        {/* Part 1: Why Choose Us */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-[#E4EBEF] aspect-[16/10] bg-[#E9F5F0]">
              <ResilientImage
                src={FACILITY_IMAGE.src}
                alt={FACILITY_IMAGE.alt}
                fallbackTitle="Alderwood Health Clinic Environment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#279B78] tracking-wide mb-2.5">
              Why Choose Alderwood Health
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#123B5D] tracking-tight [text-wrap:balance]">
              Healthcare designed to respect your time, questions, and comfort.
            </h2>
            <p className="mt-4 text-sm lg:text-base text-[#667781] leading-relaxed">
              Seeing a doctor shouldn’t mean waiting weeks for a five-minute conversation or driving
              to three different buildings for labs. We organize every detail around making care
              calmer and easier to follow.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CHOOSE_POINTS.map((point) => (
                <div
                  key={point.id}
                  className="p-4 rounded-lg bg-[#FAFCFB] border border-[#E4EBEF]"
                >
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#279B78] shrink-0" aria-hidden="true" />
                    <h3 className="text-sm font-medium text-[#123B5D]">{point.title}</h3>
                  </div>
                  <p className="mt-1.5 text-xs text-[#667781] leading-relaxed">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors cursor-pointer"
              >
                Book Your Visit
              </button>
            </div>
          </div>
        </div>

        {/* Part 2: Clinic Locations & Sample Insurance Lookup */}
        <div className="pt-12 border-t border-[#E4EBEF] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div id="locations" className="lg:col-span-6 scroll-mt-24">
            <p className="text-xs font-medium text-[#279B78] tracking-wide mb-2">
              Convenient Locations &amp; Hours
            </p>
            <h3 className="text-2xl font-medium text-[#123B5D] tracking-tight">
              Three accessible neighborhood clinics
            </h3>

            <div
              role="tablist"
              aria-label="Select clinic location"
              className="mt-5 flex flex-wrap gap-1 p-1 bg-[#FAFCFB] border border-[#E4EBEF] rounded-lg"
            >
              {CLINIC_LOCATIONS.map((clinic) => {
                const isActive = clinic.id === activeClinic.id;
                return (
                  <button
                    key={clinic.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSelectedClinicId(clinic.id)}
                    className={`flex-1 min-w-[125px] px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#123B5D] text-white'
                        : 'text-[#667781] hover:text-[#123B5D]'
                    }`}
                  >
                    {clinic.shortName}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 bg-[#FAFCFB] border border-[#E4EBEF] rounded-xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E4EBEF]">
                <div>
                  <h4 className="text-lg font-bold text-[#123B5D]">{activeClinic.name}</h4>
                  <p className="mt-1 text-sm text-[#667781] flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#279B78] shrink-0" aria-hidden="true" />
                    <span>
                      {activeClinic.address}, {activeClinic.cityStateZip}
                    </span>
                  </p>
                </div>

                <a
                  href={`tel:${activeClinic.phone.replace(/[^0-9]/g, '')}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1976B9] hover:underline whitespace-nowrap shrink-0 py-1 tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{activeClinic.phone}</span>
                </a>
              </div>

              <div className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-start gap-2.5 text-[#26343D]">
                  <Clock className="w-4 h-4 text-[#279B78] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium">{activeClinic.walkInNote}</p>
                    <p className="mt-0.5 text-xs text-[#667781] tabular-nums">
                      Mon–Fri: {activeClinic.weekdayHours} · {activeClinic.weekendHours}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#667781] pl-6">{activeClinic.parkingNote}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E4EBEF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#667781]">
                  {activeClinic.specialties.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectClinicForBooking(activeClinic.name)}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  Book at This Clinic
                </button>
              </div>
            </div>
          </div>

          <div id="insurance" className="lg:col-span-6 scroll-mt-24">
            <p className="text-xs font-medium text-[#279B78] tracking-wide mb-2">
              Sample Coverage Directory
            </p>
            <h3 className="text-2xl font-medium text-[#123B5D] tracking-tight">
              Check participating plan types before you visit
            </h3>

            <div className="mt-5 bg-[#FAFCFB] border border-[#E4EBEF] rounded-xl p-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-[#667781] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={insuranceQuery}
                    onChange={(e) => setInsuranceQuery(e.target.value)}
                    placeholder="Search carrier or plan (e.g. Aetna, PPO, Medicare)"
                    aria-label="Search insurance plans"
                    className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-[#E4EBEF] rounded-lg text-[#26343D] placeholder:text-[#667781] focus:outline-none focus:border-[#1976B9]"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 bg-white border border-[#E4EBEF] rounded-lg self-start">
                  {PLAN_FILTERS.map((type) => {
                    const isActive = planTypeFilter === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPlanTypeFilter(type)}
                        className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#1976B9] text-white'
                            : 'text-[#667781] hover:text-[#123B5D]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 divide-y divide-[#E4EBEF]">
                {matchingPlans.length > 0 ? (
                  matchingPlans.map((plan) => (
                    <div key={plan.id} className="py-3.5 first:pt-1 last:pb-1">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-medium text-[#123B5D]">
                            {plan.carrier} — {plan.planName}
                          </p>
                          <p className="mt-0.5 text-xs text-[#667781]">{plan.notes}</p>
                        </div>

                        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#279B78] whitespace-nowrap shrink-0">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>
                            {plan.networkType} ·{' '}
                            {plan.specialtyReferralRequired ? 'Referral Req.' : 'Direct Access'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-6 text-center">
                    <p className="text-sm font-medium text-[#123B5D]">
                      No sample plan match for “{insuranceQuery}”
                    </p>
                    <p className="mt-1 text-xs text-[#667781]">
                      Note your plan carrier in the appointment form below so a coordinator can
                      verify benefits directly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setInsuranceQuery('');
                        setPlanTypeFilter('All');
                      }}
                      className="mt-3 px-4 py-1.5 text-xs font-medium text-[#1976B9] border border-[#E4EBEF] bg-white rounded-lg hover:border-[#1976B9] cursor-pointer"
                    >
                      Reset Filter
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
