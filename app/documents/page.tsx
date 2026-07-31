import type { Metadata } from "next";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import DocumentCard from "@/components/DocumentCard";
import { getDocumentsByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Documents",
};

export default function DocumentsPage() {
  const documentsByCategory = getDocumentsByCategory();
  const categories = Object.keys(documentsByCategory);

  return (
    <Section
      eyebrow="Resources"
      title="Documents"
      className="pb-24 pt-16 sm:pt-20"
    >
      <p className="mb-10 max-w-xl text-muted">
        My CV, certificates, and other prepared documents, ready to download.
      </p>

      <div className="space-y-12">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
              {category}
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {documentsByCategory[category].map((doc, i) => (
                <Reveal key={doc.id} delay={i * 0.05}>
                  <DocumentCard document={doc} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
