"use client";

import type { BlogHeading } from "@/lib/blog";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function TableOfContents({
  headings,
}: {
  headings: BlogHeading[];
}) {
  const [activeId, setActiveId] = useState<string | null>(
    headings[0]?.id ?? null,
  );

  useEffect(() => {
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      let current = elements[0].id;

      for (const element of elements) {
        if (element.getBoundingClientRect().top <= 120) {
          current = element.id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [headings]);

  if (headings.length < 2) {
    return null;
  }

  return (
    <nav
      aria-label="On this page"
      className="mb-10 rounded-xl border border-border/70 bg-muted/30 px-5 py-4"
    >
      <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
        On this page
      </p>
      <ul className="mt-3.5 space-y-0.5 border-l border-border">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;

          return (
            <li
              key={heading.id}
              className={cn(
                "text-sm leading-snug",
                heading.level === 3 && "pl-3",
              )}
            >
              <a
                href={`#${heading.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l-2 py-1 pl-3 transition-colors",
                  isActive
                    ? "border-foreground font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                )}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
