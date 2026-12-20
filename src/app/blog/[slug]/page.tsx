import CopyLinkButton from "@/components/blog/copy-link";
import ReadingProgress from "@/components/blog/reading-progress";
import TableOfContents from "@/components/blog/toc";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getBlogPosts, getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import {
  addHeadingIds,
  formatPostDate,
  getReadingTime,
} from "@/lib/blog";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: {
    slug: string;
  };
}): Promise<Metadata | undefined> {
  let post = await getPost(params.slug);
  if (!post) {
    return undefined;
  }

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata;

  const baseUrl = DATA.url.replace(/\/$/, "");
  const canonical = `${baseUrl}/blog/${post.slug}`;
  const ogImage =
    image && !/\.svg($|\?)/i.test(image)
      ? new URL(image, baseUrl).toString()
      : `${baseUrl}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    authors: [{ name: DATA.name, url: DATA.url }],
    keywords: [
      title,
      "Nikhil Mahajan",
      "backend development",
      "software engineering",
    ],
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: canonical,
      siteName: `${DATA.name} Portfolio`,
      locale: "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Blog({
  params,
}: {
  params: {
    slug: string;
  };
}) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  const posts = (await getBlogPosts()).sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime(),
  );
  const index = posts.findIndex((entry) => entry.slug === post.slug);
  const newerPost = index > 0 ? posts[index - 1] : undefined;
  const olderPost =
    index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined;

  const { html, headings } = addHeadingIds(post.source);
  const readingTime = getReadingTime(post.source);

  const baseUrl = DATA.url.replace(/\/$/, "");
  const canonical = `${baseUrl}/blog/${post.slug}`;
  const ogImage =
    post.metadata.image && !/\.svg($|\?)/i.test(post.metadata.image)
      ? new URL(post.metadata.image, baseUrl).toString()
      : `${baseUrl}/og?title=${encodeURIComponent(post.metadata.title)}`;

  return (
    <main className="mx-auto w-full max-w-5xl pb-8 sm:pb-0">
      <ReadingProgress />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: ogImage,
            url: canonical,
            timeRequired: `PT${readingTime}M`,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": canonical,
            },
            author: {
              "@type": "Person",
              name: DATA.name,
              url: DATA.url,
            },
            publisher: {
              "@type": "Person",
              name: DATA.name,
              url: DATA.url,
            },
          }),
        }}
      />

      <div className="lg:grid lg:grid-cols-[minmax(0,40rem)_14rem] lg:justify-between lg:gap-12">
        <article className="mx-auto w-full min-w-0 max-w-[40rem] lg:mx-0 lg:max-w-none">
          <header>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <ArrowLeft
                className="size-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              All writing
            </Link>

            <h1 className="mt-6 text-balance font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
              {post.metadata.title}
            </h1>

            <p className="mt-5 max-w-[60ch] text-pretty font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {post.metadata.summary}
            </p>

            <div className="mt-6 flex flex-col gap-1 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <time dateTime={post.metadata.publishedAt}>
                  {formatPostDate(post.metadata.publishedAt)}
                </time>
                <span aria-hidden="true">·</span>
                <span>{readingTime} min read</span>
              </span>
              <span className="hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span>{DATA.name}</span>
            </div>
          </header>

          <div className="mt-8 border-t border-border pt-8">
            <TableOfContents
              headings={headings}
              variant="inline"
              className="mb-8 lg:hidden"
            />

            <div
              className="blog-prose"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>

          <footer className="mt-16">
            <div className="border-t border-border pt-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-serif text-xl font-medium">
                    Thanks for reading.
                  </p>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                    If this was useful, pass it on to someone building something
                    similar.
                  </p>
                </div>
                <CopyLinkButton url={canonical} />
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 rounded-xl border border-border bg-muted/25 p-5 sm:flex-row sm:items-center">
              <Avatar className="size-12 border border-border">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{DATA.name}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                  {DATA.description}. I write about backend systems, AI
                  infrastructure, and the craft of shipping software.
                </p>
              </div>
              <Link
                href="/"
                className="inline-flex shrink-0 items-center self-start rounded-sm text-sm font-medium text-foreground underline decoration-muted-foreground/40 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:self-auto"
              >
                Portfolio
              </Link>
            </div>

            {olderPost || newerPost ? (
              <nav aria-label="More posts" className="mt-12">
                <h2 className="font-serif text-xl font-medium tracking-tight">
                  Continue reading
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {olderPost ? (
                    <Link
                      href={`/blog/${olderPost.slug}`}
                      className="group flex flex-col rounded-xl border border-border p-5 transition-colors hover:border-foreground/25 hover:bg-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                        <ArrowLeft
                          className="size-3.5 transition-transform group-hover:-translate-x-0.5 motion-reduce:transform-none"
                          aria-hidden="true"
                        />
                        Older post
                      </span>
                      <span className="mt-2 text-balance font-serif text-lg font-medium leading-snug">
                        {olderPost.metadata.title}
                      </span>
                      <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {olderPost.metadata.summary}
                      </span>
                    </Link>
                  ) : null}

                  {newerPost ? (
                    <Link
                      href={`/blog/${newerPost.slug}`}
                      className="group flex flex-col rounded-xl border border-border p-5 transition-colors hover:border-foreground/25 hover:bg-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:col-start-2 sm:items-end sm:text-right"
                    >
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                        Newer post
                        <ArrowRight
                          className="size-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-2 text-balance font-serif text-lg font-medium leading-snug">
                        {newerPost.metadata.title}
                      </span>
                      <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {newerPost.metadata.summary}
                      </span>
                    </Link>
                  ) : null}
                </div>
              </nav>
            ) : null}
          </footer>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-8">
            <TableOfContents headings={headings} variant="sidebar" />

            <div>
              <p className="text-sm font-medium text-foreground">Share</p>
              <div className="mt-3">
                <CopyLinkButton url={canonical} />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
