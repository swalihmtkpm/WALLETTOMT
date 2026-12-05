import {
  ArrowLeftRight,
  BarChart3,
  BellRing,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  FolderKanban,
  HandCoins,
  PiggyBank,
  ShieldCheck,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';

interface FeaturesSectionProps {
  t: TranslationBundle;
}

const FEATURE_ICONS = [
  Briefcase,
  CheckCircle2,
  CalendarClock,
  ArrowLeftRight,
  FolderKanban,
  PiggyBank,
  HandCoins,
  BellRing,
  BarChart3,
  ShieldCheck,
];

export function FeaturesSection({ t }: FeaturesSectionProps) {
  const signatureFeatures = t.features.items.slice(0, 2);
  const coreFeatures = t.features.items.slice(2);

  return (
    <section
      id="features"
      className="border-b border-[#CFE1D6] dark:border-[#1E372A] bg-[#F1F7F3] dark:bg-[#07100C] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#009C46] dark:text-[#00E676]">
            {t.features.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1B12] dark:text-[#EEF6F0] text-balance">
            {t.features.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
            {t.features.subheading}
          </p>
        </div>

        {/* Signature Cash Sources & Pending/Partial Tracking — Prominent Asymmetric Top Row */}
        <div
          id="cash-sources"
          className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 scroll-mt-24"
        >
          {signatureFeatures.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx];
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#009C46]/12 dark:bg-[#00B04F]/15 text-[#009C46] dark:text-[#00E676]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-[#009C46] dark:text-[#00E676]">
                      {item.number} · {item.highlight}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0A1B12] dark:text-[#EEF6F0]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
                    {item.description}
                  </p>
                </div>

                {/* Inline domain proof visual for Signature features */}
                {idx === 0 ? (
                  <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 border-t border-[#DDEBE2] dark:border-[#1E372A] pt-5 text-xs">
                    <div>
                      <div className="text-[#415C4E] dark:text-[#8EA89A]">Teaching</div>
                      <div className="mt-0.5 font-mono-num font-semibold text-[#009C46] dark:text-[#00E676]">
                        ₹18,500
                      </div>
                    </div>
                    <div>
                      <div className="text-[#415C4E] dark:text-[#8EA89A]">Freelancing</div>
                      <div className="mt-0.5 font-mono-num font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                        ₹32,000
                      </div>
                    </div>
                    <div>
                      <div className="text-[#415C4E] dark:text-[#8EA89A]">Designing</div>
                      <div className="mt-0.5 font-mono-num font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                        ₹12,000
                      </div>
                    </div>
                    <div>
                      <div className="text-[#415C4E] dark:text-[#8EA89A]">Photography</div>
                      <div className="mt-0.5 font-mono-num font-semibold text-[#C78300] dark:text-[#F5B942]">
                        ₹9,400
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#DDEBE2] dark:border-[#1E372A] pt-5 text-xs font-semibold">
                    <span className="text-[#C78300] dark:text-[#F5B942]">PENDING · Separate</span>
                    <span className="text-[#0284C7] dark:text-[#38BDF8]">PARTIALLY RECEIVED</span>
                    <span className="text-[#009C46] dark:text-[#00E676]">RECEIVED · Credited Once</span>
                    <span className="text-[#D93B3B] dark:text-[#F26161]">OVERDUE · Alerted</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Remaining 8 Complete Features in Clean 4-column / 2-column Responsive Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {coreFeatures.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx + 2];
            return (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] p-5 transition-colors duration-150 hover:border-[#009C46]/70 dark:hover:border-[#00B04F]/70"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E7F1EB] dark:bg-[#14261D] text-[#009C46] dark:text-[#00E676]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="font-mono-num text-xs font-medium text-[#415C4E] dark:text-[#8EA89A]">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-bold text-[#0A1B12] dark:text-[#EEF6F0]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
