"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header" data-cta="header">
      <div className="shell header-main">
        <Link className="brand-logo" href={site.wixUrl} aria-label="Brands Essential main website">
          <Image src="/brands-essential-logo.png" alt="Brands Essential" width={569} height={640} priority />
          <span>Insights</span>
        </Link>
        <nav className="main-nav" aria-label="Main website navigation">
          <a href={site.wixUrl}>Home</a>
          <a href={`${site.wixUrl}/solutions`}>Solutions</a>
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>Insights</Link>
          <a href={`${site.wixUrl}/contact`}>Contact</a>
          <Link href="/library">Search</Link>
        </nav>
        <a className="header-cta" href={`${site.wixUrl}/contact`}>Start a project <span aria-hidden="true">↗</span></a>
      </div>
      <div className="insights-nav-wrap">
        <details key={pathname} className="mobile-categories shell"><summary>Browse Insights categories</summary><nav aria-label="Mobile Insights categories"><Link href="/website-development">Website Development</Link><Link href="/seo-aeo">SEO &amp; AEO</Link><Link href="/content-social-media">Content &amp; Social Media</Link><Link href="/marketing-strategy">Marketing Strategy</Link><Link href="/marketing-tools">Tools &amp; Tips</Link><Link href="/library">Search all articles</Link></nav></details>
        <nav className="shell insights-nav" aria-label="Insights categories">
          <span>Explore insights</span>
          <Link href="/website-development">Website Development</Link>
          <Link href="/seo-aeo">SEO &amp; AEO</Link>
          <Link href="/content-social-media">Content &amp; Social Media</Link>
          <Link href="/marketing-strategy">Marketing Strategy</Link>
          <Link href="/marketing-tools">Tools &amp; Tips</Link>
        </nav>
      </div>
    </header>
  );
}
