import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getBlogPosts } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatPostDate, getReadingTime } from "@/lib/blog";
import { ArrowRight, Clock3 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const description =
  "Practical writing on backend engineering, LLM infrastructure, and shipping reliable software by Nikhil Mahajan.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Writing | ${DATA.name}`,
    description,
    url: `${DATA.url}/blog`,
    siteName: `${DATA.name} Portfolio`,
    type: "website",
    images: [
      {
        url: `/og?title=${encodeURIComponent("Writing")}`,
        width: 1200,
        height: 630,
        alt: `${DATA.name} Writing`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Writing | ${DATA.name}`,
    description,
    images: [`/og?title=${encodeURIComponent("Writing")}`],
  },
};

export default async function BlogPage() {
  const posts = (await getBlogPosts()).sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime(),
  );

  const [featured, ...rest] = posts;

  return (
    <main className="mx-auto w-full max-w-3xl pb-8 sm:pb-0">
      <header className="border-b border-border pb-8">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <h1 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
            Writing
          </h1>
          <p className="text-sm tabular-nums text-muted-foreground">
            {posts.length} {posts.length === 1 ? "post" : "posts"}
          </p>
        </div>
        <p className="mt-4 max-w-xl text-pretty font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Notes on backend systems, LLM infrastructure, and the parts of
          shipping software that documentation usually skips.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <Avatar className="size-8 border border-border">
            <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
            <AvatarFallback className="text-xs">{DATA.initials}</AvatarFallback>
          </Avatar>
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{DATA.name}</span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            {DATA.location}
          </p>
        </div>
      </header>

      {featured ? (
        <>
          <section aria-labelledby="latest-heading" className="pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2
                id="latest-heading"
                className="font-serif text-xl font-medium tracking-tight"
              >
                Latest
              </h2>
              <p className="flex items-center gap-3 text-sm text-muted-foreground">
                <time dateTime={featured.metadata.publishedAt}>
                  {formatPostDate(featured.metadata.publishedAt)}
                </time>
                <span aria-hidden="true">·</span>
                <span>{getReadingTime(featured.source)} min read</span>
              </p>
            </div>

            <Link
              href={`/blog/${featured.slug}`}
              className="group mt-5 block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <h3 className="text-balance font-serif text-3xl font-medium leading-[1.15] tracking-tight group-hover:underline group-hover:decoration-muted-foreground/40 group-hover:underline-offset-[6px] sm:text-4xl">
                {featured.metadata.title}
              </h3>
              <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground">
                {featured.metadata.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                <span className="underline decoration-muted-foreground/40 underline-offset-4 transition-colors group-hover:decoration-foreground">
                  Read the post
                </span>
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </section>

          {rest.length > 0 ? (
            <section aria-labelledby="archive-heading" className="mt-14">
              <h2
                id="archive-heading"
                className="font-serif text-xl font-medium tracking-tight"
              >
                Archive
              </h2>
              <ol className="mt-4 border-t border-border">
                {rest.map((post) => (
                  <li key={post.slug} className="border-b border-border">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group grid gap-2 rounded-sm py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-8"
                    >
                      <div className="flex items-center gap-2 text-sm text-muted-foreground sm:flex-col sm:items-start sm:gap-1.5 sm:pt-1">
                        <time dateTime={post.metadata.publishedAt}>
                          {formatPostDate(post.metadata.publishedAt)}
                        </time>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock3 className="size-3.5" />
                          {getReadingTime(post.source)} min read
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-balance font-serif text-xl font-medium leading-snug tracking-tight group-hover:underline group-hover:decoration-muted-foreground/40 group-hover:underline-offset-4 sm:text-2xl">
                          {post.metadata.title}
                        </h3>
                        <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                          {post.metadata.summary}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}
        </>
      ) : (
        <div className="mt-10 rounded-xl border border-dashed border-border p-10 text-center">
          <p className="font-serif text-lg text-muted-foreground">
            No posts yet. The first one is on its way.
          </p>
        </div>
      )}
    </main>
  );
}
