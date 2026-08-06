import Badge from "./Badge";
import type { ExperienceItem as ExperienceItemType } from "@/lib/content";

function formatRange(start: string, end: string) {
  return `${start} — ${end}`;
}

export default function ExperienceItem({
  item,
  isLast = false,
}: {
  item: ExperienceItemType;
  isLast?: boolean;
}) {
  return (
    <div className="relative pl-8">
      <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
      {!isLast && (
        <span className="absolute left-[4.5px] top-4 h-[calc(100%+1.5rem)] w-px bg-border" />
      )}

      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-base font-semibold text-foreground">
          {item.role} · {item.company}
        </h3>
        <span className="text-sm text-muted">
          {formatRange(item.startDate, item.endDate)}
        </span>
      </div>
      <p className="mt-1 text-sm text-muted">{item.location}</p>
      <p className="mt-2 text-sm leading-relaxed text-foreground/90">
        {item.summary}
      </p>
      {item.bullets.length > 0 && (
        <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted">
          {item.bullets.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
    </div>
  );
}
