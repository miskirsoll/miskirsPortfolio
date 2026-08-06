import profile from "@/data/profile.json";
import experience from "@/data/experience.json";
import education from "@/data/education.json";
import skills from "@/data/skills.json";
import projects from "@/data/projects.json";
import documents from "@/data/documents.json";
import teaching from "@/data/teaching.json";
import publications from "@/data/publications.json";
import certificates from "@/data/certificates.json";

export type Profile = typeof profile;

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  summary: string;
  bullets: string[];
  tags: string[];
};

export type EducationItem = {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  details: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
};

export type DocumentItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  fileUrl: string;
  fileType: string;
};

export type TeachingItem = {
  id: string;
  title: string;
  audience: string;
  period: string;
  description: string;
  materials: { label: string; fileUrl: string }[];
};

export function getProfile(): Profile {
  return profile;
}

export function getExperience(): ExperienceItem[] {
  return experience;
}

export function getEducation(): EducationItem[] {
  return education;
}

export function getSkills(): SkillGroup[] {
  return skills;
}

export function getProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getDocuments(): DocumentItem[] {
  return documents;
}

export function getDocumentsByCategory(): Record<string, DocumentItem[]> {
  return documents.reduce<Record<string, DocumentItem[]>>((acc, doc) => {
    acc[doc.category] = acc[doc.category] || [];
    acc[doc.category].push(doc);
    return acc;
  }, {});
}

export function getTeaching(): TeachingItem[] {
  return teaching;
}

export function getPublications(): string[] {
  return publications;
}

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  expires: string;
  credentialId: string;
  verifyUrl: string;
  description: string;
  fileUrl: string;
  category: string;
};

export function getCertificates(): Certificate[] {
  return certificates;
}

export function getCertificatesByCategory(): Record<string, Certificate[]> {
  return certificates.reduce<Record<string, Certificate[]>>((acc, cert) => {
    acc[cert.category] = acc[cert.category] || [];
    acc[cert.category].push(cert);
    return acc;
  }, {});
}
