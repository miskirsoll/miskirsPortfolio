import type { Metadata } from "next";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import CertificateCard from "@/components/CertificateCard";
import { getCertificatesByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Certificates",
};

const CATEGORY_LABELS: Record<string, string> = {
  Certification: "Certifications",
  Training: "International Training & Study Visits",
  Recognition: "Recognition & Professional Service",
};

export default function CertificatesPage() {
  const certificatesByCategory = getCertificatesByCategory();
  const categories = Object.keys(certificatesByCategory);

  return (
    <Section
      eyebrow="Credentials"
      title="Certificates"
      className="pb-24 pt-16 sm:pt-20"
    >
      <p className="mb-10 max-w-xl text-muted">
        Courses, certifications, and recognitions earned over the years.
        Where a certificate file is available, it can be downloaded directly.
      </p>

      <div className="space-y-12">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
              {CATEGORY_LABELS[category] ?? category}
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {certificatesByCategory[category].map((cert, i) => (
                <Reveal key={cert.id} delay={i * 0.05}>
                  <CertificateCard certificate={cert} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
