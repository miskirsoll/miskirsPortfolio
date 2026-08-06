import type { Metadata } from "next";
import { Download } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import ExperienceItem from "@/components/ExperienceItem";
import { getExperience, getEducation, getProfile, getPublications } from "@/lib/content";

export const metadata: Metadata = {
  title: "Experience",
};

export default function ExperiencePage() {
  const experience = getExperience();
  const education = getEducation();
  const publications = getPublications();
  const profile = getProfile();

  return (
    <>
      <Section
        eyebrow="Career"
        title="Experience"
        className="pb-8 pt-16 sm:pt-20"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="max-w-xl text-muted">
            A summary of where I&apos;ve worked and what I&apos;ve built along
            the way.
          </p>
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-surface"
          >
            Download CV <Download size={15} />
          </a>
        </div>
      </Section>

      <Section title="Work">
        <div className="space-y-10">
          {experience.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.05}>
              <ExperienceItem item={item} isLast={i === experience.length - 1} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="Education" className={publications.length > 0 ? "" : "pb-24"}>
        <div className="space-y-6">
          {education.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-semibold text-foreground">
                  {item.degree}
                </h3>
                <span className="text-sm text-muted">
                  {item.startDate ? `${item.startDate} — ${item.endDate}` : item.endDate}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">
                {item.institution} · {item.location}
              </p>
              {item.details && (
                <p className="mt-2 text-sm text-foreground/90">
                  {item.details}
                </p>
              )}
            </div>
          ))}
        </div>
      </Section>

      {publications.length > 0 && (
        <Section title="Selected Publications" className="pb-24">
          <ul className="space-y-4">
            {publications.map((pub, i) => (
              <li
                key={i}
                className="rounded-2xl border border-border bg-surface p-5 text-sm leading-relaxed text-foreground/90"
              >
                {pub}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
