import { Award, CalendarCheck, HeartHandshake, Lock } from 'lucide-react';
import { TRUST_PILLARS, type TrustPillar } from '../data/healthcareData';

function PillarIcon({ iconName }: { iconName: TrustPillar['iconName'] }) {
  switch (iconName) {
    case 'award':
      return <Award className="w-5 h-5 text-[#279B78]" aria-hidden="true" />;
    case 'heart':
      return <HeartHandshake className="w-5 h-5 text-[#279B78]" aria-hidden="true" />;
    case 'calendar':
      return <CalendarCheck className="w-5 h-5 text-[#279B78]" aria-hidden="true" />;
    case 'lock':
      return <Lock className="w-5 h-5 text-[#279B78]" aria-hidden="true" />;
  }
}

export function TrustSection() {
  return (
    <section
      aria-label="Trust and clinical standards"
      className="py-14 lg:py-16 bg-white border-y border-[#E4EBEF]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-medium text-[#279B78] tracking-wide mb-2">
            Trusted Clinical Foundations
          </p>
          <h2 className="text-2xl font-bold text-[#123B5D] tracking-tight">
            Why patients feel confident starting their care here.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="p-6 rounded-xl bg-[#FAFCFB] border border-[#E4EBEF] flex flex-col gap-3"
            >
              <div className="w-10 h-10 rounded-lg bg-[#E9F5F0] flex items-center justify-center shrink-0">
                <PillarIcon iconName={pillar.iconName} />
              </div>

              <h3 className="text-base font-medium text-[#123B5D]">{pillar.title}</h3>
              <p className="text-sm text-[#667781] leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
