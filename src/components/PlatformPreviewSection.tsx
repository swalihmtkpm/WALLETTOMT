import { useState } from 'react';
import {
  BarChart3,
  Briefcase,
  Calendar,
  Check,
  LayoutDashboard,
  Monitor,
  Smartphone,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import {
  calculateAvailableBalance,
  formatCurrencyAmount,
  summarizeCashSources,
  type PreviewLedgerState,
} from '../utils/financePreviewLogic';

interface PlatformPreviewSectionProps {
  t: TranslationBundle;
  ledger: PreviewLedgerState;
  privacyHidden: boolean;
}

type PlatformView = 'both' | 'windows' | 'android';
type ScreenKey = 'dashboard' | 'cashSources' | 'calendar' | 'analytics';

const CALENDAR_DAYS = [
  { day: '02', label: 'Mobile Audit', status: 'received' as const, amount: 8500 },
  { day: '05', label: 'Amina Batch', status: 'pending' as const, amount: 4500 },
  { day: '08', label: 'Kora Roasters', status: 'partial' as const, amount: 7000 },
  { day: '12', label: 'Studio Shoot', status: 'pending' as const, amount: 6000 },
  { day: '18', label: 'Monthly Retainer', status: 'pending' as const, amount: 15000 },
  { day: '29', label: 'Nikhil Retouch', status: 'overdue' as const, amount: 3200 },
];

const MONTHLY_BARS = [
  { month: 'Jul', income: 64, expense: 36 },
  { month: 'Aug', income: 72, expense: 42 },
  { month: 'Sep', income: 68, expense: 38 },
  { month: 'Oct', income: 85, expense: 44 },
  { month: 'Nov', income: 78, expense: 40 },
  { month: 'Dec', income: 92, expense: 34 },
];

export function PlatformPreviewSection({
  t,
  ledger,
  privacyHidden,
}: PlatformPreviewSectionProps) {
  const [platform, setPlatform] = useState<PlatformView>('both');
  const [screen, setScreen] = useState<ScreenKey>('dashboard');

  const available = calculateAvailableBalance(ledger.wallets);
  const summary = summarizeCashSources(ledger.payments);

  const screenTabs: Array<{ key: ScreenKey; label: string; icon: typeof LayoutDashboard }> = [
    { key: 'dashboard', label: t.preview.screens.dashboard, icon: LayoutDashboard },
    { key: 'cashSources', label: t.preview.screens.cashSources, icon: Briefcase },
    { key: 'calendar', label: t.preview.screens.calendar, icon: Calendar },
    { key: 'analytics', label: t.preview.screens.analytics, icon: BarChart3 },
  ];

  const renderScreenBody = (compact: boolean) => {
    if (screen === 'dashboard') {
      return (
        <div className="space-y-4">
          <div className={`grid ${compact ? 'grid-cols-1' : 'grid-cols-3'} gap-3`}>
            <div className="rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D] p-3.5">
              <div className="text-[11px] text-[#415C4E] dark:text-[#8EA89A]">Available Balance</div>
              <div className="mt-1 font-mono-num text-lg font-bold text-[#0A1B12] dark:text-[#EEF6F0]">
                {formatCurrencyAmount(available, privacyHidden)}
              </div>
            </div>
            <div className="rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D]/60 p-3.5">
              <div className="text-[11px] text-[#415C4E] dark:text-[#8EA89A]">Savings Goal · Emergency</div>
              <div className="mt-1 font-mono-num text-lg font-bold text-[#009C46] dark:text-[#00E676]">
                74%
              </div>
            </div>
            <div className="rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D]/60 p-3.5">
              <div className="text-[11px] text-[#415C4E] dark:text-[#8EA89A]">Monthly Budget</div>
              <div className="mt-1 font-mono-num text-lg font-bold text-[#C78300] dark:text-[#F5B942]">
                62% used
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] divide-y divide-[#DDEBE2] dark:divide-[#1E372A]">
            {ledger.wallets.map((w) => (
              <div key={w.id} className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                <span className="font-medium text-[#0A1B12] dark:text-[#EEF6F0]">{w.name}</span>
                <span className="font-mono-num font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                  {formatCurrencyAmount(w.balance, privacyHidden)}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (screen === 'cashSources') {
      return (
        <div className="space-y-4">
          <div className={`grid ${compact ? 'grid-cols-2' : 'grid-cols-4'} gap-2.5`}>
            <div className="rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D] p-3">
              <div className="text-[11px] text-[#415C4E] dark:text-[#8EA89A]">Total Earnings</div>
              <div className="mt-1 font-mono-num text-sm font-bold text-[#0A1B12] dark:text-[#EEF6F0]">
                {formatCurrencyAmount(summary.totalEarnings, privacyHidden)}
              </div>
            </div>
            <div className="rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D] p-3">
              <div className="text-[11px] text-[#415C4E] dark:text-[#8EA89A]">Received</div>
              <div className="mt-1 font-mono-num text-sm font-bold text-[#009C46] dark:text-[#00E676]">
                {formatCurrencyAmount(summary.receivedTotal, privacyHidden)}
              </div>
            </div>
            <div className="rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D] p-3">
              <div className="text-[11px] text-[#415C4E] dark:text-[#8EA89A]">Pending</div>
              <div className="mt-1 font-mono-num text-sm font-bold text-[#C78300] dark:text-[#F5B942]">
                {formatCurrencyAmount(summary.pendingTotal, privacyHidden)}
              </div>
            </div>
            <div className="rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D] p-3">
              <div className="text-[11px] text-[#415C4E] dark:text-[#8EA89A]">Overdue</div>
              <div className="mt-1 font-mono-num text-sm font-bold text-[#D93B3B] dark:text-[#F26161]">
                {formatCurrencyAmount(summary.overdueTotal, privacyHidden)}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] divide-y divide-[#DDEBE2] dark:divide-[#1E372A]">
            {ledger.payments.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs">
                <div className="min-w-0">
                  <div className="font-semibold text-[#0A1B12] dark:text-[#EEF6F0] truncate">
                    {p.sourceName} · {p.clientName}
                  </div>
                  <div className="text-[11px] text-[#415C4E] dark:text-[#8EA89A]">
                    Due {p.dueDate} · {p.status.replace('_', ' ')}
                  </div>
                </div>
                <span className="font-mono-num font-semibold text-[#0A1B12] dark:text-[#EEF6F0] shrink-0">
                  {formatCurrencyAmount(p.totalAmount, privacyHidden)}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (screen === 'calendar') {
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
              December 2026 · Expected Payments
            </span>
            <span className="text-[#415C4E] dark:text-[#8EA89A]">Filter: All Sources</span>
          </div>
          <div className={`grid ${compact ? 'grid-cols-2' : 'grid-cols-3'} gap-2.5`}>
            {CALENDAR_DAYS.map((entry) => (
              <div
                key={entry.day + entry.label}
                className="rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D]/60 p-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-num font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                    Dec {entry.day}
                  </span>
                  <span
                    className={`text-[10px] font-semibold uppercase ${
                      entry.status === 'received'
                        ? 'text-[#009C46] dark:text-[#00E676]'
                        : entry.status === 'overdue'
                        ? 'text-[#D93B3B] dark:text-[#F26161]'
                        : entry.status === 'partial'
                        ? 'text-[#0284C7] dark:text-[#38BDF8]'
                        : 'text-[#C78300] dark:text-[#F5B942]'
                    }`}
                  >
                    {entry.status}
                  </span>
                </div>
                <div className="mt-1.5 font-medium text-[#0A1B12] dark:text-[#EEF6F0] truncate">
                  {entry.label}
                </div>
                <div className="mt-0.5 font-mono-num text-[11px] text-[#415C4E] dark:text-[#8EA89A]">
                  {formatCurrencyAmount(entry.amount, privacyHidden)}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
            6-Month Cash Flow (Income vs. Expenses)
          </span>
          <span className="text-[#415C4E] dark:text-[#8EA89A]">CSV · PDF · JSON Export</span>
        </div>
        <div className="flex h-40 items-end justify-between gap-2 rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D]/60 p-4">
          {MONTHLY_BARS.map((bar) => (
            <div key={bar.month} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
              <div className="flex items-end gap-1 h-full w-full justify-center">
                <div
                  className="w-3 rounded-t bg-[#009C46] dark:bg-[#00B04F]"
                  style={{ height: `${bar.income}%` }}
                />
                <div
                  className="w-3 rounded-t bg-[#D93B3B]/80 dark:bg-[#F26161]/80"
                  style={{ height: `${bar.expense}%` }}
                />
              </div>
              <span className="text-[11px] font-medium text-[#415C4E] dark:text-[#8EA89A]">
                {bar.month}
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#415C4E] dark:text-[#8EA89A]">
          <span>Savings rate: <strong className="font-mono-num text-[#009C46] dark:text-[#00E676]">46.8%</strong></span>
          <span>1-click CSV, Print/PDF & JSON Restore</span>
        </div>
      </div>
    );
  };

  return (
    <section
      id="platform-preview"
      className="border-b border-[#CFE1D6] dark:border-[#1E372A] bg-[#E7F1EB]/45 dark:bg-[#0A1510] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#009C46] dark:text-[#00E676]">
              {t.preview.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1B12] dark:text-[#EEF6F0] text-balance">
              {t.preview.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
              {t.preview.subheading}
            </p>
          </div>

          {/* Platform Mode Switcher */}
          <div
            role="tablist"
            aria-label="Preview platform view"
            className="inline-flex items-center gap-1 rounded-xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] p-1 self-start"
          >
            {(
              [
                { key: 'both', label: t.preview.platformBoth },
                { key: 'windows', label: t.preview.platformWindows },
                { key: 'android', label: t.preview.platformAndroid },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={platform === opt.key}
                onClick={() => setPlatform(opt.key)}
                className={`min-h-[38px] rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  platform === opt.key
                    ? 'bg-[#009C46] dark:bg-[#00B04F] text-white'
                    : 'text-[#415C4E] dark:text-[#8EA89A] hover:text-[#0A1B12] dark:hover:text-[#EEF6F0]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Screen Selector Tabs */}
        <div
          role="tablist"
          aria-label="Preview screen selector"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#CFE1D6] dark:border-[#1E372A] pb-4"
        >
          {screenTabs.map((tab) => {
            const Icon = tab.icon;
            const active = screen === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setScreen(tab.key)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-[#009C46] dark:border-[#00B04F] bg-[#FFFFFF] dark:bg-[#14261D] text-[#009C46] dark:text-[#00E676]'
                    : 'border-transparent bg-transparent text-[#415C4E] dark:text-[#8EA89A] hover:text-[#0A1B12] dark:hover:text-[#EEF6F0]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Rendered Platform Preview Stage */}
        <div
          data-testid="platform-preview-stage"
          className={`mt-6 grid gap-6 items-stretch ${
            platform === 'both' ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'
          }`}
        >
          {(platform === 'both' || platform === 'windows') && (
            <div
              className={`${
                platform === 'both' ? 'lg:col-span-8' : 'max-w-4xl mx-auto w-full'
              } rounded-2xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] overflow-hidden`}
            >
              <div className="flex items-center justify-between border-b border-[#DDEBE2] dark:border-[#1E372A] bg-[#E7F1EB]/70 dark:bg-[#0B1610] px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                  <Monitor className="h-4 w-4 text-[#009C46] dark:text-[#00E676]" aria-hidden="true" />
                  <span>Windows Desktop · {t.preview.screens[screen]}</span>
                </div>
                <span className="text-[11px] text-[#415C4E] dark:text-[#8EA89A]">100% Native Desktop</span>
              </div>
              <div className="p-5">{renderScreenBody(false)}</div>
            </div>
          )}

          {(platform === 'both' || platform === 'android') && (
            <div
              className={`${
                platform === 'both' ? 'lg:col-span-4' : 'max-w-md mx-auto w-full'
              } rounded-[26px] border-2 border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] overflow-hidden`}
            >
              <div className="flex items-center justify-between border-b border-[#DDEBE2] dark:border-[#1E372A] bg-[#E7F1EB]/70 dark:bg-[#0B1610] px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                  <Smartphone className="h-4 w-4 text-[#009C46] dark:text-[#00E676]" aria-hidden="true" />
                  <span>Android · {t.preview.screens[screen]}</span>
                </div>
                <span className="text-[11px] text-[#415C4E] dark:text-[#8EA89A]">Direct APK</span>
              </div>
              <div className="p-4">{renderScreenBody(true)}</div>
            </div>
          )}
        </div>

        {/* 100% Feature Parity Comparison Table */}
        <div className="mt-14 rounded-2xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] overflow-hidden">
          <div className="border-b border-[#DDEBE2] dark:border-[#1E372A] px-6 py-5">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A1B12] dark:text-[#EEF6F0]">
              {t.preview.parityTitle}
            </h3>
            <p className="mt-1 text-sm text-[#415C4E] dark:text-[#8EA89A]">
              {t.preview.paritySubtitle}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="border-b border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D]/60 text-xs font-semibold text-[#415C4E] dark:text-[#8EA89A]">
                  <th className="py-3.5 px-6">{t.preview.colFeature}</th>
                  <th className="py-3.5 px-6 whitespace-nowrap">{t.preview.colAndroid}</th>
                  <th className="py-3.5 px-6 whitespace-nowrap">{t.preview.colWindows}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDEBE2] dark:divide-[#1E372A] text-sm">
                {t.preview.parityRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-3.5 px-6">
                      <div className="font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                        {row.feature}
                      </div>
                      <div className="text-xs text-[#415C4E] dark:text-[#8EA89A]">{row.detail}</div>
                    </td>
                    <td className="py-3.5 px-6 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#009C46] dark:text-[#00E676]">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        {row.android}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#009C46] dark:text-[#00E676]">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        {row.windows}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
