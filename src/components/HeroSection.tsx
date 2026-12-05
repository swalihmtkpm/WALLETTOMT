import {
  Check,
  Download,
  Eye,
  EyeOff,
  Monitor,
  RefreshCw,
  RotateCcw,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { DOWNLOAD_CONFIG, BRAND_LOGO_PATH } from '../config/downloadConfig';
import type { TranslationBundle } from '../i18n/translations';
import {
  calculateAvailableBalance,
  formatCurrencyAmount,
  summarizeCashSources,
  type DownloadArtifactKey,
  type PaymentStatus,
  type PreviewLedgerState,
} from '../utils/financePreviewLogic';

interface HeroSectionProps {
  t: TranslationBundle;
  ledger: PreviewLedgerState;
  privacyHidden: boolean;
  onTogglePrivacy: () => void;
  onConfirmPayment: (paymentId: string, partialAmount?: number) => void;
  onResetDemo: () => void;
  onTriggerDownload: (key: DownloadArtifactKey) => void;
}

function statusMeta(status: PaymentStatus) {
  switch (status) {
    case 'RECEIVED':
      return {
        label: 'RECEIVED',
        colorClass: 'text-[#009C46] dark:text-[#00E676]',
      };
    case 'PARTIALLY_RECEIVED':
      return {
        label: 'PARTIAL',
        colorClass: 'text-[#0284C7] dark:text-[#38BDF8]',
      };
    case 'OVERDUE':
      return {
        label: 'OVERDUE',
        colorClass: 'text-[#D93B3B] dark:text-[#F26161]',
      };
    default:
      return {
        label: 'PENDING',
        colorClass: 'text-[#C78300] dark:text-[#F5B942]',
      };
  }
}

export function HeroSection({
  t,
  ledger,
  privacyHidden,
  onTogglePrivacy,
  onConfirmPayment,
  onResetDemo,
  onTriggerDownload,
}: HeroSectionProps) {
  const availableBalance = calculateAvailableBalance(ledger.wallets);
  const summary = summarizeCashSources(ledger.payments);
  const hasChanges = ledger.syncCount > 16;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#CFE1D6] dark:border-[#1E372A] bg-[#F1F7F3] dark:bg-[#07100C]"
    >
      {/* Subtle architectural backdrop grid + soft emerald radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 wt-grid-bg opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#00B04F]/10 dark:bg-[#00E676]/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Top Hero Copy Block */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#009C46] dark:text-[#00E676]">
            {t.tagline}
          </p>

          <h1
            className="mt-3.5 font-display font-extrabold tracking-tight text-[#0A1B12] dark:text-[#EEF6F0] text-balance"
            style={{ fontSize: 'clamp(2.15rem, 4.1vw, 3.5rem)', lineHeight: 1.1 }}
          >
            <span className="block">{t.hero.headlineLine1}</span>
            <span className="block text-[#009C46] dark:text-[#00E676]">
              {t.hero.headlineLine2}
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
            {t.hero.subheadline}
          </p>

          {/* Dual Primary Download Buttons */}
          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onTriggerDownload('android-apk')}
              className="group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-xl bg-[#009C46] dark:bg-[#00B04F] px-6 py-3 text-start text-white transition-colors duration-150 hover:bg-[#00853B] dark:hover:bg-[#00C85A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F7F3] dark:focus-visible:ring-offset-[#07100C] cursor-pointer"
            >
              <Smartphone className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="text-sm font-bold leading-tight whitespace-nowrap">
                  {t.hero.androidCta}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-white/85 whitespace-nowrap">
                  {t.hero.androidSub} · {DOWNLOAD_CONFIG.version}
                </span>
              </span>
              <Download className="h-4 w-4 shrink-0 opacity-85" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onTriggerDownload('windows-exe')}
              className="group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] px-6 py-3 text-start text-[#0A1B12] dark:text-[#EEF6F0] transition-colors duration-150 hover:border-[#009C46] dark:hover:border-[#00B04F] hover:bg-[#E7F1EB]/60 dark:hover:bg-[#14261D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B04F] cursor-pointer"
            >
              <Monitor
                className="h-5 w-5 shrink-0 text-[#009C46] dark:text-[#00E676]"
                aria-hidden="true"
              />
              <span className="flex flex-col">
                <span className="text-sm font-bold leading-tight whitespace-nowrap">
                  {t.hero.windowsCta}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[#415C4E] dark:text-[#8EA89A] whitespace-nowrap">
                  {t.hero.windowsSub} · {DOWNLOAD_CONFIG.version}
                </span>
              </span>
              <Download
                className="h-4 w-4 shrink-0 text-[#415C4E] dark:text-[#8EA89A]"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Unboxed Trust Strip */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#415C4E] dark:text-[#8EA89A]">
            {t.hero.trustItems.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-3">
                <span>{item}</span>
                {idx < t.hero.trustItems.length - 1 && (
                  <span aria-hidden="true" className="text-[#009C46] dark:text-[#00E676]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Side-by-Side Windows Desktop + Android Mobile Showcase */}
        <div className="mt-12 lg:mt-14">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-[#415C4E] dark:text-[#8EA89A]">
              {t.hero.mockupHint}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onTogglePrivacy}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] px-3 text-xs font-medium text-[#0A1B12] dark:text-[#EEF6F0] hover:border-[#009C46] dark:hover:border-[#00B04F] cursor-pointer whitespace-nowrap"
              >
                {privacyHidden ? (
                  <Eye className="h-3.5 w-3.5 text-[#009C46] dark:text-[#00E676]" aria-hidden="true" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5 text-[#415C4E] dark:text-[#8EA89A]" aria-hidden="true" />
                )}
                <span>{privacyHidden ? t.hero.privacyShow : t.hero.privacyHide}</span>
              </button>

              {hasChanges && (
                <button
                  type="button"
                  onClick={onResetDemo}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] px-3 text-xs font-medium text-[#415C4E] dark:text-[#8EA89A] hover:text-[#0A1B12] dark:hover:text-[#EEF6F0] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.hero.resetDemo}</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Windows Desktop App Frame */}
            <div
              data-testid="hero-windows-mockup"
              className="lg:col-span-8 flex flex-col rounded-2xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] overflow-hidden"
            >
              {/* Windows Titlebar */}
              <div className="flex items-center justify-between border-b border-[#DDEBE2] dark:border-[#1E372A] bg-[#E7F1EB]/70 dark:bg-[#0B1610] px-4 py-2.5">
                <div className="flex items-center gap-2.5">
                  <img
                    src={BRAND_LOGO_PATH}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-5 w-5 rounded"
                  />
                  <span className="text-xs font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                    Wallettoᵐᵗ Desktop · Windows 11
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-medium text-[#009C46] dark:text-[#00E676]">
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  <span>
                    {t.hero.syncedNotice} ({ledger.syncCount})
                  </span>
                </div>
              </div>

              {/* Windows Interior */}
              <div className="grid grid-cols-1 md:grid-cols-12 flex-1">
                {/* Left Sidebar inside Windows App */}
                <div className="hidden md:flex md:col-span-3 flex-col justify-between border-e border-[#DDEBE2] dark:border-[#1E372A] bg-[#F6FAF7] dark:bg-[#0B1510] p-4">
                  <div className="space-y-1 text-xs font-medium">
                    <div className="rounded-lg bg-[#009C46]/12 dark:bg-[#00B04F]/15 px-3 py-2 font-semibold text-[#009C46] dark:text-[#00E676]">
                      Dashboard
                    </div>
                    <div className="px-3 py-2 text-[#415C4E] dark:text-[#8EA89A]">Cash Sources</div>
                    <div className="px-3 py-2 text-[#415C4E] dark:text-[#8EA89A]">Wallets</div>
                    <div className="px-3 py-2 text-[#415C4E] dark:text-[#8EA89A]">Payment Calendar</div>
                    <div className="px-3 py-2 text-[#415C4E] dark:text-[#8EA89A]">Savings & Debts</div>
                    <div className="px-3 py-2 text-[#415C4E] dark:text-[#8EA89A]">Budgets & Reports</div>
                  </div>
                  <div className="pt-4 border-t border-[#DDEBE2] dark:border-[#1E372A] text-[11px] text-[#415C4E] dark:text-[#8EA89A]">
                    <div className="font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">Local SQLite</div>
                    <div className="mt-0.5">16 collections synced</div>
                  </div>
                </div>

                {/* Main Windows Dashboard Content */}
                <div className="md:col-span-9 p-4 sm:p-5 flex flex-col justify-between gap-4">
                  {/* Top Metric Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="col-span-2 sm:col-span-1 rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D] p-3.5">
                      <div className="text-[11px] font-medium text-[#415C4E] dark:text-[#8EA89A]">
                        Available Balance
                      </div>
                      <div
                        data-testid="windows-available-balance"
                        className="mt-1 font-mono-num text-xl font-semibold text-[#0A1B12] dark:text-[#EEF6F0]"
                      >
                        {formatCurrencyAmount(availableBalance, privacyHidden)}
                      </div>
                      <div className="mt-1 text-[11px] text-[#009C46] dark:text-[#00E676]">
                        3 active wallets
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D]/60 p-3.5">
                      <div className="text-[11px] font-medium text-[#415C4E] dark:text-[#8EA89A]">
                        Cash Source Pending
                      </div>
                      <div
                        data-testid="windows-pending-total"
                        className="mt-1 font-mono-num text-lg font-semibold text-[#C78300] dark:text-[#F5B942]"
                      >
                        {formatCurrencyAmount(summary.pendingTotal, privacyHidden)}
                      </div>
                      <div className="mt-1 text-[11px] text-[#415C4E] dark:text-[#8EA89A]">
                        Excluded from wallet
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D]/60 p-3.5">
                      <div className="text-[11px] font-medium text-[#415C4E] dark:text-[#8EA89A]">
                        Overdue Dues
                      </div>
                      <div className="mt-1 font-mono-num text-lg font-semibold text-[#D93B3B] dark:text-[#F26161]">
                        {formatCurrencyAmount(summary.overdueTotal, privacyHidden)}
                      </div>
                      <div className="mt-1 text-[11px] text-[#415C4E] dark:text-[#8EA89A]">
                        Tracked separately
                      </div>
                    </div>
                  </div>

                  {/* Interactive Cash Source Payments Table */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-xs font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                        Active Cash Sources — Confirm Receipt
                      </h2>
                      <span className="text-[11px] text-[#415C4E] dark:text-[#8EA89A]">
                        Credits chosen wallet once
                      </span>
                    </div>

                    <div className="divide-y divide-[#DDEBE2] dark:divide-[#1E372A] rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] overflow-hidden">
                      {ledger.payments.slice(0, 3).map((payment) => {
                        const meta = statusMeta(payment.status);
                        const remaining = payment.totalAmount - payment.receivedAmount;
                        return (
                          <div
                            key={payment.id}
                            className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 bg-[#FFFFFF] dark:bg-[#0E1A14] px-3.5 py-2.5 text-xs"
                          >
                            <div className="min-w-0">
                              <div className="font-semibold text-[#0A1B12] dark:text-[#EEF6F0] truncate">
                                {payment.clientName}
                              </div>
                              <div className="mt-0.5 text-[11px] text-[#415C4E] dark:text-[#8EA89A]">
                                {payment.sourceName} · Due {payment.dueDate} ·{' '}
                                <span className={`font-semibold ${meta.colorClass}`}>
                                  {meta.label}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2.5 shrink-0">
                              <div className="text-end">
                                <div className="font-mono-num font-semibold text-[#0A1B12] dark:text-[#EEF6F0]">
                                  {formatCurrencyAmount(
                                    remaining > 0 ? remaining : payment.totalAmount,
                                    privacyHidden,
                                  )}
                                </div>
                                {payment.receivedAmount > 0 && remaining > 0 && (
                                  <div className="text-[10px] text-[#415C4E] dark:text-[#8EA89A] font-mono-num">
                                    Recvd {formatCurrencyAmount(payment.receivedAmount, privacyHidden)}
                                  </div>
                                )}
                              </div>

                              {payment.status !== 'RECEIVED' ? (
                                <button
                                  type="button"
                                  onClick={() => onConfirmPayment(payment.id)}
                                  className="inline-flex min-h-[32px] items-center gap-1 rounded-lg bg-[#009C46] dark:bg-[#00B04F] px-2.5 text-[11px] font-semibold text-white hover:bg-[#00853B] dark:hover:bg-[#00C85A] cursor-pointer whitespace-nowrap"
                                >
                                  <Check className="h-3 w-3" aria-hidden="true" />
                                  <span>Receive</span>
                                </button>
                              ) : (
                                <span className="inline-flex min-h-[32px] items-center gap-1 px-2 text-[11px] font-semibold text-[#009C46] dark:text-[#00E676]">
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  Credited
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Wallets Footer Strip */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {ledger.wallets.map((w) => (
                      <div
                        key={w.id}
                        className="flex items-center justify-between rounded-lg border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D]/50 px-3 py-2"
                      >
                        <span className="text-[11px] font-medium text-[#415C4E] dark:text-[#8EA89A] truncate">
                          {w.name}
                        </span>
                        <span className="font-mono-num text-xs font-semibold text-[#0A1B12] dark:text-[#EEF6F0] ml-2">
                          {formatCurrencyAmount(w.balance, privacyHidden)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Android Mobile App Frame (Synchronized Live) */}
            <div
              data-testid="hero-android-mockup"
              className="lg:col-span-4 flex flex-col rounded-[28px] border-2 border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] p-4 justify-between"
            >
              <div>
                {/* Phone Status Bar */}
                <div className="flex items-center justify-between px-1 pb-3 text-[11px] font-medium text-[#415C4E] dark:text-[#8EA89A]">
                  <span>9:41</span>
                  <span className="h-1.5 w-14 rounded-full bg-[#CFE1D6] dark:bg-[#1E372A]" />
                  <span>Android APK</span>
                </div>

                {/* Android Header */}
                <div className="flex items-center justify-between border-b border-[#DDEBE2] dark:border-[#1E372A] pb-3">
                  <div className="flex items-center gap-2">
                    <Wallet
                      className="h-4 w-4 text-[#009C46] dark:text-[#00E676]"
                      aria-hidden="true"
                    />
                    <span className="font-display text-sm font-bold text-[#0A1B12] dark:text-[#EEF6F0]">
                      Wallettoᵐᵗ
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-[#009C46] dark:text-[#00E676]">
                    Synced
                  </span>
                </div>

                {/* Mobile Balance Card */}
                <div className="mt-3.5 rounded-2xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D] p-4">
                  <div className="text-[11px] font-medium text-[#415C4E] dark:text-[#8EA89A]">
                    Total Available (3 Wallets)
                  </div>
                  <div
                    data-testid="android-available-balance"
                    className="mt-1 font-mono-num text-2xl font-bold text-[#0A1B12] dark:text-[#EEF6F0]"
                  >
                    {formatCurrencyAmount(availableBalance, privacyHidden)}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between border-t border-[#DDEBE2] dark:border-[#1E372A] pt-2 text-[11px]">
                    <span className="text-[#C78300] dark:text-[#F5B942] font-medium">
                      Pending: {formatCurrencyAmount(summary.pendingTotal, privacyHidden)}
                    </span>
                    <span className="text-[#D93B3B] dark:text-[#F26161] font-medium">
                      Overdue: {formatCurrencyAmount(summary.overdueTotal, privacyHidden)}
                    </span>
                  </div>
                </div>

                {/* Mobile Recent Synced Transactions */}
                <div className="mt-4">
                  <div className="text-[11px] font-semibold text-[#415C4E] dark:text-[#8EA89A] mb-2">
                    Recent Transactions
                  </div>
                  <div className="divide-y divide-[#DDEBE2] dark:divide-[#1E372A]">
                    {ledger.transactions.slice(0, 4).map((tx) => (
                      <div
                        key={tx.id}
                        className="flex items-center justify-between gap-2 py-2.5 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-[#0A1B12] dark:text-[#EEF6F0] truncate">
                            {tx.title}
                          </div>
                          <div className="text-[11px] text-[#415C4E] dark:text-[#8EA89A] truncate">
                            {tx.category} · {tx.dateLabel}
                          </div>
                        </div>
                        <span
                          className={`font-mono-num font-semibold shrink-0 ${
                            tx.type === 'income'
                              ? 'text-[#009C46] dark:text-[#00E676]'
                              : tx.type === 'expense'
                              ? 'text-[#D93B3B] dark:text-[#F26161]'
                              : 'text-[#0284C7] dark:text-[#38BDF8]'
                          }`}
                        >
                          {tx.type === 'transfer'
                            ? formatCurrencyAmount(tx.amount, privacyHidden)
                            : formatCurrencyAmount(tx.amount, privacyHidden, { signed: true })}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Bottom Nav Indicator */}
              <div className="mt-3 grid grid-cols-4 border-t border-[#DDEBE2] dark:border-[#1E372A] pt-2.5 text-center text-[10px] font-medium text-[#415C4E] dark:text-[#8EA89A]">
                <span className="text-[#009C46] dark:text-[#00E676] font-semibold">Home</span>
                <span>Sources</span>
                <span>Calendar</span>
                <span>Reports</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
