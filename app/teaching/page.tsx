import type { Metadata } from "next";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import TeachingCard from "@/components/TeachingCard";
import { getTeaching } from "@/lib/content";

export const metadata: Metadata = {
  title: "Teaching",
};

export default function TeachingPage() {
  const teaching = getTeaching();

  return (
    <Section
      eyebrow="Education & Mentorship"
      title="Teaching"
      className="pb-24 pt-16 sm:pt-20"
    >
      <p className="mb-10 max-w-xl text-muted">
        Courses, workshops, and materials I&apos;ve developed and taught.
      </p>
      <div className="grid grid-cols-1 gap-6">
        {teaching.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.05}>
            <TeachingCard item={item} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
