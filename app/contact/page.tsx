import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import { getProfile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  const profile = getProfile();

  return (
    <Section
      eyebrow="Get in touch"
      title="Contact"
      className="pb-24 pt-16 sm:pt-20"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-muted">
            Have a question, opportunity, or just want to say hi? Fill out the
            form or reach me directly.
          </p>
          <div className="mt-6 space-y-3 text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 text-foreground hover:text-accent"
            >
              <Mail size={16} /> {profile.email}
            </a>
            <p className="flex items-center gap-2 text-muted">
              <MapPin size={16} /> {profile.location}
            </p>
          </div>
        </div>
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
