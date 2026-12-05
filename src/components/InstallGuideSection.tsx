import { useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';

interface InstallGuideSectionProps {
  t: TranslationBundle;
}

export function InstallGuideSection({ t }: InstallGuideSectionProps) {
  const [activeTab, setActiveTab] = useState<'android' | 'windows'>('android');

  const steps = activeTab === 'android' ? t.install.androidSteps : t.install.windowsSteps;

  return (
    <section
      id="how-to-install"
      className="border-b border-[#CFE1D6] dark:border-[#1E372A] bg-[#F1F7F3] dark:bg-[#07100C] py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#009C46] dark:text-[#00E676]">
              {t.install.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1B12] dark:text-[#EEF6F0] text-balance">
              {t.install.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
              {t.install.subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Installation platform guide"
            className="inline-flex items-center gap-1 rounded-xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] p-1 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'android'}
              onClick={() => setActiveTab('android')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'android'
                  ? 'bg-[#009C46] dark:bg-[#00B04F] text-white'
                  : 'text-[#415C4E] dark:text-[#8EA89A] hover:text-[#0A1B12] dark:hover:text-[#EEF6F0]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.install.tabAndroid}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'windows'}
              onClick={() => setActiveTab('windows')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'windows'
                  ? 'bg-[#009C46] dark:bg-[#00B04F] text-white'
                  : 'text-[#415C4E] dark:text-[#8EA89A] hover:text-[#0A1B12] dark:hover:text-[#EEF6F0]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.install.tabWindows}</span>
            </button>
          </div>
        </div>

        {/* 4-Step Installation Walkthrough */}
        <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col rounded-2xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] p-6"
            >
              <span className="font-mono-num text-xs font-bold text-[#009C46] dark:text-[#00E676]">
                0{index + 1}
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-[#0A1B12] dark:text-[#EEF6F0]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
