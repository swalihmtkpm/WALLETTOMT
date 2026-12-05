import { CheckCircle2, Download, FileCode2, X } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { ResolvedDownloadArtifact } from '../utils/financePreviewLogic';

interface DownloadStatusDialogProps {
  artifact: ResolvedDownloadArtifact | null;
  t: TranslationBundle;
  onClose: () => void;
}

export function DownloadStatusDialog({
  artifact,
  t,
  onClose,
}: DownloadStatusDialogProps) {
  if (!artifact) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#CFE1D6] dark:border-[#1E372A] bg-[#FFFFFF] dark:bg-[#0E1A14] p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#009C46]/12 dark:bg-[#00B04F]/15 text-[#009C46] dark:text-[#00E676]">
              {artifact.isDirectDownloadReady ? (
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              ) : (
                <FileCode2 className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h3
                id="download-dialog-title"
                className="font-display text-lg font-bold text-[#0A1B12] dark:text-[#EEF6F0]"
              >
                {artifact.isDirectDownloadReady
                  ? t.downloadDrawer.readyTitle
                  : t.downloadDrawer.configTitle}
              </h3>
              <p className="text-xs font-medium text-[#415C4E] dark:text-[#8EA89A]">
                {artifact.label} · {artifact.version} · {artifact.fileSize}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.downloadDrawer.close}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CFE1D6] dark:border-[#1E372A] text-[#415C4E] dark:text-[#8EA89A] hover:text-[#0A1B12] dark:hover:text-[#EEF6F0] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#415C4E] dark:text-[#8EA89A]">
          {t.downloadDrawer.configBody}
        </p>

        <div className="mt-4 rounded-xl border border-[#DDEBE2] dark:border-[#1E372A] bg-[#F7FBF8] dark:bg-[#14261D] p-3.5">
          <div className="text-[11px] font-medium text-[#415C4E] dark:text-[#8EA89A]">
            {t.downloadDrawer.configuredPath}
          </div>
          <div className="mt-1 font-mono-num text-xs font-semibold text-[#009C46] dark:text-[#00E676] break-all">
            {artifact.url}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <a
            href="#how-to-install"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#CFE1D6] dark:border-[#1E372A] px-4 text-xs font-semibold text-[#0A1B12] dark:text-[#EEF6F0] hover:border-[#009C46] dark:hover:border-[#00B04F]"
          >
            {t.downloadDrawer.viewInstallSteps}
          </a>

          {artifact.isDirectDownloadReady ? (
            <a
              href={artifact.url}
              download={artifact.fileName}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#009C46] dark:bg-[#00B04F] px-4 text-xs font-semibold text-white hover:bg-[#00853B] dark:hover:bg-[#00C85A]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{artifact.fileName}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#009C46] dark:bg-[#00B04F] px-4 text-xs font-semibold text-white hover:bg-[#00853B] dark:hover:bg-[#00C85A] cursor-pointer"
            >
              {t.downloadDrawer.close}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
