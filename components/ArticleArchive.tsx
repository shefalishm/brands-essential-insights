"use client";

import { useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import type { articlePreview } from "@/lib/content";

type Preview = ReturnType<typeof articlePreview>;
const pageSize = 12;
function topic(article: Preview) {
  if (article.slug.startsWith("affordable-website-design-")) return "City guides";
  if (/website-design-marketing$/.test(article.slug)) return "Industry guides";
  if (article.section === "Marketing Tools & Tips") return "Tool comparisons";
  return "Planning & practical guides";
}

export function ArticleArchive({ articles, showSections = false }: { articles: Preview[]; showSections?: boolean }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [section, setSection] = useState("");
  const [kind, setKind] = useState("");
  const [page, setPage] = useState(1);
  const results = useRef<HTMLDivElement>(null);
  const sections = [...new Set(articles.map((article) => article.section))];
  const topics = [...new Set(articles.map(topic))];
  const filtered = useMemo(() => articles.filter((article) => {
    const text = `${article.title} ${article.description} ${article.keywords?.join(" ") ?? ""}`.toLowerCase();
    return (!section || article.section === section) && (!kind || topic(article) === kind) && query.toLowerCase().trim().split(/\s+/).every((word) => text.includes(word));
  }), [articles, query, section, kind]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pages);
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  function changePage(next: number) {
    setPage(next);
    results.current?.focus();
  }
  return <div className="article-archive">
    <div className="archive-controls" role="search" aria-label="Search the article library">
      <div><label htmlFor={`${id}-search`}>Search articles</label><input id={`${id}-search`} type="search" value={query} placeholder="Try website costs, clinics or CRM" onChange={(event) => { setQuery(event.target.value); setPage(1); }} /></div>
      {showSections && <div><label htmlFor={`${id}-section`}>Expertise</label><select id={`${id}-section`} value={section} onChange={(event) => { setSection(event.target.value); setPage(1); }}><option value="">All expertise</option>{sections.map((value) => <option key={value}>{value}</option>)}</select></div>}
      {topics.length > 1 && <div><label htmlFor={`${id}-topic`}>Article type</label><select id={`${id}-topic`} value={kind} onChange={(event) => { setKind(event.target.value); setPage(1); }}><option value="">All article types</option>{topics.map((value) => <option key={value}>{value}</option>)}</select></div>}
    </div>
    <div className="archive-results" ref={results} tabIndex={-1}>
      <p className="archive-count" role="status">{filtered.length ? `${(currentPage - 1) * pageSize + 1}–${Math.min(currentPage * pageSize, filtered.length)} of ${filtered.length} articles` : "No articles match. Try a broader search or another filter."}</p>
      <div className="card-grid">{visible.map((article) => <ArticleCard key={article.slug} article={article} />)}</div>
    </div>
    {pages > 1 && <nav className="archive-pagination" aria-label="Article result pages"><button disabled={currentPage === 1} onClick={() => changePage(currentPage - 1)}>Previous</button><span>Page {currentPage} of {pages}</span><button disabled={currentPage === pages} onClick={() => changePage(currentPage + 1)}>Next</button></nav>}
    <p className="archive-library-link"><Link href="/library">Search all Insights or browse the complete article index →</Link></p>
  </div>;
}
