export type LanguageCode = 'en' | 'ml' | 'ar';

export interface TranslationBundle {
  code: LanguageCode;
  nativeLabel: string;
  dir: 'ltr' | 'rtl';
  tagline: string;
  nav: {
    features: string;
    cashSources: string;
    syncOffline: string;
    download: string;
    howToInstall: string;
    faq: string;
    downloadFree: string;
    toggleTheme: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    androidCta: string;
    androidSub: string;
    windowsCta: string;
    windowsSub: string;
    trustItems: string[];
    mockupHint: string;
    privacyHide: string;
    privacyShow: string;
    resetDemo: string;
    syncedNotice: string;
  };
  features: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: Array<{
      id: string;
      number: string;
      title: string;
      description: string;
      highlight?: string;
    }>;
  };
  preview: {
    eyebrow: string;
    heading: string;
    subheading: string;
    platformWindows: string;
    platformAndroid: string;
    platformBoth: string;
    screens: {
      dashboard: string;
      cashSources: string;
      calendar: string;
      analytics: string;
    };
    parityTitle: string;
    paritySubtitle: string;
    colFeature: string;
    colAndroid: string;
    colWindows: string;
    parityRows: Array<{
      feature: string;
      detail: string;
      android: string;
      windows: string;
    }>;
  };
  sync: {
    eyebrow: string;
    heading: string;
    subheading: string;
    diagramLocalTitle: string;
    diagramLocalSub: string;
    diagramCloudTitle: string;
    diagramCloudSub: string;
    diagramDevicesTitle: string;
    diagramDevicesSub: string;
    diagramGuestNote: string;
    pillars: Array<{
      title: string;
      description: string;
    }>;
  };
  download: {
    eyebrow: string;
    heading: string;
    subheading: string;
    androidTitle: string;
    androidFormat: string;
    androidButton: string;
    androidNotes: string[];
    windowsTitle: string;
    windowsFormat: string;
    windowsButton: string;
    windowsMsiButton: string;
    windowsNotes: string[];
    versionLabel: string;
    sizeLabel: string;
    requirementLabel: string;
    configNote: string;
  };
  install: {
    eyebrow: string;
    heading: string;
    subheading: string;
    tabAndroid: string;
    tabWindows: string;
    androidSteps: Array<{ title: string; detail: string }>;
    windowsSteps: Array<{ title: string; detail: string }>;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: Array<{ question: string; answer: string }>;
  };
  footer: {
    links: {
      androidApk: string;
      windowsExe: string;
      features: string;
      installGuide: string;
      privacySecurity: string;
    };
    copyright: string;
    availability: string;
  };
  downloadDrawer: {
    readyTitle: string;
    configTitle: string;
    configBody: string;
    configuredPath: string;
    close: string;
    viewInstallSteps: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    code: 'en',
    nativeLabel: 'English',
    dir: 'ltr',
    tagline: 'YOUR MONEY. YOUR CONTROL.',
    nav: {
      features: 'Features',
      cashSources: 'Cash Sources',
      syncOffline: 'Sync & Offline',
      download: 'Download',
      howToInstall: 'How to Install',
      faq: 'FAQ',
      downloadFree: 'Download Free',
      toggleTheme: 'Toggle color theme',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      headlineLine1: 'Your Money. Your Control.',
      headlineLine2: 'Now on Android & Windows.',
      subheadline:
        'Track wallets, custom Cash Sources, pending & partial payments, savings, debts, and budgets — 100% offline-first with instant private cloud sync across your phone and PC.',
      androidCta: 'Download for Android (.APK)',
      androidSub: 'Android 8.0+ · Direct APK',
      windowsCta: 'Download for Windows (.EXE)',
      windowsSub: 'Windows 10/11 (64-bit) · Native Desktop App',
      trustItems: [
        '100% Offline-First SQLite',
        'Zero-Trust Private Cloud Sync',
        'Guest Mode Supported',
        'English · മലയാളം · العربية (RTL)',
      ],
      mockupHint: 'Live interactive preview — confirm a pending payment to watch both devices update together',
      privacyHide: 'Hide balances',
      privacyShow: 'Show balances',
      resetDemo: 'Reset sample',
      syncedNotice: 'Synced across Android & Windows',
    },
    features: {
      eyebrow: 'Complete Financial Suite',
      heading: 'Every tool you need, built identically for phone and desktop',
      subheading:
        'Wallettoᵐᵗ separates real wallet balances from pending client or student earnings, keeping your numbers accurate offline and online.',
      items: [
        {
          id: 'cash-sources',
          number: '01',
          title: 'Custom Cash Sources',
          highlight: 'Signature Feature',
          description:
            'Create unlimited income streams — Teaching, Freelancing, Barber, Designing, Photography, or Business — each with its own icon, color, and dedicated dashboard showing Total Earnings, Received, Pending, and Overdue.',
        },
        {
          id: 'pending-partial',
          number: '02',
          title: 'Pending & Partial Payment Tracking',
          highlight: 'Zero Balance Inflation',
          description:
            'Track client and student dues across PENDING, PARTIALLY RECEIVED, RECEIVED, and OVERDUE states. Pending money never inflates your available wallet balance, and confirming full or partial receipts credits your chosen wallet accurately once.',
        },
        {
          id: 'calendar',
          number: '03',
          title: 'Expected Payment Calendar',
          description:
            'Interactive calendar showing upcoming, pending, received, and overdue payments with instant source-wise and person-wise filtering.',
        },
        {
          id: 'multi-wallet',
          number: '04',
          title: 'Multi-Wallet & Internal Transfers',
          description:
            'Manage Cash, Bank, UPI, and Card wallets with real-time balances and clean wallet-to-wallet internal transfers that never skew income or expense totals.',
        },
        {
          id: 'folders-categories',
          number: '05',
          title: 'Income Folders & Expense Categories',
          description:
            'Organize regular and project income folders alongside customizable daily spending categories with instant search and date filtering.',
        },
        {
          id: 'savings',
          number: '06',
          title: 'Savings Goals',
          description:
            'Set target amounts and target dates, monitor visual progress, and record wallet-linked contributions or withdrawals with full ledger history.',
        },
        {
          id: 'debts',
          number: '07',
          title: 'Lending & Borrowing (Debts)',
          description:
            'Track money lent to friends or clients and money borrowed, supporting partial or full repayments with accurate remaining balance calculation.',
        },
        {
          id: 'budgets',
          number: '08',
          title: 'Smart Budgets & Alerts',
          description:
            'Configure monthly, weekly, or custom spending budgets with automatic 50%, 75%, 90%, and 100% threshold alerts before you overspend.',
        },
        {
          id: 'analytics',
          number: '09',
          title: 'Visual Analytics & Reports',
          description:
            'Inspect cash flow charts, expense category breakdowns, and financial health metrics, with 1-click Excel (CSV) export, Print/PDF reports, and full JSON Backup & Restore.',
        },
        {
          id: 'privacy-i18n',
          number: '10',
          title: 'Privacy, Security & Localization',
          description:
            'Protect access with an App Lock PIN, 1-click Balance Privacy Hide (••••), Dark/Light theme, and instant in-app switching across English, Malayalam (മലയാളം), and Arabic (العربية with full RTL).',
        },
      ],
    },
    preview: {
      eyebrow: 'Android & Windows Desktop',
      heading: 'Same speed, same structure, 100% feature parity',
      subheading:
        'Switch between screens and platforms below to inspect how Wallettoᵐᵗ adapts natively to both mobile touch workflows and wide desktop monitors.',
      platformWindows: 'Windows Desktop',
      platformAndroid: 'Android Mobile',
      platformBoth: 'Side by Side',
      screens: {
        dashboard: 'Dashboard',
        cashSources: 'Cash Sources',
        calendar: 'Payment Calendar',
        analytics: 'Analytics',
      },
      parityTitle: '100% Feature Parity Verification',
      paritySubtitle: 'Every database collection, calculation rule, and export tool works identically across Android (.apk) and Windows (.exe / .msi).',
      colFeature: 'Capability',
      colAndroid: 'Android (.APK)',
      colWindows: 'Windows (.EXE / .MSI)',
      parityRows: [
        {
          feature: 'Offline SQLite Storage Engine',
          detail: 'All 16 financial collections stored locally first',
          android: 'Included',
          windows: 'Included',
        },
        {
          feature: 'Custom Cash Sources & Partial Receipts',
          detail: 'Pending never inflates available wallet balance',
          android: 'Included',
          windows: 'Included',
        },
        {
          feature: 'Expected Payment Calendar & Filters',
          detail: 'Source-wise and person-wise due tracking',
          android: 'Included',
          windows: 'Included',
        },
        {
          feature: 'Multi-Wallet, Savings, Debts & Budgets',
          detail: 'Internal transfers + 50/75/90/100% budget alerts',
          android: 'Included',
          windows: 'Included',
        },
        {
          feature: 'Reports, CSV Export, PDF Print & JSON Backup',
          detail: 'Full offline export and 1-click restore',
          android: 'Included',
          windows: 'Included',
        },
        {
          feature: 'PIN Lock, Balance Hide & EN / ML / AR (RTL)',
          detail: 'Instant in-app language & theme switching',
          android: 'Included',
          windows: 'Included',
        },
      ],
    },
    sync: {
      eyebrow: 'Offline-First Architecture',
      heading: 'Built to work without internet. Ready to sync when you are.',
      subheading:
        'Your financial ledger lives directly on your device in SQLite. Cloud sync is strictly private, optional, and never interrupts an entry.',
      diagramLocalTitle: 'Local SQLite Ledger',
      diagramLocalSub: 'Instant writes on phone or PC — zero network wait, works offline even after sign-in',
      diagramCloudTitle: 'Zero-Trust Private Sync',
      diagramCloudSub: 'Per-UID isolated security rules syncing all 16 financial collections automatically',
      diagramDevicesTitle: 'Android + Windows Synced',
      diagramDevicesSub: 'Sign in with the same Google account on both devices for seamless reconciliation',
      diagramGuestNote: 'Prefer 100% local only? Continue as Guest with zero account required — migrate records later anytime.',
      pillars: [
        {
          title: 'Works 100% Offline Even After Login',
          description:
            'Every wallet entry, Cash Source receipt, and budget edit writes directly to local SQLite first — never blocked by slow or absent internet.',
        },
        {
          title: 'Direct 1-Click Google Sign-In',
          description:
            'Sign in with the same Google account on Android and Windows to keep all 16 financial collections synchronized whenever a connection is available.',
        },
        {
          title: 'Continue as Guest Anytime',
          description:
            'Use every feature locally with zero sign-up required. If you choose to sign in later, your guest records migrate cleanly without loss.',
        },
        {
          title: 'Strict Account Isolation & Data Protection',
          description:
            'Zero-trust per-UID security rules ensure no one else can ever access your records. Local data is never wiped on sign-out, failed sync, or offline launch.',
        },
      ],
    },
    download: {
      eyebrow: 'Official Releases',
      heading: 'Download Wallettoᵐᵗ for Android and Windows',
      subheading:
        'Direct, clean native installers with no subscription lock-in. Install on your phone, your PC, or both.',
      androidTitle: 'Wallettoᵐᵗ for Android',
      androidFormat: 'Direct APK Package (.apk)',
      androidButton: 'Download Android APK',
      androidNotes: [
        'Full offline SQLite engine & Google Sync',
        'Supports English, മലയാളം & العربية (RTL)',
        'PIN Lock & instant Balance Privacy Hide',
      ],
      windowsTitle: 'Wallettoᵐᵗ for Windows Desktop',
      windowsFormat: 'NSIS Setup Installer (.exe) + MSI Package',
      windowsButton: 'Download Windows Installer (.EXE)',
      windowsMsiButton: 'Alternative: Windows MSI (.MSI)',
      windowsNotes: [
        'Native desktop layout for wide monitors',
        '1-click Excel (CSV), Print/PDF & JSON Backup',
        'Auto-syncs with Wallettoᵐᵗ Android via Google Sign-In',
      ],
      versionLabel: 'Version',
      sizeLabel: 'Size',
      requirementLabel: 'Requires',
      configNote:
        'All installer links, versions, and file sizes are managed from a single top-level DOWNLOAD_CONFIG object.',
    },
    install: {
      eyebrow: 'Quick Setup',
      heading: 'Step-by-step installation guide',
      subheading:
        'Independently distributed installers take under a minute to set up on Android and Windows.',
      tabAndroid: 'Android (.APK)',
      tabWindows: 'Windows (.EXE / .MSI)',
      androidSteps: [
        {
          title: 'Download the Android APK',
          detail: 'Tap Download Android APK above and wait for Walletto-mt-Android.apk to finish downloading.',
        },
        {
          title: 'Open the Downloaded File',
          detail: 'Tap the downloaded .apk file from your browser downloads bar or your device Files app.',
        },
        {
          title: 'Allow Installation from This Source',
          detail: 'If prompted, tap Settings -> Allow from this source ("Install unknown apps"), then tap Install.',
        },
        {
          title: 'Launch & Choose Sync or Guest Mode',
          detail: 'Open Wallettoᵐᵗ, then either Sign in with Google to sync with Windows or tap Continue as Guest.',
        },
      ],
      windowsSteps: [
        {
          title: 'Download & Run the Windows Installer',
          detail: 'Click Download Windows Installer (.EXE) and double-click the downloaded Walletto-mt-Setup.exe file.',
        },
        {
          title: 'Pass Windows SmartScreen',
          detail: 'If Windows SmartScreen appears, click More info -> Run anyway (standard for independently distributed desktop apps).',
        },
        {
          title: 'Complete the Setup Wizard',
          detail: 'Follow the quick installer steps and launch Wallettoᵐᵗ Desktop from your Desktop shortcut or Start Menu.',
        },
        {
          title: 'Sync with Your Phone or Stay Offline',
          detail: 'Click Sign in with Google using the same Google account as your Android phone to sync automatically, or continue offline as Guest.',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions & Answers',
      heading: 'Frequently asked questions',
      subheading: 'Everything you should know about offline storage, cross-device sync, pending balances, and privacy.',
      items: [
        {
          question: 'Does Wallettoᵐᵗ work without internet?',
          answer:
            'Yes. Wallettoᵐᵗ is 100% offline-first on both Android and Windows using a local SQLite database. Every transaction, Cash Source update, budget check, and report works seamlessly without an internet connection — even after you have signed in.',
        },
        {
          question: 'Will my Android and Windows PC stay in sync?',
          answer:
            'Yes. Sign in with the same Google account on both your Android phone and Windows PC to automatically synchronize all 16 financial collections — including wallets, Cash Sources, pending & partial payments, savings goals, debts, and budgets — whenever internet is available.',
        },
        {
          question: 'Are pending Cash Source earnings added to my wallet balance?',
          answer:
            'No. Pending and overdue Cash Source payments are tracked separately so your available wallet balance is never inflated by unpaid invoices or fees. Only when you record a partial payment or confirm full receipt is that exact received amount credited once to your chosen wallet.',
        },
        {
          question: 'Is my financial data private?',
          answer:
            'Yes. Cloud sync enforces strict zero-trust per-UID account isolation so nobody else can access your records. You can also run 100% locally in Guest Mode with zero cloud account, enable the App Lock PIN, and hide amounts on screen with 1-click Balance Privacy Hide (••••).',
        },
        {
          question: 'Which languages are supported?',
          answer:
            'Wallettoᵐᵗ supports instant in-app switching between English, Malayalam (മലയാളം), and Arabic (العربية) with full right-to-left (RTL) interface support on both Android and Windows.',
        },
      ],
    },
    footer: {
      links: {
        androidApk: 'Android APK',
        windowsExe: 'Windows EXE',
        features: 'Features',
        installGuide: 'Install Guide',
        privacySecurity: 'Privacy & Security',
      },
      copyright: '© 2026 Wallettoᵐᵗ. All rights reserved.',
      availability: 'Native on Android (.apk) & Windows Desktop (.exe / .msi)',
    },
    downloadDrawer: {
      readyTitle: 'Download Started',
      configTitle: 'Installer Package Target Ready',
      configBody:
        'Your release package slot is configured and wired. Place the installer file in public/downloads/ (or paste a GitHub Release URL in src/config/downloadConfig.ts and set filesReady: true) to begin direct browser downloads immediately.',
      configuredPath: 'Configured download target',
      close: 'Close',
      viewInstallSteps: 'View Install Guide',
    },
  },

  ml: {
    code: 'ml',
    nativeLabel: 'മലയാളം',
    dir: 'ltr',
    tagline: 'നിങ്ങളുടെ പണം. നിങ്ങളുടെ നിയന്ത്രണം.',
    nav: {
      features: 'സവിശേഷതകൾ',
      cashSources: 'ക്യാഷ് സോഴ്സുകൾ',
      syncOffline: 'ഓഫ്‌ലൈൻ & സിങ്ക്',
      download: 'ഡൗൺലോഡ്',
      howToInstall: 'ഇൻസ്റ്റാൾ ഗൈഡ്',
      faq: 'ചോദ്യങ്ങൾ',
      downloadFree: 'സൗജന്യമായി ഡൗൺലോഡ് ചെയ്യുക',
      toggleTheme: 'തീം മാറ്റുക',
      openMenu: 'മെനു തുറക്കുക',
      closeMenu: 'മെനു അടയ്ക്കുക',
    },
    hero: {
      headlineLine1: 'നിങ്ങളുടെ പണം. നിങ്ങളുടെ നിയന്ത്രണം.',
      headlineLine2: 'ഇപ്പോൾ Android & Windows-ൽ.',
      subheadline:
        'വാലറ്റുകൾ, കസ്റ്റം ക്യാഷ് സോഴ്സുകൾ, പെൻഡിംഗ് & ഭാഗിക പേയ്മെന്റുകൾ, സേവിംഗ്സ്, കടങ്ങൾ, ബജറ്റുകൾ എന്നിവ 100% ഓഫ്‌ലൈൻ-ഫസ്റ്റ് ആയി ഫോണിലും പിസിയിലും സുരക്ഷിതമായി കൈകാര്യം ചെയ്യുക.',
      androidCta: 'Android-നായി ഡൗൺലോഡ് (.APK)',
      androidSub: 'Android 8.0+ · നേരിട്ടുള്ള APK',
      windowsCta: 'Windows-നായി ഡൗൺലോഡ് (.EXE)',
      windowsSub: 'Windows 10/11 (64-bit) · ഡെസ്ക്ടോപ്പ് ആപ്പ്',
      trustItems: [
        '100% ഓഫ്‌ലൈൻ-ഫസ്റ്റ് SQLite',
        'സ്വകാര്യ ക്ലൗഡ് സിങ്ക്',
        'ഗസ്റ്റ് മോഡ് പിന്തുണ',
        'English · മലയാളം · العربية (RTL)',
      ],
      mockupHint: 'തത്സമയ പ്രിവ്യൂ — പെൻഡിംഗ് പേയ്മെന്റ് സ്ഥിരീകരിച്ച് രണ്ട് ഉപകരണങ്ങളും ഒന്നിച്ച് അപ്ഡേറ്റ് ആകുന്നത് കാണുക',
      privacyHide: 'ബാലൻസ് മറയ്ക്കുക',
      privacyShow: 'ബാലൻസ് കാണിക്കുക',
      resetDemo: 'റീസെറ്റ്',
      syncedNotice: 'Android & Windows സിങ്ക് ചെയ്തു',
    },
    features: {
      eyebrow: 'സമ്പൂർണ്ണ ഫിനാൻസ് സ്യൂട്ട്',
      heading: 'ഫോണിലും കമ്പ്യൂട്ടറിലും ഒരേ മികവോടെ എല്ലാ ഫീച്ചറുകളും',
      subheading:
        'യഥാർത്ഥ വാലറ്റ് ബാലൻസും കിട്ടാനുള്ള പെൻഡിംഗ് തുകയും വേർതിരിച്ച് കണക്കാക്കുന്നതിനാൽ നിങ്ങളുടെ കണക്കുകൾ എപ്പോഴും കൃത്യമായിരിക്കും.',
      items: [
        {
          id: 'cash-sources',
          number: '01',
          title: 'കസ്റ്റം ക്യാഷ് സോഴ്സുകൾ',
          highlight: 'പ്രധാന ഫീച്ചർ',
          description:
            'ടീച്ചിംഗ്, ഫ്രീലാൻസിംഗ്, ബാർബർ, ഡിസൈനിംഗ്, ഫോട്ടോഗ്രാഫി, ബിസിനസ് തുടങ്ങി എത്ര വരുമാന മാർഗ്ഗങ്ങളും പ്രത്യേക ഡാഷ്ബോർഡോടെ സൃഷ്ടിക്കുക.',
        },
        {
          id: 'pending-partial',
          number: '02',
          title: 'പെൻഡിംഗ് & ഭാഗിക പേയ്മെന്റ് ട്രാക്കിംഗ്',
          highlight: 'കൃത്യമായ ബാലൻസ്',
          description:
            'PENDING, PARTIALLY RECEIVED, RECEIVED, OVERDUE സ്റ്റാറ്റസുകളിൽ കുടിശ്ശിക ട്രാക്ക് ചെയ്യുക. കിട്ടാത്ത തുക ഒരിക്കലും വാലറ്റ് ബാലൻസിൽ കൂട്ടില്ല.',
        },
        {
          id: 'calendar',
          number: '03',
          title: 'പ്രതീക്ഷിക്കുന്ന പേയ്മെന്റ് കലണ്ടർ',
          description:
            'വരാനിരിക്കുന്നതും പെൻഡിംഗ് ആയതും ലഭിച്ചതുമായ പേയ്മെന്റുകൾ വ്യക്തിയും സോഴ്സും അനുസരിച്ച് കലണ്ടറിൽ കാണാം.',
        },
        {
          id: 'multi-wallet',
          number: '04',
          title: 'മൾട്ടി-വാലറ്റ് & ഇന്റേണൽ ട്രാൻസ്ഫറുകൾ',
          description:
            'ക്യാഷ്, ബാങ്ക്, UPI, കാർഡ് വാലറ്റുകൾ തത്സമയ ബാലൻസോടെയും വാലറ്റ്-ടു-വാലറ്റ് ട്രാൻസ്ഫറുകളോടെയും നിയന്ത്രിക്കുക.',
        },
        {
          id: 'folders-categories',
          number: '05',
          title: 'ഇൻകം ഫോൾഡറുകളും ചെലവ് വിഭാഗങ്ങളും',
          description:
            'സ്ഥിര വരുമാനവും പ്രോജക്ട് വരുമാനവും ദൈനംദിന ചെലവ് വിഭാഗങ്ങളും വേഗത്തിലുള്ള സെർച്ചോടെ ക്രമീകരിക്കുക.',
        },
        {
          id: 'savings',
          number: '06',
          title: 'സേവിംഗ്സ് ലക്ഷ്യങ്ങൾ',
          description:
            'ലക്ഷ്യ തുകയും തീയതിയും നിശ്ചയിച്ച് വാലറ്റുമായി ബന്ധിപ്പിച്ച നിക്ഷേപങ്ങളും പിൻവലിക്കലുകളും ട്രാക്ക് ചെയ്യുക.',
        },
        {
          id: 'debts',
          number: '07',
          title: 'കടം കൊടുത്തതും വാങ്ങിയതും',
          description:
            'മറ്റുള്ളവർക്ക് കൊടുത്തതും വാങ്ങിയതുമായ പണം ഭാഗികവും പൂർണ്ണവുമായ തിരിച്ചടവുകളോടെ കൃത്യമായി രേഖപ്പെടുത്തുക.',
        },
        {
          id: 'budgets',
          number: '08',
          title: 'സ്മാർട്ട് ബജറ്റുകളും അലേർട്ടുകളും',
          description:
            '50%, 75%, 90%, 100% ചെലവ് പരിധികളിൽ ഓട്ടോമാറ്റിക് മുന്നറിയിപ്പുകളോടെ പ്രതിമാസ/പ്രതിവാര ബജറ്റുകൾ തയ്യാറാക്കുക.',
        },
        {
          id: 'analytics',
          number: '09',
          title: 'അനലിറ്റിക്സ് & റിപ്പോർട്ടുകൾ',
          description:
            'ക്യാഷ് ഫ്ലോ ചാർട്ടുകൾ, 1-ക്ലിക്ക് Excel (CSV) എക്സ്പോർട്ട്, Print/PDF റിപ്പോർട്ടുകൾ, പൂർണ്ണ JSON ബാക്കപ്പ് & റീസ്റ്റോർ.',
        },
        {
          id: 'privacy-i18n',
          number: '10',
          title: 'സ്വകാര്യത, സുരക്ഷ & ഭാഷകൾ',
          description:
            'ആപ്പ് ലോക്ക് PIN, ബാലൻസ് മറയ്ക്കൽ (••••), ഡാർക്ക്/ലൈറ്റ് തീം, English, മലയാളം, العربية (RTL) ഭാഷാ മാറ്റം.',
        },
      ],
    },
    preview: {
      eyebrow: 'Android & Windows ഡെസ്ക്ടോപ്പ്',
      heading: 'ഒരേ വേഗത, ഒരേ ഘടന, 100% ഫീച്ചർ സമാനത',
      subheading:
        'മൊബൈലിലും വിൻഡോസ് ഡെസ്ക്ടോപ്പിലും Wallettoᵐᵗ എങ്ങനെ പ്രവർത്തിക്കുന്നു എന്ന് താഴെ പരിശോധിക്കുക.',
      platformWindows: 'Windows ഡെസ്ക്ടോപ്പ്',
      platformAndroid: 'Android മൊബൈൽ',
      platformBoth: 'രണ്ടും ഒന്നിച്ച്',
      screens: {
        dashboard: 'ഡാഷ്ബോർഡ്',
        cashSources: 'ക്യാഷ് സോഴ്സുകൾ',
        calendar: 'പേയ്മെന്റ് കലണ്ടർ',
        analytics: 'അനലിറ്റിക്സ്',
      },
      parityTitle: '100% ഫീച്ചർ സമാനത താരതമ്യം',
      paritySubtitle: 'എല്ലാ ഫീച്ചറുകളും Android (.apk) ആപ്പിലും Windows (.exe / .msi) ആപ്പിലും ഒരുപോലെ പ്രവർത്തിക്കുന്നു.',
      colFeature: 'സവിശേഷത',
      colAndroid: 'Android (.APK)',
      colWindows: 'Windows (.EXE / .MSI)',
      parityRows: [
        { feature: 'ഓഫ്‌ലൈൻ SQLite ഡാറ്റാബേസ്', detail: '16 ഫിനാൻഷ്യൽ ശേഖരങ്ങളും ആദ്യം ഉപകരണത്തിൽ സേവ് ചെയ്യുന്നു', android: 'ലഭ്യമാണ്', windows: 'ലഭ്യമാണ്' },
        { feature: 'കസ്റ്റം ക്യാഷ് സോഴ്സുകൾ & ഭാഗിക പേയ്മെന്റ്', detail: 'പെൻഡിംഗ് തുക വാലറ്റ് ബാലൻസിൽ കൂട്ടില്ല', android: 'ലഭ്യമാണ്', windows: 'ലഭ്യമാണ്' },
        { feature: 'പേയ്മെന്റ് കലണ്ടർ & ഫിൽട്ടറുകൾ', detail: 'സോഴ്സ്, വ്യക്തി അടിസ്ഥാനത്തിൽ ട്രാക്കിംഗ്', android: 'ലഭ്യമാണ്', windows: 'ലഭ്യമാണ്' },
        { feature: 'മൾട്ടി-വാലറ്റ്, സേവിംഗ്സ്, കടങ്ങൾ & ബജറ്റുകൾ', detail: '50/75/90/100% ബജറ്റ് അലേർട്ടുകൾ', android: 'ലഭ്യമാണ്', windows: 'ലഭ്യമാണ്' },
        { feature: 'CSV എക്സ്പോർട്ട്, PDF പ്രിന്റ് & JSON ബാക്കപ്പ്', detail: 'ഓഫ്‌ലൈൻ എക്സ്പോർട്ടും റീസ്റ്റോറും', android: 'ലഭ്യമാണ്', windows: 'ലഭ്യമാണ്' },
        { feature: 'PIN ലോക്ക്, ബാലൻസ് ഹൈഡ് & EN/ML/AR', detail: 'ഉടനടി ഭാഷയും തീമും മാറ്റാം', android: 'ലഭ്യമാണ്', windows: 'ലഭ്യമാണ്' },
      ],
    },
    sync: {
      eyebrow: 'ഓഫ്‌ലൈൻ-ഫസ്റ്റ് ആർക്കിടെക്ചർ',
      heading: 'ഇന്റർനെറ്റ് ഇല്ലാതെ പ്രവർത്തിക്കും. ഓൺലൈൻ ആകുമ്പോൾ സിങ്ക് ചെയ്യും.',
      subheading:
        'നിങ്ങളുടെ കണക്കുകൾ ആദ്യം ഉപകരണത്തിലെ SQLite-ൽ സുരക്ഷിതമായി സൂക്ഷിക്കുന്നു. ക്ലൗഡ് സിങ്ക് പൂർണ്ണമായും സ്വകാര്യമാണ്.',
      diagramLocalTitle: 'ലോക്കൽ SQLite ലെഡ്ജർ',
      diagramLocalSub: 'ഇന്റർനെറ്റ് കാത്തുനിൽക്കാതെ ഉടനടി സേവ് ചെയ്യുന്നു',
      diagramCloudTitle: 'സ്വകാര്യ ക്ലൗഡ് സിങ്ക്',
      diagramCloudSub: 'ഓരോ ഉപയോക്താവിനും വേറിട്ട സുരക്ഷാ നിയമങ്ങൾ',
      diagramDevicesTitle: 'Android + Windows സിങ്ക്',
      diagramDevicesSub: 'ഒരേ Google അക്കൗണ്ട് ഉപയോഗിച്ച് രണ്ട് ഉപകരണങ്ങളും സിങ്ക് ചെയ്യുക',
      diagramGuestNote: 'അക്കൗണ്ട് ഇല്ലാതെ ഉപയോഗിക്കണോ? ഗസ്റ്റ് മോഡിൽ പൂർണ്ണമായും ഓഫ്‌ലൈനായി തുടങ്ങാം.',
      pillars: [
        { title: 'ലോഗിൻ ചെയ്ത ശേഷവും 100% ഓഫ്‌ലൈൻ', description: 'എല്ലാ ഇടപാടുകളും ആദ്യം ലോക്കൽ SQLite-ൽ സേവ് ചെയ്യുന്നു.' },
        { title: '1-ക്ലിക്ക് Google സൈൻ-ഇൻ', description: 'Android-ലും Windows-ലും ഒരേ Google അക്കൗണ്ട് ഉപയോഗിച്ച് എല്ലാ 16 ശേഖരങ്ങളും സിങ്ക് ചെയ്യുക.' },
        { title: 'എപ്പോൾ വേണമെങ്കിലും ഗസ്റ്റ് മോഡ്', description: 'അക്കൗണ്ട് ഇല്ലാതെ എല്ലാ ഫീച്ചറുകളും ഉപയോഗിക്കുക, പിന്നീട് സിങ്കിലേക്ക് മാറ്റാം.' },
        { title: 'കർശന അക്കൗണ്ട് സുരക്ഷ', description: 'നിങ്ങളുടെ ഡാറ്റ മറ്റാർക്കും കാണാനാകില്ല; സൈൻ-ഔട്ട് ചെയ്താലും ലോക്കൽ ഡാറ്റ നഷ്ടപ്പെടില്ല.' },
      ],
    },
    download: {
      eyebrow: 'ഔദ്യോഗിക പതിപ്പുകൾ',
      heading: 'Android-നും Windows-നുമായി Wallettoᵐᵗ ഡൗൺലോഡ് ചെയ്യുക',
      subheading: 'സബ്സ്ക്രിപ്ഷൻ തടസ്സങ്ങളില്ലാത്ത നേരിട്ടുള്ള നേറ്റീവ് ഇൻസ്റ്റാളറുകൾ.',
      androidTitle: 'Android-നുള്ള Wallettoᵐᵗ',
      androidFormat: 'നേരിട്ടുള്ള APK പാക്കേജ് (.apk)',
      androidButton: 'Android APK ഡൗൺലോഡ് ചെയ്യുക',
      androidNotes: [
        'പൂർണ്ണ ഓഫ്‌ലൈൻ SQLite & Google സിങ്ക്',
        'English, മലയാളം & العربية (RTL) പിന്തുണ',
        'PIN ലോക്കും ബാലൻസ് മറയ്ക്കലും',
      ],
      windowsTitle: 'Windows ഡെസ്ക്ടോപ്പിനുള്ള Wallettoᵐᵗ',
      windowsFormat: 'NSIS സെറ്റപ്പ് (.exe) + MSI പാക്കേജ്',
      windowsButton: 'Windows ഇൻസ്റ്റാളർ (.EXE) ഡൗൺലോഡ്',
      windowsMsiButton: 'മറ്റൊരു ഓപ്ഷൻ: Windows MSI (.MSI)',
      windowsNotes: [
        'വലിയ സ്ക്രീനുകൾക്കായുള്ള നേറ്റീവ് ഡെസ്ക്ടോപ്പ് ലേഔട്ട്',
        '1-ക്ലിക്ക് CSV, Print/PDF & JSON ബാക്കപ്പ്',
        'Android ആപ്പുമായി Google വഴി ഓട്ടോമാറ്റിക് സിങ്ക്',
      ],
      versionLabel: 'പതിപ്പ്',
      sizeLabel: 'വലിപ്പം',
      requirementLabel: 'ആവശ്യകത',
      configNote: 'എല്ലാ ഡൗൺലോഡ് ലിങ്കുകളും ഒരൊറ്റ DOWNLOAD_CONFIG ഫയലിലൂടെ മാറ്റാൻ സാധിക്കും.',
    },
    install: {
      eyebrow: 'വേഗത്തിലുള്ള സജ്ജീകരണം',
      heading: 'ഘട്ടം ഘട്ടമായുള്ള ഇൻസ്റ്റലേഷൻ ഗൈഡ്',
      subheading: 'Android-ലും Windows-ലും ഒരു മിനിറ്റിനുള്ളിൽ ഇൻസ്റ്റാൾ ചെയ്യാം.',
      tabAndroid: 'Android (.APK)',
      tabWindows: 'Windows (.EXE / .MSI)',
      androidSteps: [
        { title: 'Android APK ഡൗൺലോഡ് ചെയ്യുക', detail: 'Download Android APK ബട്ടണിൽ അമർത്തി ഫയൽ പൂർണ്ണമായി ഡൗൺലോഡ് ആകുന്നതുവരെ കാത്തിരിക്കുക.' },
        { title: 'ഫയൽ തുറക്കുക', detail: 'ബ്രൗസർ ഡൗൺലോഡുകളിൽ നിന്നോ Files ആപ്പിൽ നിന്നോ .apk ഫയൽ തുറക്കുക.' },
        { title: 'ഇൻസ്റ്റാൾ അനുമതി നൽകുക', detail: 'ആവശ്യപ്പെട്ടാൽ Settings -> Allow from this source ("Install unknown apps") ഓൺ ചെയ്ത് Install അമർത്തുക.' },
        { title: 'ആപ്പ് തുറന്ന് തുടങ്ങുക', detail: 'Wallettoᵐᵗ തുറന്ന് Google സൈൻ-ഇൻ ചെയ്യുകയോ Continue as Guest തിരഞ്ഞെടുക്കുകയോ ചെയ്യുക.' },
      ],
      windowsSteps: [
        { title: 'Windows ഇൻസ്റ്റാളർ ഡൗൺലോഡ് ചെയ്യുക', detail: 'Download Windows Installer (.EXE) ക്ലിക്ക് ചെയ്ത് ഡൗൺലോഡ് ചെയ്ത .exe ഫയലിൽ ഡബിൾ-ക്ലിക്ക് ചെയ്യുക.' },
        { title: 'Windows SmartScreen കടന്നുപോകുക', detail: 'SmartScreen സന്ദേശം വന്നാൽ More info -> Run anyway ക്ലിക്ക് ചെയ്യുക.' },
        { title: 'സെറ്റപ്പ് വിസാർഡ് പൂർത്തിയാക്കുക', detail: 'ലളിതമായ നിർദ്ദേശങ്ങൾ പിന്തുടർന്ന് Desktop അല്ലെങ്കിൽ Start Menu-ൽ നിന്ന് Wallettoᵐᵗ തുറക്കുക.' },
        { title: 'ഫോണുമായി സിങ്ക് ചെയ്യുക', detail: 'ഫോണിലെ അതേ Google അക്കൗണ്ട് ഉപയോഗിച്ച് Sign in ചെയ്യുക, അല്ലെങ്കിൽ Guest ആയി ഓഫ്‌ലൈനിൽ ഉപയോഗിക്കുക.' },
      ],
    },
    faq: {
      eyebrow: 'ചോദ്യോത്തരങ്ങൾ',
      heading: 'പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ',
      subheading: 'ഓഫ്‌ലൈൻ പ്രവർത്തനം, സിങ്ക്, പെൻഡിംഗ് ബാലൻസ്, സ്വകാര്യത എന്നിവയെക്കുറിച്ച് അറിയേണ്ടതെല്ലാം.',
      items: [
        { question: 'ഇന്റർനെറ്റ് ഇല്ലാതെ Wallettoᵐᵗ പ്രവർത്തിക്കുമോ?', answer: 'അതെ. Android-ലും Windows-ലും ലോക്കൽ SQLite ഉപയോഗിക്കുന്നതിനാൽ 100% ഓഫ്‌ലൈനായി പ്രവർത്തിക്കും.' },
        { question: 'എന്റെ Android ഫോണും Windows പിസിയും സിങ്ക് ആകുമോ?', answer: 'അതെ. രണ്ടിടത്തും ഒരേ Google അക്കൗണ്ട് ഉപയോഗിച്ച് സൈൻ-ഇൻ ചെയ്താൽ എല്ലാ 16 ശേഖരങ്ങളും ഓട്ടോമാറ്റിക്കായി സിങ്ക് ആകും.' },
        { question: 'പെൻഡിംഗ് ക്യാഷ് സോഴ്സ് തുക വാലറ്റ് ബാലൻസിൽ കൂടുമോ?', answer: 'ഇല്ല. പെൻഡിംഗ് തുക പ്രത്യേകം ട്രാക്ക് ചെയ്യും. നിങ്ങൾ തുക ലഭിച്ചതായി സ്ഥിരീകരിക്കുമ്പോൾ മാത്രമേ വാലറ്റ് ബാലൻസിൽ കൂടുകയുള്ളൂ.' },
        { question: 'എന്റെ സാമ്പത്തിക വിവരങ്ങൾ സുരക്ഷിതമാണോ?', answer: 'അതെ. ഓരോ അക്കൗണ്ടിനും വേറിട്ട സുരക്ഷാ നിയമങ്ങളുണ്ട്. കൂടാതെ ഗസ്റ്റ് മോഡ്, PIN ലോക്ക്, ബാലൻസ് മറയ്ക്കൽ എന്നിവയും ലഭ്യമാണ്.' },
        { question: 'ഏതൊക്കെ ഭാഷകൾ ലഭ്യമാണ്?', answer: 'English, മലയാളം, العربية (RTL) എന്നിവ ആപ്പിനുള്ളിൽ തന്നെ ഉടനടി മാറ്റാൻ സാധിക്കും.' },
      ],
    },
    footer: {
      links: {
        androidApk: 'Android APK',
        windowsExe: 'Windows EXE',
        features: 'സവിശേഷതകൾ',
        installGuide: 'ഇൻസ്റ്റാൾ ഗൈഡ്',
        privacySecurity: 'സ്വകാര്യത & സുരക്ഷ',
      },
      copyright: '© 2026 Wallettoᵐᵗ. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
      availability: 'Android (.apk) & Windows Desktop (.exe / .msi)',
    },
    downloadDrawer: {
      readyTitle: 'ഡൗൺലോഡ് ആരംഭിച്ചു',
      configTitle: 'ഇൻസ്റ്റാളർ പാത്ത് സജ്ജമാണ്',
      configBody:
        'നിങ്ങളുടെ APK / EXE / MSI ഫയലുകൾ public/downloads/ ഫോൾഡറിൽ ചേർക്കുകയോ src/config/downloadConfig.ts-ൽ ലിങ്ക് നൽകുകയോ ചെയ്താൽ നേരിട്ട് ഡൗൺലോഡ് ആരംഭിക്കും.',
      configuredPath: 'സജ്ജമാക്കിയ ഡൗൺലോഡ് ലിങ്ക്',
      close: 'അടയ്ക്കുക',
      viewInstallSteps: 'ഇൻസ്റ്റാൾ ഗൈഡ് കാണുക',
    },
  },

  ar: {
    code: 'ar',
    nativeLabel: 'العربية',
    dir: 'rtl',
    tagline: 'أموالك. تحت سيطرتك.',
    nav: {
      features: 'المميزات',
      cashSources: 'مصادر الدخل',
      syncOffline: 'المزامنة والأوفلاين',
      download: 'التحميل',
      howToInstall: 'طريقة التثبيت',
      faq: 'الأسئلة الشائعة',
      downloadFree: 'تحميل مجاني',
      toggleTheme: 'تغيير المظهر',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      headlineLine1: 'أموالك. تحت سيطرتك.',
      headlineLine2: 'الآن على أندرويد وويندوز.',
      subheadline:
        'تتبع المحافظ ومصادر الدخل المخصصة والمدفوعات المعلقة والجزئية والمدخرات والديون والميزانيات — يعمل بدون إنترنت بنسبة 100% مع مزامنة سحابية خاصة بين هاتفك والكمبيوتر.',
      androidCta: 'تحميل لأندرويد (.APK)',
      androidSub: 'أندرويد 8.0+ · ملف APK مباشر',
      windowsCta: 'تحميل لويندوز (.EXE)',
      windowsSub: 'ويندوز 10/11 (64-بت) · تطبيق سطح مكتب أصلي',
      trustItems: [
        'قاعدة بيانات SQLite محلية 100%',
        'مزامنة سحابية خاصة معزولة',
        'دعم وضع الضيف بدون حساب',
        'English · മലയാളം · العربية (RTL)',
      ],
      mockupHint: 'معاينة تفاعلية مباشرة — قم بتأكيد دفعة معلقة لترى تحديث الهاتف والكمبيوتر معاً فوراً',
      privacyHide: 'إخفاء الأرصدة',
      privacyShow: 'إظهار الأرصدة',
      resetDemo: 'إعادة ضبط',
      syncedNotice: 'متزامن بين أندرويد وويندوز',
    },
    features: {
      eyebrow: 'منظومة مالية متكاملة',
      heading: 'كل الأدوات التي تحتاجها بتجربة متطابقة على الهاتف والكمبيوتر',
      subheading:
        'يفصل Wallettoᵐᵗ بين رصيد المحفظة الفعلي والمستحقات المعلقة لدى العملاء أو الطلاب لتبقى أرقامك دقيقة دائماً.',
      items: [
        {
          id: 'cash-sources',
          number: '01',
          title: 'مصادر الدخل المخصصة',
          highlight: 'الميزة الأساسية',
          description:
            'أنشئ مصادر دخل غير محدودة مثل التدريس أو العمل الحر أو التصميم أو التصوير أو التجارة مع لوحة تحكم لكل مصدر تعرض الإجمالي والمستلم والمعلق والمتأخر.',
        },
        {
          id: 'pending-partial',
          number: '02',
          title: 'تتبع المدفوعات المعلقة والجزئية',
          highlight: 'بدون تضخيم للرصيد',
          description:
            'تابع المستحقات بحالات معلق ومستلم جزئياً ومستلم ومتأخر. الأموال المعلقة لا تضخم رصيد محفظتك المتاح أبداً، وعند الاستلام يُضاف المبلغ بدقة مرة واحدة.',
        },
        {
          id: 'calendar',
          number: '03',
          title: 'تقويم المدفوعات المتوقعة',
          description:
            'تقويم تفاعلي يعرض المدفوعات القادمة والمعلقة والمستلمة والمتأخرة مع تصفية فورية حسب المصدر أو الشخص.',
        },
        {
          id: 'multi-wallet',
          number: '04',
          title: 'المحافظ المتعددة والتحويلات الداخلية',
          description:
            'أدر محافظ النقد والبنك والبطاقات بأرصدة لحظية وتحويلات داخلية نظيفة بين المحافظ.',
        },
        {
          id: 'folders-categories',
          number: '05',
          title: 'مجلدات الدخل وفئات المصروفات',
          description:
            'نظم مجلدات الدخل المنتظم والمشاريع مع فئات مصروفات يومية قابلة للتخصيص وبحث فوري.',
        },
        {
          id: 'savings',
          number: '06',
          title: 'أهداف الادخار',
          description:
            'حدد المبالغ والتواريخ المستهدفة وتابع التقدم البصري وسجل المساهمات والسحوبات المرتبطة بالمحافظ.',
        },
        {
          id: 'debts',
          number: '07',
          title: 'الإقراض والاقتراض (الديون)',
          description:
            'سجل المبالغ المُقرضة والمستدانة مع دعم السداد الجزئي والكامل وحساب المتبقي تلقائياً.',
        },
        {
          id: 'budgets',
          number: '08',
          title: 'الميزانيات الذكية والتنبيهات',
          description:
            'ميزانيات شهرية أو أسبوعية أو مخصصة مع تنبيهات تلقائية عند 50% و75% و90% و100% من الحد.',
        },
        {
          id: 'analytics',
          number: '09',
          title: 'التحليلات المرئية والتقارير',
          description:
            'رسوم بيانية للتدفق النقدي وتوزيع المصروفات مع تصدير Excel (CSV) وطباعة PDF ونسخ احتياطي واستعادة JSON.',
        },
        {
          id: 'privacy-i18n',
          number: '10',
          title: 'الخصوصية والأمان واللغات',
          description:
            'قفل التطبيق برمز PIN وإخفاء الأرصدة بنقرة واحدة (••••) والوضع الداكن والفاتح وتبديل فوري بين العربية والإنجليزية والمالايالامية.',
        },
      ],
    },
    preview: {
      eyebrow: 'أندرويد وويندوز لسطح المكتب',
      heading: 'نفس السرعة، نفس البنية، وتكافؤ 100% في المميزات',
      subheading:
        'تنقل بين الشاشات والمنصات أدناه لتشاهد كيف يتكيف Wallettoᵐᵗ بسلاسة مع الهاتف وشاشات الكمبيوتر العريضة.',
      platformWindows: 'ويندوز لسطح المكتب',
      platformAndroid: 'تطبيق أندرويد',
      platformBoth: 'جنباً إلى جنب',
      screens: {
        dashboard: 'لوحة التحكم',
        cashSources: 'مصادر الدخل',
        calendar: 'تقويم المدفوعات',
        analytics: 'التحليلات',
      },
      parityTitle: 'مقارنة تكافؤ المميزات بنسبة 100%',
      paritySubtitle: 'تعمل جميع المجموعات المالية وقواعد الحساب وأدوات التصدير بشكل متطابق على أندرويد وويندوز.',
      colFeature: 'الميزة',
      colAndroid: 'أندرويد (.APK)',
      colWindows: 'ويندوز (.EXE / .MSI)',
      parityRows: [
        { feature: 'محرك SQLite محلي بدون إنترنت', detail: 'حفظ جميع المجموعات المالية الـ 16 محلياً أولاً', android: 'متوفر', windows: 'متوفر' },
        { feature: 'مصادر الدخل والدفعات الجزئية', detail: 'المبالغ المعلقة لا تضخم رصيد المحفظة', android: 'متوفر', windows: 'متوفر' },
        { feature: 'تقويم المدفوعات والتصفية', detail: 'تصفية حسب المصدر أو العميل', android: 'متوفر', windows: 'متوفر' },
        { feature: 'المحافظ والادخار والديون والميزانيات', detail: 'تحويلات داخلية وتنبيهات 50/75/90/100%', android: 'متوفر', windows: 'متوفر' },
        { feature: 'تصدير CSV وطباعة PDF ونسخ JSON', detail: 'تصدير واستعادة كاملة بدون إنترنت', android: 'متوفر', windows: 'متوفر' },
        { feature: 'قفل PIN وإخفاء الرصيد ودعم RTL', detail: 'تبديل فوري للغة والمظهر داخل التطبيق', android: 'متوفر', windows: 'متوفر' },
      ],
    },
    sync: {
      eyebrow: 'معمارية تعمل بدون إنترنت أولاً',
      heading: 'مصمم للعمل بلا إنترنت. جاهز للمزامنة وقتما تشاء.',
      subheading:
        'سجلاتك المالية تُحفظ مباشرة على جهازك في SQLite، والمزامنة السحابية اختيارية ومعزولة تماماً لحسابك فقط.',
      diagramLocalTitle: 'سجل SQLite المحلي',
      diagramLocalSub: 'حفظ فوري على الهاتف أو الكمبيوتر بدون انتظار الشبكة',
      diagramCloudTitle: 'مزامنة خاصة معزولة',
      diagramCloudSub: 'قواعد أمان صارمة لكل مستخدم تزامن الـ 16 مجموعة مالية',
      diagramDevicesTitle: 'أندرويد + ويندوز متزامنان',
      diagramDevicesSub: 'سجّل بنفس حساب Google على الجهازين لمزامنة تلقائية',
      diagramGuestNote: 'تفضل الاستخدام المحلي فقط؟ ابدأ بوضع الضيف بدون أي حساب ويمكنك الترحيل لاحقاً.',
      pillars: [
        { title: 'يعمل أوفلاين 100% حتى بعد تسجيل الدخول', description: 'كل عملية تُحفظ في SQLite المحلي أولاً ولا تتوقف أبداً بسبب ضعف الإنترنت.' },
        { title: 'تسجيل دخول بنقرة واحدة عبر Google', description: 'استخدم نفس حساب Google على أندرويد وويندوز لمزامنة جميع سجلاتك الـ 16 تلقائياً.' },
        { title: 'المتابعة كضيف في أي وقت', description: 'استفد من كامل التطبيق محلياً دون إنشاء حساب، مع إمكانية ترحيل بياناتك لاحقاً.' },
        { title: 'عزل صارم وحماية للبيانات', description: 'قواعد أمان لكل معرّف مستخدم تمنع أي شخص آخر من رؤية بياناتك، ولا تُحذف البيانات المحلية عند تسجيل الخروج.' },
      ],
    },
    download: {
      eyebrow: 'الإصدارات الرسمية',
      heading: 'حمّل Wallettoᵐᵗ لأندرويد وويندوز',
      subheading: 'حزم تثبيت أصلية ومباشرة بدون اشتراكات مقيدة. ثبّته على هاتفك أو حاسوبك أو كليهما.',
      androidTitle: 'Wallettoᵐᵗ لأندرويد',
      androidFormat: 'حزمة APK مباشرة (.apk)',
      androidButton: 'تحميل APK لأندرويد',
      androidNotes: [
        'محرك SQLite كامل بدون إنترنت ومزامنة Google',
        'دعم كامل للعربية (RTL) والإنجليزية والمالايالامية',
        'قفل PIN وإخفاء الرصيد بنقرة واحدة',
      ],
      windowsTitle: 'Wallettoᵐᵗ لويندوز لسطح المكتب',
      windowsFormat: 'مثبّت NSIS (.exe) + حزمة MSI',
      windowsButton: 'تحميل مثبّت ويندوز (.EXE)',
      windowsMsiButton: 'خيار بديل: حزمة ويندوز (.MSI)',
      windowsNotes: [
        'واجهة سطح مكتب أصلية للشاشات العريضة',
        'تصدير Excel (CSV) وطباعة PDF ونسخ احتياطي JSON',
        'مزامنة تلقائية مع تطبيق أندرويد عبر حساب Google',
      ],
      versionLabel: 'الإصدار',
      sizeLabel: 'الحجم',
      requirementLabel: 'المتطلبات',
      configNote: 'جميع روابط التحميل والإصدارات والأحجام قابلة للتعديل من كائن DOWNLOAD_CONFIG واحد.',
    },
    install: {
      eyebrow: 'إعداد سريع',
      heading: 'دليل التثبيت خطوة بخطوة',
      subheading: 'تثبيت سهل وواضح يستغرق أقل من دقيقة على أندرويد وويندوز.',
      tabAndroid: 'أندرويد (.APK)',
      tabWindows: 'ويندوز (.EXE / .MSI)',
      androidSteps: [
        { title: 'تحميل ملف Android APK', detail: 'اضغط على زر تحميل APK لأندرويد وانتظر اكتمال تحميل الملف.' },
        { title: 'فتح الملف المحمّل', detail: 'افتح ملف .apk من قائمة التنزيلات في المتصفح أو تطبيق الملفات.' },
        { title: 'السماح بالتثبيت من هذا المصدر', detail: 'إذا ظهر تنبيه، اختر الإعدادات -> السماح من هذا المصدر ثم اضغط تثبيت.' },
        { title: 'التشغيل واختيار المزامنة أو الضيف', detail: 'افتح Wallettoᵐᵗ وسجّل الدخول بحساب Google للمزامنة أو اختر المتابعة كضيف.' },
      ],
      windowsSteps: [
        { title: 'تحميل وتشغيل مثبّت ويندوز', detail: 'اضغط تحميل مثبّت ويندوز (.EXE) ثم انقر مرتين على ملف التثبيت.' },
        { title: 'تجاوز شاشة Windows SmartScreen', detail: 'عند ظهور شاشة SmartScreen اضغط More info ثم Run anyway.' },
        { title: 'إكمال معالج التثبيت', detail: 'اتبع خطوات التثبيت السريعة وشغّل Wallettoᵐᵗ من سطح المكتب أو قائمة ابدأ.' },
        { title: 'المزامنة مع الهاتف أو العمل أوفلاين', detail: 'سجّل الدخول بنفس حساب Google المستخدم في هاتفك للمزامنة التلقائية أو استمر كضيف.' },
      ],
    },
    faq: {
      eyebrow: 'أسئلة وأجوبة',
      heading: 'الأسئلة الشائعة',
      subheading: 'إجابات واضحة حول العمل بدون إنترنت والمزامنة والأرصدة المعلقة والخصوصية.',
      items: [
        { question: 'هل يعمل Wallettoᵐᵗ بدون إنترنت؟', answer: 'نعم، يعمل بدون إنترنت بنسبة 100% على أندرويد وويندوز عبر قاعدة بيانات SQLite محلية.' },
        { question: 'هل سيبقى هاتفي أندرويد وكمبيوتر ويندوز متزامنين؟', answer: 'نعم، عند تسجيل الدخول بنفس حساب Google تتم مزامنة جميع المحافظ ومصادر الدخل والمعاملات والمدخرات والديون والميزانيات تلقائياً.' },
        { question: 'هل تُضاف أرباح مصادر الدخل المعلقة إلى رصيد المحفظة؟', answer: 'لا، تبقى المبالغ المعلقة منفصلة تماماً ولا تضخم رصيد المحفظة حتى تسجّل استلاماً جزئياً أو كاملاً.' },
        { question: 'هل بياناتي المالية خاصة؟', answer: 'نعم، كل حساب معزول بقواعد أمان صارمة، كما يمكنك استخدام وضع الضيف المحلي بالكامل مع قفل PIN وإخفاء الرصيد.' },
        { question: 'ما اللغات المدعومة؟', answer: 'يدعم الإنجليزية والمالايالامية والعربية مع دعم كامل للاتجاه من اليمين إلى اليسار (RTL).' },
      ],
    },
    footer: {
      links: {
        androidApk: 'ملف أندرويد APK',
        windowsExe: 'مثبّت ويندوز EXE',
        features: 'المميزات',
        installGuide: 'دليل التثبيت',
        privacySecurity: 'الخصوصية والأمان',
      },
      copyright: '© 2026 Wallettoᵐᵗ. جميع الحقوق محفوظة.',
      availability: 'تطبيق أصلي على أندرويد (.apk) وويندوز (.exe / .msi)',
    },
    downloadDrawer: {
      readyTitle: 'بدأ التحميل',
      configTitle: 'رابط حزمة التثبيت جاهز للربط',
      configBody:
        'ضع ملفات التثبيت في مجلد public/downloads/ أو حدّث الروابط في src/config/downloadConfig.ts مع تفعيل filesReady: true لبدء التحميل المباشر فوراً.',
      configuredPath: 'المسار المحدد للتحميل',
      close: 'إغلاق',
      viewInstallSteps: 'عرض دليل التثبيت',
    },
  },
};
