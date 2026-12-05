import {
  ArrowRight,
  CloudCog,
  Database,
  Lock,
  MonitorSmartphone,
  ShieldAlert,
  UserCheck,
  WifiOff,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';

interface SyncArchitectureSectionProps {
  t: TranslationBundle;
}

const PILLAR_ICONS = [WifiOff, CloudCog, UserCheck, ShieldAlert];

export function SyncArchitectureSection({ t }: SyncArchitectureSectionProps) {
  return (
    <section
      id="sync-offline"
      className="border-b border-[#CFE1D6] dark:border-[#1E372A] bg-[#F1F7F3] dark:bg-[#07100C] py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#009C46] dark:text-[#00E676]">
            {t.sync.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1B12] dark:text-[#EEF6F0] text-balance">
            {t.sync.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
            {t.sync.subheading}
          </p>
        </div>

        {/* Clean 3-Stage Offline-First & Private Cloud Flow Diagram */}
        <div className="mt-10 rounded-2xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-center">
            <div className="lg:col-span-3 rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D] p-5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#009C46]/12 dark:bg-[#00B04F]/15 text-[#009C46] dark:text-[#00E676]">
                <Database className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[#0A1B12] dark:text-[#EEF6F0]">
                {t.sync.diagramLocalTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
                {t.sync.diagramLocalSub}
              </p>
            </div>

            <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-[#009C46] dark:text-[#00E676]">
              <ArrowRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
            </div>

            <div className="lg:col-span-3 rounded-xl border border-[#009C46]/40 dark:border-[#00B04F]/50 bg-[#F7FBF8] dark:bg-[#14261D] p-5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#009C46]/12 dark:bg-[#00B04F]/15 text-[#009C46] dark:text-[#00E676]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[#0A1B12] dark:text-[#EEF6F0]">
                {t.sync.diagramCloudTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
                {t.sync.diagramCloudSub}
              </p>
            </div>

            <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-[#009C46] dark:text-[#00E676]">
              <ArrowRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
            </div>

            <div className="lg:col-span-3 rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D] p-5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#009C46]/12 dark:bg-[#00B04F]/15 text-[#009C46] dark:text-[#00E676]">
                <MonitorSmartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[#0A1B12] dark:text-[#EEF6F0]">
                {t.sync.diagramDevicesTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
                {t.sync.diagramDevicesSub}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-[#DDEBE2] dark:border-[#1E372A] pt-4 text-xs sm:text-sm font-medium text-[#415C4E] dark:text-[#8EA89A]">
            {t.sync.diagramGuestNote}
          </div>
        </div>

        {/* 4 Core Trust Guarantees */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {t.sync.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx];
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-4 rounded-2xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] p-6"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E7F1EB] dark:bg-[#14261D] text-[#009C46] dark:text-[#00E676]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#0A1B12] dark:text-[#EEF6F0]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
