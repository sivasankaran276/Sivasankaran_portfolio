import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ExternalLink, FileText, Image as ImageIcon, Link2, X } from 'lucide-react';
import { useModalAccessibility } from '../hooks/useModalAccessibility';

export interface PdfDocumentPreview {
  id?: string;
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
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

  useModalAccessibility({
    isOpen: Boolean(pdfDoc),
    onClose,
    containerRef: dialogRef,
  });

  useEffect(() => {
    setCopied(false);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, [pdfDoc?.id, pdfDoc?.url]);

  const handleCopyLink = async () => {
    if (!pdfDoc?.id) return;
    const shareUrl = `${window.location.origin}/?cert=${encodeURIComponent(pdfDoc.id)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = window.document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      window.document.body.appendChild(textarea);
      textarea.select();
      window.document.execCommand('copy');
      window.document.body.removeChild(textarea);
    }
    setCopied(true);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  const isImage = pdfDoc ? isImageUrl(pdfDoc.url) : false;

  return (
    <AnimatePresence>
      {pdfDoc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pdf-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl focus:outline-none"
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
                <motion.a
                  href={pdfDoc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#111111] bg-[#111111] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#333333]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{isImage ? 'Open Full Size' : 'Open in New Tab'}</span>
                </motion.a>
                {pdfDoc.id && (
                  <motion.button
                    type="button"
                    onClick={handleCopyLink}
                    aria-label="Copy direct link"
                    title={copied ? 'Link copied' : 'Copy direct link'}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border bg-white transition-colors ${
                      copied
                        ? 'border-[#0F766E] text-[#0F766E]'
                        : 'border-[#E5E7EB] text-[#4B5563] hover:border-[#111111] hover:text-[#111111]'
                    }`}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                  </motion.button>
                )}
                <motion.button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#111111] hover:text-[#111111]"
                >
                  <X className="h-4 w-4" />
                </motion.button>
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
