"use client";

import type { BlogHeading } from "@/lib/blog";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

function useActiveHeading(headings: BlogHeading[]) {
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
        if (element.getBoundingClientRect().top <= 140) {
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

  return activeId;
}

function HeadingList({
  headings,
  activeId,
}: {
  headings: BlogHeading[];
  activeId: string | null;
}) {
  return (
    <ul className="space-y-0.5 border-l border-border">
      {headings.map((heading) => {
        const isActive = activeId === heading.id;

        return (
          <li
            key={heading.id}
            className={cn(
              "text-sm leading-snug",
              heading.level === 3 && "pl-3 text-[0.8125rem]",
            )}
          >
            <a
              href={`#${heading.id}`}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pl-3 transition-colors",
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
  );
}

export default function TableOfContents({
  headings,
  variant = "sidebar",
  className,
}: {
  headings: BlogHeading[];
  variant?: "sidebar" | "inline";
  className?: string;
}) {
  const activeId = useActiveHeading(headings);

  if (headings.length < 2) {
    return null;
  }

  if (variant === "inline") {
    return (
      <details
        className={cn(
          "group mb-8 rounded-xl border border-border bg-muted/25 lg:hidden",
          className,
        )}
      >
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden">
          On this page
          <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none" />
        </summary>
        <nav
          aria-label="On this page"
          className="border-t border-border px-4 py-3"
        >
          <HeadingList headings={headings} activeId={activeId} />
        </nav>
      </details>
    );
  }

  return (
    <nav
      aria-label="On this page"
      className={cn("max-h-[calc(100vh-8rem)] overflow-y-auto pr-2", className)}
    >
      <p className="text-sm font-medium text-foreground">On this page</p>
      <div className="mt-3">
        <HeadingList headings={headings} activeId={activeId} />
      </div>
    </nav>
  );
}
