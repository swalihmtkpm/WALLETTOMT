import { useEffect, useState } from 'react';
import { DOWNLOAD_CONFIG } from './config/downloadConfig';
import { TRANSLATIONS, type LanguageCode } from './i18n/translations';
import {
  createInitialPreviewState,
  recordCashSourcePayment,
  resolveDownloadArtifact,
  type DownloadArtifactKey,
  type PreviewLedgerState,
  type ResolvedDownloadArtifact,
} from './utils/financePreviewLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { PlatformPreviewSection } from './components/PlatformPreviewSection';
import { SyncArchitectureSection } from './components/SyncArchitectureSection';
import { DownloadCenterSection } from './components/DownloadCenterSection';
import { InstallGuideSection } from './components/InstallGuideSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { DownloadStatusDialog } from './components/DownloadStatusDialog';

export { DOWNLOAD_CONFIG };

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [lang, setLang] = useState<LanguageCode>('en');
  const [ledger, setLedger] = useState<PreviewLedgerState>(() =>
    createInitialPreviewState(),
  );
  const [privacyHidden, setPrivacyHidden] = useState(false);
  const [activeDownload, setActiveDownload] =
    useState<ResolvedDownloadArtifact | null>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = t.dir;
  }, [lang, t.dir]);

  useEffect(() => {
    if (!activeDownload) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDownload(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDownload]);

  const handleConfirmPayment = (paymentId: string, partialAmount?: number) => {
    setLedger((prev) => recordCashSourcePayment(prev, paymentId, partialAmount));
  };

  const handleResetDemo = () => {
    setLedger(createInitialPreviewState());
  };

  const handleTriggerDownload = (key: DownloadArtifactKey) => {
    const artifact = resolveDownloadArtifact(DOWNLOAD_CONFIG, key);
    if (artifact.isDirectDownloadReady) {
      const link = document.createElement('a');
      link.href = artifact.url;
      link.download = artifact.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    setActiveDownload(artifact);
  };

  return (
    <div className="min-h-screen bg-[#F1F7F3] dark:bg-[#07100C] text-[#0A1B12] dark:text-[#EEF6F0] transition-colors duration-150">
      <Navbar
        t={t}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        <HeroSection
          t={t}
          ledger={ledger}
          privacyHidden={privacyHidden}
          onTogglePrivacy={() => setPrivacyHidden((prev) => !prev)}
          onConfirmPayment={handleConfirmPayment}
          onResetDemo={handleResetDemo}
          onTriggerDownload={handleTriggerDownload}
        />

        <FeaturesSection t={t} />

        <PlatformPreviewSection
          t={t}
          ledger={ledger}
          privacyHidden={privacyHidden}
        />

        <SyncArchitectureSection t={t} />

        <DownloadCenterSection
          t={t}
          onTriggerDownload={handleTriggerDownload}
        />

        <InstallGuideSection t={t} />

        <FaqSection t={t} />
      </main>

      <Footer t={t} />

      <DownloadStatusDialog
        artifact={activeDownload}
        t={t}
        onClose={() => setActiveDownload(null)}
      />
    </div>
  );
}
