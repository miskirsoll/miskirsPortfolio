import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Download, Mail } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import Badge from "@/components/Badge";
import ProjectCard from "@/components/ProjectCard";
import {
  getProfile,
  getSkills,
  getFeaturedProjects,
} from "@/lib/content";

export default function Home() {
  const profile = getProfile();
  const skills = getSkills();
  const featuredProjects = getFeaturedProjects();

  return (
    <>
      <section className="mx-auto flex max-w-5xl flex-col gap-10 px-6 pb-20 pt-16 sm:pt-24 md:flex-row md:items-center">
        <div className="flex flex-1 flex-col items-start gap-6">
          <Reveal>
            {profile.availableForWork && (
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Available for opportunities
              </span>
            )}
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Hi, I&apos;m {profile.name}.
              <br />
              <span className="text-accent">{profile.title}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">
              {profile.bio}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                Get in touch <Mail size={15} />
              </Link>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
              >
                Download CV <Download size={15} />
              </a>
            </div>
          </Reveal>

          {profile.highlights?.length > 0 && (
            <Reveal delay={0.2} className="w-full pt-10">
              <div className="grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3">
                {profile.highlights.map((h) => (
                  <div key={h.label}>
                    <p className="text-2xl font-semibold text-foreground">
                      {h.value}
                    </p>
                    <p className="text-sm text-muted">{h.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>

        {profile.avatar && (
          <Reveal delay={0.1} className="flex justify-center md:justify-end">
            <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full border border-border sm:h-48 sm:w-48">
              <Image
                src={profile.avatar}
                alt={profile.name}
                fill
                sizes="192px"
                className="object-cover"
                priority
              />
            </div>
          </Reveal>
        )}
      </section>

      <Section eyebrow="Skills" title="What I work with">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.05}>
              <div className="rounded-2xl border border-border bg-surface p-5">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/certificates"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            View certifications & training <ArrowRight size={15} />
          </Link>
        </div>
      </Section>

      {featuredProjects.length > 0 && (
        <Section eyebrow="Selected Work" title="Featured projects">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.id} delay={i * 0.05}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              View all projects <ArrowRight size={15} />
            </Link>
          </div>
        </Section>
      )}

      <Section className="pb-24">
        <div className="rounded-3xl border border-border bg-surface px-8 py-12 text-center">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
            Let&apos;s work together
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Whether it&apos;s a role, a collaboration, or a question about my
            work, I&apos;d love to hear from you.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Contact me <ArrowRight size={15} />
          </Link>
        </div>
      </Section>
    </>
  );
}
