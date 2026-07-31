import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons";
import Badge from "./Badge";
import type { Project } from "@/lib/content";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-lg hover:shadow-black/5">
      <div className="flex h-40 items-center justify-center bg-gradient-to-br from-accent/10 to-accent/0 text-4xl font-semibold text-accent/40">
        {project.title.charAt(0)}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-semibold text-foreground">
          {project.title}
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        {(project.liveUrl || project.repoUrl) && (
          <div className="flex gap-4 pt-2 text-sm font-medium">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-accent hover:underline"
              >
                Live <ExternalLink size={14} />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground/80 hover:text-foreground hover:underline"
              >
                Code <GithubIcon size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
