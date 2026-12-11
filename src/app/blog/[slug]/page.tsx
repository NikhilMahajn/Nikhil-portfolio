import { getBlogPosts, getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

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
    keywords: [title, "Nikhil Mahajan", "backend development", "software engineering"],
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
  let post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  const baseUrl = DATA.url.replace(/\/$/, "");
  const canonical = `${baseUrl}/blog/${post.slug}`;
  const ogImage =
    post.metadata.image && !/\.svg($|\?)/i.test(post.metadata.image)
      ? new URL(post.metadata.image, baseUrl).toString()
      : `${baseUrl}/og?title=${encodeURIComponent(post.metadata.title)}`;

  return (
    <section id="blog">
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
      <h1 className="title font-medium text-2xl tracking-tighter max-w-[650px]">
        {post.metadata.title}
      </h1>
      <div className="flex justify-between items-center mt-2 mb-8 text-sm max-w-[650px]">
        <Suspense fallback={<p className="h-5" />}>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {formatDate(post.metadata.publishedAt)}
          </p>
        </Suspense>
      </div>
      <article
        className="prose dark:prose-invert"
        dangerouslySetInnerHTML={{ __html: post.source }}
      ></article>
    </section>
  );
}
