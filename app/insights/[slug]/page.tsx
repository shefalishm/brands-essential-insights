import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllArticles, getArticle, getRelatedArticles } from "@/lib/content";
import { sectionSlug, site } from "@/lib/site";
import { ArticleCard } from "@/components/ArticleCard";
import { articleHeadings, headingId } from "@/lib/article-headings";
import { Children, isValidElement, type ReactNode } from "react";
import { findToolCategory } from "@/lib/marketing-tools";

function plainText(node: ReactNode): string {
  return Children.toArray(node).map((child) => isValidElement<{ children?: ReactNode }>(child) ? plainText(child.props.children) : String(child)).join("");
}
const mdxComponents = { h2: ({ children }: { children?: ReactNode }) => <h2 id={headingId(plainText(children))}>{children}</h2> };

type Props = { params: Promise<{ slug: string }> };

const articleDateFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatArticleDate(date: string) {
  return articleDateFormatter.format(new Date(date));
}

export function generateStaticParams() { return getAllArticles().map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords ?? [article.title, article.section, "website development", "SEO", "AEO", "Brands Essential"],
    authors: [{ name: "Brands Essential", url: site.wixUrl }],
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: { type: "article", title: article.title, description: article.description, publishedTime: article.date, modifiedTime: article.updated ?? article.date, url: `/insights/${article.slug}`, images: [{ url: article.image, alt: article.imageAlt }] },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: [article.image] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const toolCategory = article.toolCategory ? findToolCategory(article.toolCategory) : undefined;
  const isTools = article.section === "Marketing Tools & Tips";
  const related = getRelatedArticles(article);
  const headings = articleHeadings(article.body);
  const graph: Record<string, unknown>[] = [
    { "@type": "Article", headline: article.title, description: article.description, image: `${site.url}${article.image}`, datePublished: article.date, dateModified: article.updated ?? article.date, mainEntityOfPage: `${site.url}/insights/${article.slug}`, articleSection: article.section, author: { "@type": "Organization", name: "Brands Essential", url: `${site.url}/editorial` }, publisher: { "@type": "Organization", name: "Brands Essential", url: site.wixUrl } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Insights", item: site.url }, { "@type": "ListItem", position: 2, name: article.section, item: `${site.url}/${sectionSlug(article.section)}` }, ...(toolCategory ? [{ "@type": "ListItem", position: 3, name: toolCategory.name, item: `${site.url}/marketing-tools/${toolCategory.slug}` }] : []), { "@type": "ListItem", position: toolCategory ? 4 : 3, name: article.title, item: `${site.url}/insights/${article.slug}` }] },
  ];
  if (article.faqs?.length) graph.push({ "@type": "FAQPage", mainEntity: article.faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) });
  const jsonLd = { "@context": "https://schema.org", "@graph": graph };
  return <article>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <header className="article-hero">
      <div className="shell article-hero-inner">
        <div className="article-hero-copy">
          <Link className="article-category" href={toolCategory ? `/marketing-tools/${toolCategory.slug}` : `/${sectionSlug(article.section)}`}>
            {toolCategory?.name ?? article.section}
          </Link>
          <h1>{article.title}</h1>
          <p>{article.description}</p>
          <div className="article-meta">
            <Link href="/editorial">By Brands Essential editorial team</Link>
            <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
            {article.updated && <span>Updated <time dateTime={article.updated}>{formatArticleDate(article.updated)}</time></span>}
            <span>{article.readingTime}</span>
          </div>
        </div>
        <div className="article-image">
          <Image src={article.image} alt={article.imageAlt} fill preload sizes="(max-width: 580px) calc(100vw - 28px), (max-width: 900px) calc(100vw - 36px), (max-width: 1344px) 40vw, 510px" />
        </div>
      </div>
    </header>
    <div className="shell prose-wrap">
      {toolCategory && (
        <nav className="tools-article-context" aria-label="Comparison category">
          <Link href="/marketing-tools">All marketing tools</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/marketing-tools/${toolCategory.slug}`}>{toolCategory.name}</Link>
          <span>Research-led comparison · See the source notes for check dates</span>
        </nav>
      )}
      {article.faqs?.length ? <section className="article-answer" aria-label="Quick answer"><p className="section-label">The short answer</p><p className="article-answer-question"><strong>{article.faqs[0].question}</strong></p><p>{article.faqs[0].answer}</p></section> : null}
      <details className="article-contents"><summary>In this guide <span>{headings.length} sections</span></summary><nav aria-label="Article contents"><ol>{headings.map((heading) => <li key={heading.id}><a href={`#${heading.id}`}>{heading.text}</a></li>)}</ol>{article.faqs?.length ? <a href="#article-faq">Frequently asked questions →</a> : null}</nav></details>
      <div className="prose">
        <MDXRemote source={article.body} components={mdxComponents} />
      {article.faqs?.length ? <section className="faq-section" id="article-faq"><p className="section-label">Frequently asked questions</p><h2>Questions, answered</h2>{article.faqs.map(({ question, answer }) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</section> : null}
      <section className="article-cta" data-cta="article-end"><span>{isTools ? "Need a clearer marketing workflow?" : "Planning your next step?"}</span><h2>{article.cta?.title ?? (isTools ? "Build a marketing workflow your team can maintain." : "Build a website around your customers and budget.")}</h2><p>{article.cta?.description ?? "Tell Brands Essential what you need, what is already working and the budget you can sustain. Agree a useful first phase and the responsibilities before adding more."}</p><div><a className="button button-light" href={article.cta?.href ?? `${site.wixUrl}/contact`}>{article.cta?.label ?? (isTools ? "Discuss your marketing setup" : "Discuss your website")} <span aria-hidden="true">↗</span></a><a href={`mailto:${site.email}?subject=Website%20project%20enquiry`}>Email us directly</a></div></section>
      </div>
    </div>
    <section className="shell related-section"><div className="article-end"><p>Keep exploring</p><Link href={`/${sectionSlug(article.section)}`}>More {article.section} <span>↗</span></Link></div><div className="card-grid">{related.map((item) => <ArticleCard key={item.slug} article={item} />)}</div></section>
  </article>;
}
