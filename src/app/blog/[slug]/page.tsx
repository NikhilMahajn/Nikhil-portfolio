import CopyLinkButton from "@/components/blog/copy-link";
import ReadingProgress from "@/components/blog/reading-progress";
import TableOfContents from "@/components/blog/toc";
import { getBlogPosts, getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import {
  addHeadingIds,
  formatPostDate,
  getReadingTime,
} from "@/lib/blog";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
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
    <section id="blog" className="mx-auto w-full max-w-3xl">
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

      <article>
        <header className="mb-10 border-b border-border pb-8">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            All posts
          </Link>

          <h1 className="mt-6 text-pretty text-3xl font-semibold leading-[1.15] tracking-tight sm:text-[2.5rem]">
            {post.metadata.title}
          </h1>

          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            {post.metadata.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            <time dateTime={post.metadata.publishedAt}>
              {formatPostDate(post.metadata.publishedAt)}
            </time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock3 className="size-3.5" />
              {readingTime} min read
            </span>
          </div>
        </header>

        <TableOfContents headings={headings} />

        <div
          className="blog-prose prose prose-neutral max-w-none dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <footer className="mt-14">
          <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Thanks for reading. If something here helped, pass it along.
            </p>
            <CopyLinkButton url={canonical} />
          </div>

          {olderPost || newerPost ? (
            <nav
              aria-label="More posts"
              className="mt-10 grid gap-3 sm:grid-cols-2"
            >
              {olderPost ? (
                <Link
                  href={`/blog/${olderPost.slug}`}
                  className="group flex flex-col rounded-lg border border-border p-4 transition-colors hover:border-foreground/20 hover:bg-accent/30"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                    Older post
                  </span>
                  <span className="mt-1.5 text-sm font-medium leading-snug">
                    {olderPost.metadata.title}
                  </span>
                </Link>
              ) : null}

              {newerPost ? (
                <Link
                  href={`/blog/${newerPost.slug}`}
                  className="group flex flex-col rounded-lg border border-border p-4 transition-colors hover:border-foreground/20 hover:bg-accent/30 sm:col-start-2 sm:items-end sm:text-right"
                >
                  <span className="inline-flex items-center justify-end gap-1 text-xs text-muted-foreground">
                    Newer post
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-1.5 text-sm font-medium leading-snug">
                    {newerPost.metadata.title}
                  </span>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </footer>
      </article>
    </section>
  );
}
