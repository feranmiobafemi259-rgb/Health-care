import { ArrowRight } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/healthcareData';

interface TestimonialsSectionProps {
  onBookClick: () => void;
}

export function TestimonialsSection({ onBookClick }: TestimonialsSectionProps) {
  return (
    <section
      id="testimonials"
      className="py-16 lg:py-24 bg-[#123B5D] text-white scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#E9F5F0] tracking-wide mb-2.5">
              Patient Testimonials · Clearly Labeled Demonstration Content
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              What calm, connected healthcare feels like for patients.
            </h2>
          </div>

          <p className="text-xs text-[#DCE7F0] max-w-sm leading-relaxed">
            Demonstration Notice: These stories are illustrative sample examples showing typical
            patient care pathways—not verified third-party patient reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-white text-[#26343D] border border-[#E4EBEF] rounded-xl p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#279B78]">{item.context}</p>

                <blockquote className="mt-4 text-sm lg:text-base text-[#26343D] leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E4EBEF]">
                <p className="text-sm font-bold text-[#123B5D]">{item.patientName}</p>
                <p className="mt-1 text-xs text-[#667781] leading-snug">{item.careDetail}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#E9F5F0]">
            Ready to experience attentive, unhurried medical care?
          </p>
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#123B5D] bg-white rounded-lg hover:bg-[#E9F5F0] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            <span>Book an Appointment</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
