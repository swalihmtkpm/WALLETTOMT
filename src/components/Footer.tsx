import type { TranslationBundle } from '../i18n/translations';
import { BrandMark } from './Navbar';

interface FooterProps {
  t: TranslationBundle;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="bg-[#F1F7F3] dark:bg-[#07100C] py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border-b border-[#CFE1D6] dark:border-[#1E372A] pb-8">
          <div>
            <BrandMark size="sm" />
            <p className="mt-2.5 text-xs font-semibold tracking-[0.14em] text-[#009C46] dark:text-[#00E676]">
              {t.tagline}
            </p>
            <p className="mt-1.5 text-xs text-[#415C4E] dark:text-[#8EA89A]">
              {t.footer.availability}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#415C4E] dark:text-[#8EA89A]"
          >
            <a
              href="#download"
              className="hover:text-[#0A1B12] dark:hover:text-[#EEF6F0] transition-colors whitespace-nowrap"
            >
              {t.footer.links.androidApk}
            </a>
            <a
              href="#download"
              className="hover:text-[#0A1B12] dark:hover:text-[#EEF6F0] transition-colors whitespace-nowrap"
            >
              {t.footer.links.windowsExe}
            </a>
            <a
              href="#features"
              className="hover:text-[#0A1B12] dark:hover:text-[#EEF6F0] transition-colors whitespace-nowrap"
            >
              {t.footer.links.features}
            </a>
            <a
              href="#how-to-install"
              className="hover:text-[#0A1B12] dark:hover:text-[#EEF6F0] transition-colors whitespace-nowrap"
            >
              {t.footer.links.installGuide}
            </a>
            <a
              href="#sync-offline"
              className="hover:text-[#0A1B12] dark:hover:text-[#EEF6F0] transition-colors whitespace-nowrap"
            >
              {t.footer.links.privacySecurity}
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#415C4E] dark:text-[#8EA89A]">
          <p>{t.footer.copyright}</p>
          <p>English · മലയാളം · العربية</p>
        </div>
      </div>
    </footer>
  );
}
