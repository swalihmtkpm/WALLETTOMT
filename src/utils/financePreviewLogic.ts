import type { DownloadConfig } from '../config/downloadConfig';

export type PaymentStatus = 'PENDING' | 'PARTIALLY_RECEIVED' | 'RECEIVED' | 'OVERDUE';

export type WalletId = 'bank' | 'upi' | 'cash';

export interface WalletAccount {
  id: WalletId;
  name: string;
  balance: number;
}

export interface CashSourcePayment {
  id: string;
  sourceId: string;
  sourceName: string;
  clientName: string;
  dueDate: string;
  totalAmount: number;
  receivedAmount: number;
  status: PaymentStatus;
  targetWalletId: WalletId;
}

export interface LedgerTransaction {
  id: string;
  title: string;
  category: string;
  walletId: WalletId;
  amount: number;
  type: 'income' | 'expense' | 'transfer';
  dateLabel: string;
}

export interface PreviewLedgerState {
  wallets: WalletAccount[];
  payments: CashSourcePayment[];
  transactions: LedgerTransaction[];
  syncCount: number;
}

export interface CashSourceSummary {
  totalEarnings: number;
  receivedTotal: number;
  pendingTotal: number;
  overdueTotal: number;
}

export function createInitialPreviewState(): PreviewLedgerState {
  return {
    wallets: [
      { id: 'bank', name: 'Federal Bank', balance: 48250 },
      { id: 'upi', name: 'UPI Primary', balance: 14600 },
      { id: 'cash', name: 'Cash Wallet', balance: 6150 },
    ],
    payments: [
      {
        id: 'pay-1',
        sourceId: 'teaching',
        sourceName: 'Teaching',
        clientName: 'Amina Batch (Dec Tuition)',
        dueDate: 'Dec 05',
        totalAmount: 4500,
        receivedAmount: 0,
        status: 'PENDING',
        targetWalletId: 'upi',
      },
      {
        id: 'pay-2',
        sourceId: 'designing',
        sourceName: 'Designing',
        clientName: 'Kora Roasters Brand Kit',
        dueDate: 'Dec 08',
        totalAmount: 12000,
        receivedAmount: 5000,
        status: 'PARTIALLY_RECEIVED',
        targetWalletId: 'bank',
      },
      {
        id: 'pay-3',
        sourceId: 'photography',
        sourceName: 'Photography',
        clientName: 'Nikhil Event Retouching',
        dueDate: 'Nov 29',
        totalAmount: 3200,
        receivedAmount: 0,
        status: 'OVERDUE',
        targetWalletId: 'cash',
      },
      {
        id: 'pay-4',
        sourceId: 'freelancing',
        sourceName: 'Freelancing',
        clientName: 'Mobile Audit Sprint',
        dueDate: 'Dec 02',
        totalAmount: 8500,
        receivedAmount: 8500,
        status: 'RECEIVED',
        targetWalletId: 'bank',
      },
    ],
    transactions: [
      {
        id: 'tx-1',
        title: 'Mobile Audit Sprint',
        category: 'Freelancing · Cash Source',
        walletId: 'bank',
        amount: 8500,
        type: 'income',
        dateLabel: 'Dec 02',
      },
      {
        id: 'tx-2',
        title: 'Kora Roasters (Advance)',
        category: 'Designing · Partial Receipt',
        walletId: 'bank',
        amount: 5000,
        type: 'income',
        dateLabel: 'Dec 01',
      },
      {
        id: 'tx-3',
        title: 'Groceries & Produce',
        category: 'Household Expense',
        walletId: 'upi',
        amount: -1840,
        type: 'expense',
        dateLabel: 'Dec 01',
      },
      {
        id: 'tx-4',
        title: 'Bank to Cash Withdrawal',
        category: 'Internal Transfer',
        walletId: 'cash',
        amount: 2000,
        type: 'transfer',
        dateLabel: 'Nov 30',
      },
    ],
    syncCount: 16,
  };
}

/**
 * Available wallet balance is strictly the sum of real wallet balances.
 * Pending and overdue Cash Source payments are NEVER added here.
 */
export function calculateAvailableBalance(wallets: WalletAccount[]): number {
  return wallets.reduce((sum, wallet) => sum + wallet.balance, 0);
}

/**
 * Computes Cash Source summary metrics: Total Earnings, Received, Pending, and Overdue.
 */
