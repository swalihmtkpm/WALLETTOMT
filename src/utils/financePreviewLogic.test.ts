import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAvailableBalance,
  createInitialPreviewState,
  formatCurrencyAmount,
  recordCashSourcePayment,
  resolveDownloadArtifact,
  summarizeCashSources,
} from './financePreviewLogic';
import { DOWNLOAD_CONFIG } from '../config/downloadConfig';

test('pending and overdue Cash Source payments never inflate available wallet balance', () => {
  const initial = createInitialPreviewState();
  const available = calculateAvailableBalance(initial.wallets);
  const summary = summarizeCashSources(initial.payments);

  // Available wallet balance is strictly Bank (48250) + UPI (14600) + Cash (6150) = 69000
  assert.equal(available, 69000);
  // Pending (4500 + 7000 remaining on partial) = 11500, Overdue = 3200
  assert.equal(summary.pendingTotal, 11500);
  assert.equal(summary.overdueTotal, 3200);
  assert.equal(summary.receivedTotal, 13500);
});

test('partial payment credits exact partial amount once and transitions to PARTIALLY_RECEIVED', () => {
  const initial = createInitialPreviewState();
  const afterPartial = recordCashSourcePayment(initial, 'pay-1', 2000);

  const upiWallet = afterPartial.wallets.find((w) => w.id === 'upi');
  const pay1 = afterPartial.payments.find((p) => p.id === 'pay-1');

  assert.equal(upiWallet?.balance, 16600);
  assert.equal(pay1?.receivedAmount, 2000);
  assert.equal(pay1?.status, 'PARTIALLY_RECEIVED');
  assert.equal(calculateAvailableBalance(afterPartial.wallets), 71000);

  // Confirming remaining balance credits only the remaining 2500 and is idempotent afterward
  const afterFull = recordCashSourcePayment(afterPartial, 'pay-1');
  const upiAfterFull = afterFull.wallets.find((w) => w.id === 'upi');
  const pay1Full = afterFull.payments.find((p) => p.id === 'pay-1');

  assert.equal(upiAfterFull?.balance, 19100);
  assert.equal(pay1Full?.receivedAmount, 4500);
  assert.equal(pay1Full?.status, 'RECEIVED');

  // Re-confirming an already RECEIVED payment must not double-credit
  const afterDuplicate = recordCashSourcePayment(afterFull, 'pay-1');
  assert.equal(calculateAvailableBalance(afterDuplicate.wallets), calculateAvailableBalance(afterFull.wallets));
});

test('balance privacy hide masks all amounts consistently', () => {
  assert.equal(formatCurrencyAmount(69000, false), '₹69,000');
  assert.equal(formatCurrencyAmount(4500, false, { signed: true }), '+₹4,500');
  assert.equal(formatCurrencyAmount(-1840, false, { signed: true }), '-₹1,840');
  assert.equal(formatCurrencyAmount(69000, true), '••••••');
  assert.equal(formatCurrencyAmount(-1840, true, { signed: true }), '••••••');
});

test('download artifact resolver maps DOWNLOAD_CONFIG cleanly for APK, EXE, and MSI', () => {
  const apk = resolveDownloadArtifact(DOWNLOAD_CONFIG, 'android-apk');
  const exe = resolveDownloadArtifact(DOWNLOAD_CONFIG, 'windows-exe');
  const msi = resolveDownloadArtifact(DOWNLOAD_CONFIG, 'windows-msi');

  assert.equal(apk.url, DOWNLOAD_CONFIG.androidApkUrl);
  assert.equal(apk.platform, 'android');
  assert.equal(exe.url, DOWNLOAD_CONFIG.windowsExeUrl);
  assert.equal(exe.platform, 'windows');
  assert.equal(msi.url, DOWNLOAD_CONFIG.windowsMsiUrl);
  assert.equal(msi.platform, 'windows');
});
