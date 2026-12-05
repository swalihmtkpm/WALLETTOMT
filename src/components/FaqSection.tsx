import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';

interface FaqSectionProps {
  t: TranslationBundle;
}

export function FaqSection({ t }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-[#CFE1D6] dark:border-[#1E372A] bg-[#E7F1EB]/45 dark:bg-[#0A1510] py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#009C46] dark:text-[#00E676]">
            {t.faq.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1B12] dark:text-[#EEF6F0] text-balance">
            {t.faq.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
            {t.faq.subheading}
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#CFE1D6] dark:divide-[#1E372A] rounded-2xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] overflow-hidden">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-start font-display text-base font-semibold text-[#0A1B12] dark:text-[#EEF6F0] transition-colors hover:bg-[#F7FBF8] dark:hover:bg-[#14261D]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00B04F] cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#415C4E] dark:text-[#8EA89A] transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#009C46] dark:text-[#00E676]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-5 text-sm sm:text-base leading-relaxed text-[#415C4E] dark:text-[#8EA89A]"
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
