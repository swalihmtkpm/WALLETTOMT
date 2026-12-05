import { useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { BRAND_LOGO_PATH } from '../config/downloadConfig';
import type { LanguageCode, TranslationBundle } from '../i18n/translations';

interface NavbarProps {
  t: TranslationBundle;
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const LANGUAGES: Array<{ code: LanguageCode; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'ml', label: 'മലയാളം' },
  { code: 'ar', label: 'العربية' },
];

export function BrandMark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const imgSize = size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-9 w-9 rounded-xl';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`${imgSize} overflow-hidden border border-[#1E372A] bg-[#0B1711] shrink-0 flex items-center justify-center`}
      >
        <img
          src={BRAND_LOGO_PATH}
          alt="Wallettoᵐᵗ emblem"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </span>
      <span
        className={`font-display ${textSize} font-bold tracking-tight text-[#0A1B12] dark:text-[#EEF6F0]`}
      >
        Walletto
        <sup className="ml-0.5 text-[0.58em] font-bold tracking-normal text-[#009C46] dark:text-[#00E676]">
          mt
        </sup>
      </span>
    </span>
  );
}

export function Navbar({
  t,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#features', label: t.nav.features },
    { href: '#cash-sources', label: t.nav.cashSources },
    { href: '#sync-offline', label: t.nav.syncOffline },
    { href: '#download', label: t.nav.download },
    { href: '#how-to-install', label: t.nav.howToInstall },
    { href: '#faq', label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#CFE1D6] dark:border-[#1E372A] bg-[#F1F7F3]/90 dark:bg-[#07100C]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#top"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B04F] rounded-lg"
          aria-label="Wallettoᵐᵗ home"
        >
          <BrandMark />
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#415C4E] dark:text-[#8EA89A]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#0A1B12] dark:hover:text-[#EEF6F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B04F] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language selector, Theme toggle, Primary Download CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] px-2.5 h-9">
            <Globe
              className="h-3.5 w-3.5 text-[#415C4E] dark:text-[#8EA89A] shrink-0"
              aria-hidden="true"
            />
            <label htmlFor="desktop-lang-select" className="sr-only">
              Language
            </label>
            <select
              id="desktop-lang-select"
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as LanguageCode)}
              className="bg-transparent text-xs font-medium text-[#0A1B12] dark:text-[#EEF6F0] focus:outline-none cursor-pointer pr-1"
            >
              {LANGUAGES.map((item) => (
                <option
                  key={item.code}
                  value={item.code}
                  className="bg-[#FFFFFF] dark:bg-[#0E1A14] text-[#0A1B12] dark:text-[#EEF6F0]"
                >
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={t.nav.toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] text-[#0A1B12] dark:text-[#EEF6F0] transition-colors duration-150 hover:border-[#009C46] dark:hover:border-[#00B04F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B04F] cursor-pointer shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#F5B942]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#0A1B12]" aria-hidden="true" />
            )}
          </button>

          <a
            href="#download"
            className="hidden sm:inline-flex h-9 items-center justify-center rounded-lg bg-[#009C46] dark:bg-[#00B04F] px-4 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#00853B] dark:hover:bg-[#00C85A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F7F3] dark:focus-visible:ring-offset-[#07100C]"
          >
            {t.nav.downloadFree}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] text-[#0A1B12] dark:text-[#EEF6F0] cursor-pointer shrink-0"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#0A1B12] dark:text-[#EEF6F0] hover:bg-[#E7F1EB] dark:hover:bg-[#14261D]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#CFE1D6] dark:border-[#1E372A] pt-4">
            <div className="flex items-center gap-1 rounded-lg bg-[#E7F1EB] dark:bg-[#14261D] p-1">
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  className={`min-h-[36px] rounded-md px-3 text-xs font-medium transition-colors cursor-pointer ${
                    lang === item.code
                      ? 'bg-[#FFFFFF] dark:bg-[#07100C] text-[#0A1B12] dark:text-[#EEF6F0]'
                      : 'text-[#415C4E] dark:text-[#8EA89A]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <a
              href="#download"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-[#009C46] dark:bg-[#00B04F] px-4 text-sm font-semibold text-white whitespace-nowrap"
            >
              {t.nav.downloadFree}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
