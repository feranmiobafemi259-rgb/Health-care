import { useState } from 'react';
import { Calendar, Info, Loader2, Search, UserCheck, X } from 'lucide-react';
import { PHYSICIANS, type Physician, type ServiceCategory } from '../data/healthcareData';
import { ResilientImage } from './ResilientImage';

interface DoctorsSectionProps {
  onSelectPhysician: (physicianName: string, clinic: string, serviceCategory: string) => void;
}

const DEPARTMENTS: Array<'All Teams' | ServiceCategory> = [
  'All Teams',
  'Primary Care',
  'Specialty Clinics',
  'Diagnostics',
];

export function DoctorsSection({ onSelectPhysician }: DoctorsSectionProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<'All Teams' | ServiceCategory>(
    'All Teams',
  );
  const [query, setQuery] = useState('');
  const [isFiltering, setIsFiltering] = useState(false);
  const [profileDoctor, setProfileDoctor] = useState<Physician | null>(null);

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setIsFiltering(true);
    window.setTimeout(() => setIsFiltering(false), 160);
  };

  const filteredPhysicians = PHYSICIANS.filter((doc) => {
    const matchesDept = selectedDepartment === 'All Teams' || doc.department === selectedDepartment;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q.length === 0 ||
      doc.name.toLowerCase().includes(q) ||
      doc.specialty.toLowerCase().includes(q) ||
      doc.clinic.toLowerCase().includes(q) ||
      doc.languages.toLowerCase().includes(q);
    return matchesDept && matchesQuery;
  });

  return (
    <section
      id="doctors"
      className="py-16 lg:py-24 border-t border-[#E4EBEF] bg-white scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#279B78] tracking-wide mb-2.5">
              Meet Our Doctors · Demonstration Clinician Profiles
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#123B5D] tracking-tight [text-wrap:balance]">
              Caring clinicians who listen first and explain clearly.
            </h2>
            <p className="mt-3 text-sm text-[#667781] leading-relaxed">
              Get to know the people behind your care. The profiles below are clearly labeled sample
              demonstrations showing how patients can browse clinicians by specialty and language.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#667781] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search doctor, focus, language..."
                aria-label="Search doctors"
                className="w-full sm:w-64 pl-9 pr-8 py-2 text-xs bg-[#FAFCFB] border border-[#E4EBEF] rounded-lg text-[#26343D] placeholder:text-[#667781] focus:outline-none focus:border-[#1976B9]"
              />
              {isFiltering && (
                <Loader2
                  className="w-3.5 h-3.5 text-[#1976B9] animate-spin absolute right-3 top-1/2 -translate-y-1/2"
                  aria-label="Filtering clinicians"
                />
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter doctors by specialty"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#FAFCFB] border border-[#E4EBEF] rounded-lg self-start sm:self-auto"
            >
              {DEPARTMENTS.map((dept) => {
                const isActive = selectedDepartment === dept;
                return (
                  <button
                    key={dept}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSelectedDepartment(dept)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1976B9] text-white'
                        : 'text-[#667781] hover:text-[#123B5D]'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {filteredPhysicians.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPhysicians.map((doc) => (
              <article
                key={doc.id}
                className="bg-[#FAFCFB] border border-[#E4EBEF] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-square bg-[#E9F5F0] overflow-hidden border-b border-[#E4EBEF]">
                    <ResilientImage
                      src={doc.image}
                      alt={`${doc.name} — ${doc.specialty}`}
                      fallbackTitle={doc.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-medium text-[#279B78]">{doc.specialty}</p>
                    <h3 className="mt-1 text-lg font-bold text-[#123B5D]">{doc.name}</h3>
                    <p className="mt-1 text-xs text-[#667781]">{doc.roleLabel}</p>

                    <p className="mt-3 text-sm text-[#26343D] leading-relaxed">{doc.bio}</p>

                    <div className="mt-4 pt-3 border-t border-[#E4EBEF] text-xs text-[#667781] space-y-1">
                      <p>{doc.clinic}</p>
                      <p>Speaks: {doc.languages}</p>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => setProfileDoctor(doc)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-[#123B5D] bg-white border border-[#E4EBEF] rounded-lg hover:border-[#1976B9] hover:text-[#1976B9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View Profile</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectPhysician(doc.name, doc.clinic, doc.department)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Book Appointment</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-[#FAFCFB] border border-[#E4EBEF] rounded-xl p-10 text-center">
            <p className="text-lg font-medium text-[#123B5D]">
              No sample clinicians match “{query}” in {selectedDepartment}.
            </p>
            <p className="mt-1.5 text-sm text-[#667781]">
              Try clearing your search or switching back to all specialties.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedDepartment('All Teams');
              }}
              className="mt-4 px-4 py-2 text-xs font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors cursor-pointer"
            >
              Show All Clinicians
            </button>
          </div>
        )}
      </div>

      {/* Doctor Profile Modal */}
      {profileDoctor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doctor-profile-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#123B5D]/50"
          onClick={() => setProfileDoctor(null)}
        >
          <div
            className="bg-white border border-[#E4EBEF] rounded-xl max-w-xl w-full p-7 lg:p-8 shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg overflow-hidden border border-[#E4EBEF] shrink-0 bg-[#E9F5F0]">
                  <ResilientImage
                    src={profileDoctor.image}
                    alt={profileDoctor.name}
                    fallbackTitle={profileDoctor.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#279B78]">{profileDoctor.specialty}</p>
                  <h3 id="doctor-profile-title" className="text-xl font-bold text-[#123B5D]">
                    {profileDoctor.name}
                  </h3>
                  <p className="text-xs text-[#667781] mt-0.5">{profileDoctor.roleLabel}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setProfileDoctor(null)}
                aria-label="Close doctor profile"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#667781] hover:bg-[#FAFCFB] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-5 text-sm text-[#26343D] leading-relaxed">{profileDoctor.bio}</p>

            <div className="mt-5 p-4 rounded-lg bg-[#E9F5F0] border border-[#279B78]/20 flex items-start gap-2.5 text-xs text-[#26343D]">
              <Info className="w-4 h-4 text-[#279B78] mt-0.5 shrink-0" aria-hidden="true" />
              <p>{profileDoctor.sampleNote}</p>
            </div>

            <div className="mt-5">
              <h4 className="text-sm font-medium text-[#123B5D] mb-2">How This Visit Helps</h4>
              <ul className="space-y-1.5 text-sm text-[#26343D]">
                {profileDoctor.clinicalFocus.map((focus) => (
                  <li key={focus} className="flex items-start gap-2">
                    <span className="text-[#279B78] font-bold" aria-hidden="true">
                      ·
                    </span>
                    <span>{focus}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E4EBEF] text-xs text-[#667781] flex flex-wrap gap-x-4 gap-y-1">
              <span>Clinic: {profileDoctor.clinic}</span>
              <span>Languages: {profileDoctor.languages}</span>
              <span>{profileDoctor.availabilityNote}</span>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setProfileDoctor(null)}
                className="px-4 py-2 text-sm font-medium text-[#667781] hover:text-[#26343D] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const doc = profileDoctor;
                  setProfileDoctor(null);
                  onSelectPhysician(doc.name, doc.clinic, doc.department);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book with {profileDoctor.name}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
