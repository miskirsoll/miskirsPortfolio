import { Download, FileText } from "lucide-react";
import type { DocumentItem } from "@/lib/content";

export default function DocumentCard({ document }: { document: DocumentItem }) {
  return (
    <a
      href={document.fileUrl}
      download
      className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-shadow hover:shadow-lg hover:shadow-black/5"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
        <FileText size={20} />
      </div>
      <div className="flex-1">
        <h3 className="font-medium text-foreground">{document.title}</h3>
        <p className="mt-1 text-sm text-muted">{document.description}</p>
      </div>
      <Download
        size={18}
        className="mt-1 shrink-0 text-muted transition-colors group-hover:text-accent"
      />
    </a>
  );
}
