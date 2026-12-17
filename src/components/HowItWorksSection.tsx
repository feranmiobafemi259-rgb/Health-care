import { ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/healthcareData';

interface HowItWorksSectionProps {
  onBookClick: () => void;
}

export function HowItWorksSection({ onBookClick }: HowItWorksSectionProps) {
  return (
    <section
      id="how-it-works"
      className="py-16 lg:py-24 border-t border-[#E4EBEF] bg-[#FAFCFB] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#279B78] tracking-wide mb-2.5">
              How It Works
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#123B5D] tracking-tight [text-wrap:balance]">
              Getting care should feel straightforward from the very first step.
            </h2>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1976B9] rounded-lg hover:bg-[#145E94] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1976B9]"
          >
            <span>Request Your First Visit</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-[#E4EBEF] rounded-xl p-6 lg:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E4EBEF]">
                  <span className="text-sm font-bold text-[#1976B9] tabular-nums">
                    Step {step.number}
                  </span>
                  <span className="text-xs font-medium text-[#279B78]">{step.detail}</span>
                </div>

                <h3 className="mt-5 text-lg font-medium text-[#123B5D] tracking-tight">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#667781] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
