import { BookOpen, Check, Download, Monitor, Package, Smartphone } from 'lucide-react';
import { DOWNLOAD_CONFIG } from '../config/downloadConfig';
import type { TranslationBundle } from '../i18n/translations';
import type { DownloadArtifactKey } from '../utils/financePreviewLogic';

interface DownloadCenterSectionProps {
  t: TranslationBundle;
  onTriggerDownload: (key: DownloadArtifactKey) => void;
}

export function DownloadCenterSection({
  t,
  onTriggerDownload,
}: DownloadCenterSectionProps) {
  return (
    <section
      id="download"
      className="border-b border-[#CFE1D6] dark:border-[#1E372A] bg-[#E7F1EB]/45 dark:bg-[#0A1510] py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#009C46] dark:text-[#00E676]">
            {t.download.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1B12] dark:text-[#EEF6F0] text-balance">
            {t.download.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
            {t.download.subheading}
          </p>
        </div>

        {/* Two-Card Dedicated Download Hub */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Wallettoᵐᵗ for Android (.APK) */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] p-6 sm:p-8">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#009C46]/12 dark:bg-[#00B04F]/15 text-[#009C46] dark:text-[#00E676]">
                  <Smartphone className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="text-end text-xs font-mono-num text-[#415C4E] dark:text-[#8EA89A]">
                  <span className="font-semibold text-[#009C46] dark:text-[#00E676]">
                    {DOWNLOAD_CONFIG.version}
                  </span>{' '}
                  · {DOWNLOAD_CONFIG.androidFileSize}
                </div>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-[#0A1B12] dark:text-[#EEF6F0]">
                {t.download.androidTitle}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#415C4E] dark:text-[#8EA89A]">
                {t.download.androidFormat}
              </p>

              {/* Unboxed Release Specifications */}
              <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-[#DDEBE2] dark:border-[#1E372A] py-4 text-xs">
                <div>
                  <dt className="text-[#415C4E] dark:text-[#8EA89A]">{t.download.versionLabel}</dt>
                  <dd className="mt-1 font-mono-num font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                    {DOWNLOAD_CONFIG.version}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#415C4E] dark:text-[#8EA89A]">{t.download.sizeLabel}</dt>
                  <dd className="mt-1 font-mono-num font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                    {DOWNLOAD_CONFIG.androidFileSize}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#415C4E] dark:text-[#8EA89A]">
                    {t.download.requirementLabel}
                  </dt>
                  <dd className="mt-1 font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                    Android 8.0+
                  </dd>
                </div>
              </dl>

              <ul className="mt-5 space-y-2.5 text-sm text-[#415C4E] dark:text-[#8EA89A]">
                {t.download.androidNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <Check
                      className="h-4 w-4 mt-0.5 shrink-0 text-[#009C46] dark:text-[#00E676]"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => onTriggerDownload('android-apk')}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#009C46] dark:bg-[#00B04F] px-6 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#00853B] dark:hover:bg-[#00C85A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.download.androidButton}</span>
              </button>
              <a
                href="#how-to-install"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[#CFE1D6] dark:border-[#1E372A] bg-transparent px-4 text-xs font-semibold text-[#0A1B12] dark:text-[#EEF6F0] transition-colors duration-150 hover:border-[#009C46] dark:hover:border-[#00B04F] hover:bg-[#E7F1EB]/60 dark:hover:bg-[#14261D]"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#009C46] dark:text-[#00E676]" aria-hidden="true" />
                <span>{t.nav.howToInstall} · {DOWNLOAD_CONFIG.androidFileName}</span>
              </a>
            </div>
          </div>

          {/* Card 2: Wallettoᵐᵗ for Windows Desktop (.EXE + .MSI) */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] p-6 sm:p-8">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#009C46]/12 dark:bg-[#00B04F]/15 text-[#009C46] dark:text-[#00E676]">
                  <Monitor className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="text-end text-xs font-mono-num text-[#415C4E] dark:text-[#8EA89A]">
                  <span className="font-semibold text-[#009C46] dark:text-[#00E676]">
                    {DOWNLOAD_CONFIG.version}
                  </span>{' '}
                  · {DOWNLOAD_CONFIG.windowsExeFileSize}
                </div>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-[#0A1B12] dark:text-[#EEF6F0]">
                {t.download.windowsTitle}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#415C4E] dark:text-[#8EA89A]">
                {t.download.windowsFormat}
              </p>

              {/* Unboxed Release Specifications */}
              <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-[#DDEBE2] dark:border-[#1E372A] py-4 text-xs">
                <div>
                  <dt className="text-[#415C4E] dark:text-[#8EA89A]">{t.download.versionLabel}</dt>
                  <dd className="mt-1 font-mono-num font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                    {DOWNLOAD_CONFIG.version}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#415C4E] dark:text-[#8EA89A]">{t.download.sizeLabel}</dt>
                  <dd className="mt-1 font-mono-num font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                    {DOWNLOAD_CONFIG.windowsExeFileSize}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#415C4E] dark:text-[#8EA89A]">
                    {t.download.requirementLabel}
                  </dt>
                  <dd className="mt-1 font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                    Win 10 / 11 · 64-bit
                  </dd>
                </div>
              </dl>

              <ul className="mt-5 space-y-2.5 text-sm text-[#415C4E] dark:text-[#8EA89A]">
                {t.download.windowsNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <Check
                      className="h-4 w-4 mt-0.5 shrink-0 text-[#009C46] dark:text-[#00E676]"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => onTriggerDownload('windows-exe')}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#009C46] dark:bg-[#00B04F] px-6 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#00853B] dark:hover:bg-[#00C85A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.download.windowsButton}</span>
              </button>

              <button
                type="button"
                onClick={() => onTriggerDownload('windows-msi')}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[#CFE1D6] dark:border-[#1E372A] bg-transparent px-4 text-xs font-semibold text-[#0A1B12] dark:text-[#EEF6F0] transition-colors duration-150 hover:border-[#009C46] dark:hover:border-[#00B04F] hover:bg-[#E7F1EB]/60 dark:hover:bg-[#14261D] cursor-pointer"
              >
                <Package className="h-3.5 w-3.5 text-[#009C46] dark:text-[#00E676]" aria-hidden="true" />
                <span>
                  {t.download.windowsMsiButton} · {DOWNLOAD_CONFIG.windowsMsiFileSize}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