export function summarizeCashSources(payments: CashSourcePayment[]): CashSourceSummary {
  return payments.reduce<CashSourceSummary>(
    (acc, payment) => {
      const remaining = Math.max(0, payment.totalAmount - payment.receivedAmount);
      acc.totalEarnings += payment.totalAmount;
      acc.receivedTotal += payment.receivedAmount;
      if (payment.status === 'OVERDUE') {
        acc.overdueTotal += remaining;
      } else if (payment.status === 'PENDING' || payment.status === 'PARTIALLY_RECEIVED') {
        acc.pendingTotal += remaining;
      }
      return acc;
    },
    { totalEarnings: 0, receivedTotal: 0, pendingTotal: 0, overdueTotal: 0 },
  );
}

/**
 * Records a partial or full receipt for a Cash Source payment.
 * Credits ONLY the newly received amount to the target wallet ONCE (idempotent on RECEIVED).
 */
export function recordCashSourcePayment(
  state: PreviewLedgerState,
  paymentId: string,
  amountToReceive?: number,
): PreviewLedgerState {
  const target = state.payments.find((p) => p.id === paymentId);
  if (!target || target.status === 'RECEIVED') {
    return state;
  }

  const remaining = Math.max(0, target.totalAmount - target.receivedAmount);
  if (remaining <= 0) {
    return state;
  }

  const credit =
    amountToReceive === undefined
      ? remaining
      : Math.min(remaining, Math.max(0, Math.round(amountToReceive)));

  if (credit <= 0) {
    return state;
  }

  const nextReceived = target.receivedAmount + credit;
  const nextStatus: PaymentStatus =
    nextReceived >= target.totalAmount ? 'RECEIVED' : 'PARTIALLY_RECEIVED';

  const nextWallets = state.wallets.map((wallet) =>
    wallet.id === target.targetWalletId
      ? { ...wallet, balance: wallet.balance + credit }
      : wallet,
  );

  const nextPayments = state.payments.map((payment) =>
    payment.id === paymentId
      ? { ...payment, receivedAmount: nextReceived, status: nextStatus }
      : payment,
  );

  const newTx: LedgerTransaction = {
    id: `tx-${paymentId}-${nextReceived}`,
    title:
      nextStatus === 'RECEIVED'
        ? target.clientName
        : `${target.clientName} (Partial)`,
    category: `${target.sourceName} · Cash Source`,
    walletId: target.targetWalletId,
    amount: credit,
    type: 'income',
    dateLabel: 'Just now',
  };

  return {
    wallets: nextWallets,
    payments: nextPayments,
    transactions: [newTx, ...state.transactions].slice(0, 6),
    syncCount: state.syncCount + 1,
  };
}

/**
 * Formats currency cleanly with tabular digits and respects Balance Privacy Hide mode.
 */
export function formatCurrencyAmount(
  amount: number,
  hidden: boolean,
  options?: { signed?: boolean },
): string {
  if (hidden) {
    return '••••••';
  }
  const absFormatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));

  if (options?.signed) {
    if (amount > 0) return `+₹${absFormatted}`;
    if (amount < 0) return `-₹${absFormatted}`;
  }
  return amount < 0 ? `-₹${absFormatted}` : `₹${absFormatted}`;
}

export type DownloadArtifactKey = 'android-apk' | 'windows-exe' | 'windows-msi';

export interface ResolvedDownloadArtifact {
  key: DownloadArtifactKey;
  label: string;
  fileName: string;
  fileSize: string;
  url: string;
  platform: 'android' | 'windows';
  version: string;
  isDirectDownloadReady: boolean;
}

export function resolveDownloadArtifact(
  config: DownloadConfig,
  key: DownloadArtifactKey,
): ResolvedDownloadArtifact {
  if (key === 'android-apk') {
    return {
      key,
      label: 'Wallettoᵐᵗ for Android (.APK)',
      fileName: config.androidFileName,
      fileSize: config.androidFileSize,
      url: config.androidApkUrl,
      platform: 'android',
      version: config.version,
      isDirectDownloadReady: config.filesReady,
    };
  }
  if (key === 'windows-msi') {
    return {
      key,
      label: 'Wallettoᵐᵗ for Windows (.MSI)',
      fileName: config.windowsMsiFileName,
      fileSize: config.windowsMsiFileSize,
      url: config.windowsMsiUrl,
      platform: 'windows',
      version: config.version,
      isDirectDownloadReady: config.filesReady,
    };
  }
  return {
    key: 'windows-exe',
    label: 'Wallettoᵐᵗ for Windows (.EXE)',
    fileName: config.windowsExeFileName,
    fileSize: config.windowsExeFileSize,
    url: config.windowsExeUrl,
    platform: 'windows',
    version: config.version,
    isDirectDownloadReady: config.filesReady,
  };
}
