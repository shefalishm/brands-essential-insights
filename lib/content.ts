import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import type { Section } from "@/lib/site";
import type { ToolCategorySlug } from "@/lib/marketing-tools";

export type Article = {
  slug: string;
  title: string;
  description: string;
  section: Section;
  date: string;
  updated?: string;
  toolCategory?: ToolCategorySlug;
  readingTime: string;
  featured?: boolean;
  standalone?: boolean;
  keywords?: string[];
  eyebrow?: string;
  image: string;
  imageAlt: string;
  relatedSlugs?: string[];
  cta?: { title: string; description: string; label: string; href?: string };
  faqs?: { question: string; answer: string }[];
  body: string;
};

const contentDirectory = path.join(process.cwd(), "content");

export const getAllArticles = cache((): Article[] => {
  if (!fs.existsSync(contentDirectory)) return [];
  return fs.readdirSync(contentDirectory)
    .filter((file) => /\.mdx?$/.test(file))
    .map((file) => {
      const slug = file.replace(/\.mdx?$/, "");
      const { data, content } = matter(fs.readFileSync(path.join(contentDirectory, file), "utf8"));
      const article = { slug, ...data, body: content } as Article;
      const totalWords = content.trim().split(/\s+/).length;
      article.readingTime = `${Math.max(1, Math.ceil(totalWords / 210))} min read`;
      return article;
    })
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
});

export const getArticle = cache((slug: string) => getAllArticles().find((article) => article.slug === slug));

export const getArticlesBySection = (section: Section) =>
  getAllArticles().filter((article) => article.section === section);

export const articlePreview = ({ slug, title, description, section, date, readingTime, image, imageAlt, toolCategory, keywords }: Article) =>
  ({ slug, title, description, section, date, readingTime, image, imageAlt, toolCategory, keywords });

export function getRelatedArticles(article: Article) {
  const all = getAllArticles().filter(({ slug }) => slug !== article.slug);
  const curated = (article.relatedSlugs ?? []).flatMap((slug) => {
    const match = all.find((candidate) => candidate.slug === slug);
    return match ? [match] : [];
  });
  const candidates = [...curated, ...all.filter((candidate) => article.toolCategory && candidate.toolCategory === article.toolCategory), ...all.filter(({ section }) => section === article.section)];
  return candidates.filter((candidate, index) => candidates.findIndex(({ slug }) => slug === candidate.slug) === index).slice(0, 3);
}
