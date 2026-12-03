import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer data-cta="footer">
      <div className="shell footer-bottom">
        <a className="footer-logo" href={site.wixUrl} aria-label="Brands Essential main website"><Image src="/brands-essential-logo.png" alt="Brands Essential" width={569} height={640} /></a>
        <div className="footer-links">
          <a href={site.wixUrl}>Home</a>
          <a href={`${site.wixUrl}/solutions`}>Solutions</a>
          <Link href="/">Insights</Link>
          <Link href="/marketing-tools">Tools &amp; Tips</Link>
          <a href={`${site.wixUrl}/contact`}>Contact</a>
          <Link href="/library">Search</Link><Link href="/editorial">Editorial approach</Link><a href={`${site.wixUrl}/privacy-policy`}>Privacy</a>
        </div>
        <p>© {new Date().getFullYear()} Brands Essential</p>
      </div>
    </footer>
  );
}
