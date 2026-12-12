import BlurFade from "@/components/magicui/blur-fade";
import { getBlogPosts } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatPostDate, getReadingTime } from "@/lib/blog";
import { ArrowUpRight, Clock3 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const description =
  "Technical writing on backend development, AI, and software engineering by Nikhil Mahajan.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Blog | ${DATA.name}`,
    description,
    url: `${DATA.url}/blog`,
    siteName: `${DATA.name} Portfolio`,
    type: "website",
    images: [
      {
        url: `/og?title=${encodeURIComponent("Blog")}`,
        width: 1200,
        height: 630,
        alt: `${DATA.name} Blog`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog | ${DATA.name}`,
    description,
    images: [`/og?title=${encodeURIComponent("Blog")}`],
  },
};

const BLUR_FADE_DELAY = 0.04;

export default async function BlogPage() {
  const posts = (await getBlogPosts()).sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime(),
  );

  const [featured, ...rest] = posts;

  return (
    <section className="mx-auto w-full max-w-2xl">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <header className="mb-10">
          <div className="flex items-baseline justify-between gap-4">
            <h1 className="font-medium text-2xl tracking-tighter">blog</h1>
            <span className="text-xs tabular-nums text-muted-foreground">
              {posts.length} {posts.length === 1 ? "post" : "posts"}
            </span>
          </div>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Notes on backend engineering, AI systems, and the parts of shipping
            software that documentation usually skips.
          </p>
        </header>
      </BlurFade>

      {featured ? (
        <>
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <Link
              href={`/blog/${featured.slug}`}
              className="group block rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/20 hover:bg-accent/30 sm:p-6"
            >
              <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                <span className="inline-block size-1.5 rounded-full bg-emerald-500" />
                Latest
              </div>
              <h2 className="mt-3 text-xl font-medium tracking-tight sm:text-2xl">
                {featured.metadata.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {featured.metadata.summary}
              </p>
              <div className="mt-5 flex items-center justify-between gap-4 text-xs text-muted-foreground">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <time dateTime={featured.metadata.publishedAt}>
                    {formatPostDate(featured.metadata.publishedAt)}
                  </time>
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="size-3.5" />
                    {getReadingTime(featured.source)} min read
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-medium text-foreground">
                  Read
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </BlurFade>

          {rest.length > 0 ? (
            <div className="mt-8 border-t border-border">
              {rest.map((post, index) => (
                <BlurFade
                  key={post.slug}
                  delay={BLUR_FADE_DELAY * 3 + index * 0.05}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col gap-1.5 border-b border-border py-5 transition-colors hover:bg-accent/20 sm:px-2"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="text-base font-medium tracking-tight group-hover:underline group-hover:decoration-muted-foreground/40 group-hover:underline-offset-4">
                        {post.metadata.title}
                      </h2>
                      <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="line-clamp-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                      {post.metadata.summary}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <time dateTime={post.metadata.publishedAt}>
                        {formatPostDate(post.metadata.publishedAt)}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span>{getReadingTime(post.source)} min read</span>
                    </div>
                  </Link>
                </BlurFade>
              ))}
            </div>
          ) : null}
        </>
      ) : (
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="rounded-xl border border-dashed border-border p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No posts yet. Check back soon.
            </p>
          </div>
        </BlurFade>
      )}
    </section>
  );
}
