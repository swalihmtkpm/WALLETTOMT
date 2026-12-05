/**
 * Wallettoᵐᵗ Release & Download Configuration
 * ---------------------------------------------------------------------------
 * Update this single object to point all download buttons across the site to
 * your local `/downloads/...` files or direct GitHub Release asset URLs.
 *
 * Example with local files inside `/public/downloads/`:
 *   androidApkUrl: '/downloads/Walletto-mt-Android.apk'
 *   windowsExeUrl: '/downloads/Walletto-mt-Setup.exe'
 *   windowsMsiUrl: '/downloads/Walletto-mt-Desktop.msi'
 *
 * Example with GitHub Releases:
 *   androidApkUrl: 'https://github.com/<user>/walletto-mt/releases/download/v2.1.0/Walletto-mt-v2.1.0.apk'
 */
export interface DownloadConfig {
  version: string;
  releaseDate: string;
  androidApkUrl: string;
  androidFileName: string;
  androidFileSize: string;
  androidMinOs: string;
  windowsExeUrl: string;
  windowsExeFileName: string;
  windowsExeFileSize: string;
  windowsMsiUrl: string;
  windowsMsiFileName: string;
  windowsMsiFileSize: string;
  windowsMinOs: string;
  /**
   * Set to `true` once you drop your real .apk / .exe / .msi files into
   * `/public/downloads/` or update the URLs to live GitHub Release links.
   * When `false`, clicking a download button opens a clean setup preview panel
   * instead of hitting a 404 while still exposing the configured target URL.
   */
  filesReady: boolean;
}

export const DOWNLOAD_CONFIG: DownloadConfig = {
  version: 'v2.1.0',
  releaseDate: 'December 2026',
  androidApkUrl: '/downloads/Walletto-mt-Android.apk',
  androidFileName: 'Walletto-mt-Android.apk',
  androidFileSize: '34.8 MB',
  androidMinOs: 'Android 8.0+ (ARM64 / Universal)',
  windowsExeUrl: '/downloads/Walletto-mt-Setup.exe',
  windowsExeFileName: 'Walletto-mt-Setup.exe',
  windowsExeFileSize: '68.4 MB',
  windowsMsiUrl: '/downloads/Walletto-mt-Desktop.msi',
  windowsMsiFileName: 'Walletto-mt-Desktop.msi',
  windowsMsiFileSize: '71.2 MB',
  windowsMinOs: 'Windows 10 / 11 (64-bit)',
  filesReady: false,
};

export const BRAND_LOGO_PATH = '/assets/aistudio/image_389490b9.png';
