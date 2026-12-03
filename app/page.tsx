import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { getAllArticles } from "@/lib/content";
import { sections, sectionSlug, site } from "@/lib/site";

export default function Home() {
  const articles = getAllArticles();
  const featured = articles.find((article) => article.slug === "website-project-planner") || articles[0];
  const remaining = articles.filter((article) => article.slug !== featured?.slug).slice(0, 6);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { "@type": "Organization", name: "Brands Essential", url: site.wixUrl },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="hero">
        <div className="shell hero-grid">
          <div>
            <p className="kicker">Websites and marketing built to perform</p>
            <h1>Strategy that turns <span>attention</span> into growth.</h1>
          </div>
          <div className="hero-side">
            <p>In-depth guidance on website development, SEO, AEO, content and marketing, made practical for ambitious businesses.</p>
            <a className="button" href="#latest">Explore the latest <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="ticker" aria-label="Our areas of expertise"><span>Website Development</span><span>SEO &amp; AEO</span><span>Content &amp; Social</span><span>Marketing Strategy</span></div>
      </section>

      {featured && <section className="shell featured-section home-panel"><div className="panel-inner"><p className="section-label">Featured perspective</p><ArticleCard article={featured} featured /></div></section>}

      <section className="section-nav shell home-panel" aria-labelledby="explore-heading">
        <div><p className="section-label">Explore by expertise</p><h2 id="explore-heading">Find the answer your growth needs.</h2></div>
        <div className="section-links">{sections.map((section) => <Link href={`/${sectionSlug(section)}`} key={section}>{section}<b>↗</b></Link>)}</div>
      </section>

      <section id="latest" className="latest-section home-panel">
        <div className="shell"><div className="section-heading"><div><p className="section-label">Fresh thinking</p><h2>Latest insights</h2></div><p>Useful, direct, and designed to help you make the next marketing decision with confidence.</p></div>
          <div className="card-grid">{remaining.map((article) => <ArticleCard article={article} key={article.slug} />)}</div><p className="archive-library-link"><Link href="/library">Search and browse all Insights →</Link></p>
        </div>
      </section>

      <section className="shell reading-paths" aria-labelledby="reading-paths-title">
        <p className="section-label">Start with your next decision</p><h2 id="reading-paths-title">A practical place to begin.</h2>
        <div>
          <article><h3>Plan a website</h3><p>Choose the first release, compare platforms and make the quote clear.</p><Link href="/insights/website-project-planner">Website costs and quote worksheet ↗</Link><Link href="/insights/wix-vs-squarespace-small-business">Wix or Squarespace? ↗</Link><Link href="/insights/restaurant-cafe-website-design-marketing">A website for a cafe or restaurant ↗</Link></article>
          <article><h3>Choose your tools</h3><p>Compare the real allowances and the work you need to complete.</p><Link href="/insights/mailchimp-vs-brevo-vs-kit">Compare email tools ↗</Link><Link href="/insights/semrush-vs-ahrefs-vs-se-ranking">Compare SEO research tools ↗</Link><Link href="/insights/buffer-vs-hootsuite-vs-later">Compare social scheduling tools ↗</Link></article>
          <article><h3>Make marketing manageable</h3><p>Give your plan an owner, a useful brief and a measurable next step.</p><Link href="/insights/campaign-brief-template">Download the campaign brief ↗</Link><Link href="/insights/from-fragmented-to-focused">Build a focused marketing plan ↗</Link><Link href="/insights/ga4-lead-tracking-small-business">Measure genuine enquiries ↗</Link></article>
        </div>
      </section>

      <section className="contact-panel"><div className="shell contact-panel-inner"><p className="section-label">Ready to grow?</p><h2>Build a website and marketing system that earns attention, trust and enquiries.</h2><a className="button button-light" href={`${site.wixUrl}/contact`}>Contact us <span aria-hidden="true">↗</span></a></div></section>
    </>
  );
}
