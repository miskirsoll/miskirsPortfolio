import { ExternalLink, FileDown, GraduationCap } from "lucide-react";
import type { TeachingItem } from "@/lib/content";

function isExternal(url: string) {
  return /^https?:\/\//i.test(url);
}

export default function TeachingCard({ item }: { item: TeachingItem }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <GraduationCap size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{item.title}</h3>
            <p className="text-sm text-muted">
              {item.audience} · {item.period}
            </p>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-foreground/90">
        {item.description}
      </p>
      {item.materials.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {item.materials.map((material) =>
            isExternal(material.fileUrl) ? (
              <a
                key={material.label}
                href={material.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground/80 hover:bg-background hover:text-foreground"
              >
                <ExternalLink size={13} />
                {material.label}
              </a>
            ) : (
              <a
                key={material.label}
                href={material.fileUrl}
                download
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground/80 hover:bg-background hover:text-foreground"
              >
                <FileDown size={13} />
                {material.label}
              </a>
            )
          )}
        </div>
      )}
    </div>
  );
}
