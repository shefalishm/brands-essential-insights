import type { Metadata } from "next";
import Link from "next/link";
import { ArticleArchive } from "@/components/ArticleArchive";
import { articlePreview, getAllArticles } from "@/lib/content";
import { sections } from "@/lib/site";

export const metadata: Metadata = { title: "Search the Insights Library", description: "Find practical website, SEO, AI, marketing and software guides. Search by topic, business industry or city and browse the complete Brands Essential article index.", alternates: { canonical: "/library" } };
export default function LibraryPage() {
  const articles = getAllArticles();
  return <><section className="listing-hero"><div className="shell"><p className="kicker">The Insights library</p><h1>Find your next answer.</h1><p>Search a question, compare tools or choose a guide for your business.</p></div></section><section className="shell archive-section"><ArticleArchive articles={articles.map(articlePreview)} showSections /><details className="complete-index"><summary>Browse the complete article index</summary>{sections.map((section) => <div key={section}><h2>{section}</h2><ul>{articles.filter((article) => article.section === section).map((article) => <li key={article.slug}><Link href={`/insights/${article.slug}`}>{article.title}</Link></li>)}</ul></div>)}</details></section></>;
}
