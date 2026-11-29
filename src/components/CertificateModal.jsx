import { Download, X, ExternalLink } from "lucide-react";

export default function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm
      flex items-center justify-center p-3 md:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[90vh] bg-[#0B1220]
        border border-white/10 rounded-2xl overflow-hidden
        flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between gap-4
        p-4 md:p-5 border-b border-white/10"
        >
          <div>
            <h3 className="text-white font-semibold text-lg">
              {certificate.title}
            </h3>

            <p className="text-gray-400 text-sm mt-1">
              {certificate.organization}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400
            hover:text-white hover:bg-white/10 transition"
            aria-label="Close certificate"
          >
            <X size={22} />
          </button>
        </div>

        {/* PDF Preview */}
        <div className="flex-1 min-h-0 bg-[#111827]">
          <iframe
            src={certificate.file}
            title={`${certificate.title} preview`}
            className="w-full h-full border-0"
          />
        </div>

        {/* Footer Buttons */}
        <div
          className="flex flex-wrap items-center
        justify-between gap-3 p-4 border-t border-white/10"
        >
          <a
            href={certificate.file}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2
            text-sm text-gray-400 hover:text-cyan-300 transition"
          >
            <ExternalLink size={16} />
            Open in New Tab
          </a>

          <a
            href={certificate.file}
            download
            className="inline-flex items-center gap-2
            px-5 py-2.5 rounded-lg bg-cyan-400
            text-[#06111D] font-semibold text-sm
            hover:bg-cyan-300 transition"
          >
            <Download size={17} />
            Download Certificate
          </a>
        </div>
      </div>
    </div>
  );
}
