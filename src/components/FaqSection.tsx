import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/healthcareData';

interface FaqSectionProps {
  onBookClick: () => void;
}

export function FaqSection({ onBookClick }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 lg:py-24 border-t border-[#E4EBEF] bg-[#FAFCFB] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium text-[#279B78] tracking-wide mb-2.5">
            Frequently Asked Questions
          </p>
          <h2 className="text-3xl font-bold text-[#123B5D] tracking-tight [text-wrap:balance]">
            Everything you may want to know before booking.
          </h2>
          <p className="mt-4 text-sm text-[#667781] leading-relaxed">
            Clear answers about referrals, video consultations, insurance checks, and privacy.
            Still unsure? Speak with our care desk at{' '}
            <a
              href="tel:5035550140"
              className="font-medium text-[#1976B9] hover:underline tabular-nums"
            >
              (503) 555-0140
            </a>
            .
          </p>

          <div className="mt-6">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1976B9] hover:text-[#123B5D] cursor-pointer"
            >
              <span>Request Your Appointment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 bg-white border border-[#E4EBEF] rounded-xl divide-y divide-[#E4EBEF]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAFCFB] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1976B9]"
                >
                  <span className="text-base font-medium text-[#123B5D]">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#1976B9] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-6 pb-6 text-sm text-[#26343D] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
