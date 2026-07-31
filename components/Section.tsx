import { ReactNode } from "react";

export default function Section({
  id,
  title,
  eyebrow,
  children,
  className = "",
}: {
  id?: string;
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-5xl px-6 py-16 ${className}`}>
      {(eyebrow || title) && (
        <div className="mb-10">
          {eyebrow && (
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-accent">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h2>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
