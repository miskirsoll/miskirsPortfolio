import { Award, Download, ExternalLink } from "lucide-react";
import type { Certificate } from "@/lib/content";

export default function CertificateCard({ certificate }: { certificate: Certificate }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <Award size={20} />
        </div>
        <div className="flex-1">
          <h3 className="font-medium text-foreground">{certificate.title}</h3>
          {certificate.issuer && (
            <p className="mt-1 text-sm text-muted">{certificate.issuer}</p>
          )}
        </div>
      </div>

      {certificate.description && (
        <p className="text-sm leading-relaxed text-foreground/90">
          {certificate.description}
        </p>
      )}

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
        {certificate.date && <span>Issued {certificate.date}</span>}
        {certificate.expires && <span>Expires {certificate.expires}</span>}
        {certificate.credentialId && (
          <span>ID: {certificate.credentialId}</span>
        )}
      </div>

      {(certificate.fileUrl || certificate.verifyUrl) && (
        <div className="flex flex-wrap gap-3 pt-1 text-sm font-medium">
          {certificate.fileUrl && (
            <a
              href={certificate.fileUrl}
              download
              className="inline-flex items-center gap-1.5 text-accent hover:underline"
            >
              <Download size={14} /> Download
            </a>
          )}
          {certificate.verifyUrl && (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground/80 hover:text-foreground hover:underline"
            >
              <ExternalLink size={14} /> Verify
            </a>
          )}
        </div>
      )}
    </div>
  );
}
