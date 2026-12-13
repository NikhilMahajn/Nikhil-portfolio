import fs from "fs";
import matter from "gray-matter";
import path from "path";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
};

function getMDXFiles(dir: string) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

// Files are named `YYYY-MM-DD-slug.mdx`, but the date is not part of the URL.
const DATE_PREFIX = /^\d{4}-\d{2}-\d{2}-/;

function fileToSlug(file: string) {
  return path
    .basename(file, path.extname(file))
    .replace(DATE_PREFIX, "");
}

function findPostFile(slug: string, dir = path.join(process.cwd(), "content")) {
  return getMDXFiles(dir).find((file) => fileToSlug(file) === slug) ?? null;
}

export async function markdownToHTML(markdown: string) {
  const p = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypePrettyCode, {
      // https://rehype-pretty.pages.dev/#usage
      theme: {
        light: "min-light",
        dark: "min-dark",
      },
      keepBackground: false,
    })
    .use(rehypeStringify)
    .process(markdown);

  return p.toString();
}

export async function getPost(slug: string) {
  const fileName = findPostFile(slug);
  if (!fileName) {
    return null;
  }
  const filePath = path.join(process.cwd(), "content", fileName);
  let source = fs.readFileSync(filePath, "utf-8");
  const { content: rawContent, data: metadata } = matter(source);
  const content = await markdownToHTML(rawContent);
  return {
    source: content,
    metadata,
    slug,
  };
}

async function getAllPosts(dir: string) {
  let mdxFiles = getMDXFiles(dir);
  const posts = await Promise.all(
    mdxFiles.map(async (file) => {
      let slug = fileToSlug(file);
      let post = await getPost(slug);
      if (!post) {
        return null;
      }
      return {
        metadata: post.metadata,
        slug: post.slug,
        source: post.source,
      };
    }),
  );

  return posts.filter((post): post is NonNullable<typeof post> => post !== null);
}

export async function getBlogPosts() {
  return getAllPosts(path.join(process.cwd(), "content"));
}
