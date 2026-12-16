import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, Image as ImageIcon, X } from 'lucide-react';

export interface PdfDocumentPreview {
  title: string;
  url: string;
  subtitle?: string;
  credentialId?: string;
}

interface PdfPreviewModalProps {
  document: PdfDocumentPreview | null;
  onClose: () => void;
}

function isImageUrl(url: string): boolean {
  const cleanPath = url.split(/[?#]/)[0];
  return /\.(jpe?g|png|webp)$/i.test(cleanPath);
}

export function PdfPreviewModal({ document: pdfDoc, onClose }: PdfPreviewModalProps) {
  useEffect(() => {
    if (!pdfDoc) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = window.document.body.style.overflow;
    window.document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [pdfDoc, onClose]);

  const isImage = pdfDoc ? isImageUrl(pdfDoc.url) : false;

  return (
    <AnimatePresence>
      {pdfDoc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#FAFAFA] px-5 py-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  {isImage ? (
                    <ImageIcon className="h-4 w-4 shrink-0 text-[#0F766E]" />
                  ) : (
                    <FileText className="h-4 w-4 shrink-0 text-[#C26D3A]" />
                  )}
                  <h3
                    id="pdf-modal-title"
                    className="truncate text-base font-bold tracking-[-0.01em] text-[#111111]"
                  >
                    {pdfDoc.title}
                  </h3>
                </div>
                {(pdfDoc.subtitle || pdfDoc.credentialId) && (
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
                    {pdfDoc.subtitle && <span>{pdfDoc.subtitle}</span>}
                    {pdfDoc.subtitle && pdfDoc.credentialId && (
                      <span className="text-[#D1D5DB]">·</span>
                    )}
                    {pdfDoc.credentialId && (
                      <span className="font-mono text-[11px] text-[#4B5563]">
                        ID: {pdfDoc.credentialId}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={pdfDoc.url}
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#4B5563] transition-colors hover:border-[#111111] hover:text-[#111111]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <a
                  href={pdfDoc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#111111] bg-[#111111] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#333333]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{isImage ? 'Open Full Size' : 'Open in New Tab'}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#111111] hover:text-[#111111]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Inline Document / Image Viewer */}
            {isImage ? (
              <div className="flex flex-1 items-center justify-center overflow-auto bg-[#F5F5F5] p-4 sm:p-8">
                <img
                  src={pdfDoc.url}
                  alt={pdfDoc.title}
                  className="max-h-full max-w-full rounded-lg border border-[#E5E7EB] bg-white object-contain shadow-[0_12px_32px_rgba(0,0,0,0.09)]"
                />
              </div>
            ) : (
              <div className="relative flex-1 bg-[#F2F2F2]">
                <iframe
                  src={`${pdfDoc.url}#view=FitH`}
                  title={pdfDoc.title}
                  className="h-full w-full border-0"
                />
              </div>
            )}

            {/* Subtle Footer Fallback Notice */}
            <div className="flex items-center justify-between border-t border-[#E5E7EB] bg-white px-5 py-2.5 text-[11px] text-[#6B7280]">
              <span>Verified credential stored locally in portfolio archive.</span>
              <a
                href={pdfDoc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#111111] underline underline-offset-2 hover:text-[#0F766E]"
              >
                {isImage ? 'View full-resolution image' : 'Having trouble viewing? Open directly'}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
