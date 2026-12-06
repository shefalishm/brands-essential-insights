import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import styles from "./page.module.css";

const contact = `${site.wixUrl}/contact?utm_source=insights&utm_medium=referral&utm_campaign=be_newyear_2027&utm_content=offer_page`;
const title = "Your Marketing Team for US$2,500/Month | New Year 2027";
const description = "Start 2027 with Brands Essential: marketing strategy, social media, content, email and SEO, AEO and GEO strategy for US$2,500/month. Month to month. Enquire by 28 December 2026.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Brands Essential` }, description,
  alternates: { canonical: "/new-year-marketing-2027" },
  openGraph: { title, description, url: "/new-year-marketing-2027", type: "website", images: [{ url: "/new-year-marketing-2027/opengraph-image", width: 1200, height: 630, alt: "Your 2027 marketing team. US$2,500 per month. Brands Essential." }] },
  twitter: { card: "summary_large_image", title, description, images: ["/new-year-marketing-2027/opengraph-image"] },
};

const services = [
  { name: "Marketing strategy", detail: "Know what to focus on, who to reach and what to say. A practical plan built around your business." },
  { name: "Social media", detail: "Give your brand a consistent voice, with content planning, creation and management." },
  { name: "Articles & content", detail: "Useful blogs and brand content that answer your customers’ questions and support your sales conversations." },
  { name: "Email campaigns", detail: "Keep in touch with your audience through relevant campaigns with a clear purpose." },
  { name: "SEO & AI search strategy", detail: "Connect SEO, AEO and GEO planning so your content is clearer for people, search engines and AI discovery." },
];
const faqs = [
  { question: "What does US$2,500 per month cover?", answer: "Access to our marketing team across strategy, social media, content, email campaigns and SEO, AEO and GEO strategy. We agree the monthly priorities and scope with you before starting, based on your goals and existing setup." },
  { question: "Do I need to commit for six months?", answer: "No. This is a month-to-month engagement, paid monthly. We agree the working arrangements with you before you start." },
  { question: "What if I already have someone doing my marketing?", answer: "We can work alongside your existing team. We agree where support is needed, who owns each part and how the work fits together." },
  { question: "How do you use AI?", answer: "We use AI to support research, ideas and production efficiency. People guide the strategy, check the work and make the decisions. Your business context and brand voice shape what we create." },
  { question: "When does the offer close?", answer: "The New Year offer is available until 28 December 2026 for a January 2027 start. Send us an enquiry so we can discuss your needs and agree the scope and start date." },
];

export default function NewYearOffer() {
  const schema = {
    "@context": "https://schema.org", "@type": "Service", name: "2027 Monthly Marketing Partnership",
    url: `${site.url}/new-year-marketing-2027`, description,
    provider: { "@type": "Organization", name: "Brands Essential", url: site.wixUrl },
    offers: { "@type": "Offer", price: "2500", priceCurrency: "USD", validThrough: "2026-12-28", description: "Month-to-month marketing support. Priorities and delivery scope agreed before starting." },
  };
  return <div className={styles.offer}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className={styles.hero} aria-labelledby="offer-title">
      <div className={styles.wrap}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>THE NEW YEAR MARKETING OFFER</p>
            <h1 id="offer-title">New year.<br />Your own<br /><span>marketing team.</span></h1>
            <p className={styles.intro}>Get your marketing moving without hiring a whole team or committing to a long retainer.</p>
            <p className={styles.mobilePrice}><strong>US$2,500</strong> / month <span>Month-to-month payments.</span></p>
            <a className={styles.primary} href="#lets-talk">Let’s talk about January</a>
            <p className={styles.heroNote}>For founders and growing businesses ready for their next chapter.</p>
          </div>
          <aside className={styles.offerCard} aria-label="New Year offer price and terms">
            <div className={styles.cardTop}><span>BRANDS ESSENTIAL</span><span>JANUARY START</span></div>
            <div className={styles.year} aria-hidden="true">20<span>27</span><i /></div>
            <div className={styles.priceBlock}><p>Your marketing team</p><p className={styles.price}><span>US$</span>2,500<span>/ month</span></p></div>
            <div className={styles.cardBottom}><strong>Month to month.</strong><span>No long-term retainer.</span></div>
          </aside>
        </div>
        <div className={styles.heroFoot}><span>Strategy. Content. Execution.</span><p>Available until <strong>28 December 2026</strong> for a January 2027 start.</p></div>
      </div>
    </section>

    <section className={`${styles.wrap} ${styles.services}`} aria-labelledby="support-title">
      <div className={styles.sectionHead}><p className={styles.eyebrow}>ONE TEAM, CONNECTED MARKETING</p><h2 id="support-title">Less to juggle.<br />More moving forward.</h2><p>You run the business. We bring the strategy and hands-on support to help your marketing keep up.</p></div>
      <div className={styles.serviceList}>{services.map(({ name, detail }) => <article key={name}><h3>{name}</h3><p>{detail}</p></article>)}</div>
      <p className={styles.scopeNote}>Together, we agree a practical monthly scope around your goals, existing setup and priorities before starting.</p>
    </section>

    <section className={styles.approach} aria-labelledby="approach-title">
      <div className={`${styles.wrap} ${styles.approachGrid}`}>
        <div><p className={styles.eyebrow}>BUILT AROUND YOUR BUSINESS</p><h2 id="approach-title">A team that gets it.<br /><span>A plan that fits.</span></h2><p>Your goals, customers and budget come first. We understand where you are, agree what matters most and build a focused marketing plan with you.</p><p>Experienced strategic thinking, supported by AI for efficient execution. Human judgement and your brand voice stay at the centre.</p><a className={styles.textLink} href={`${site.wixUrl}/case-studies`}>Explore our client work</a></div>
        <div className={styles.process}>
          <article><span aria-hidden="true" className={styles.processShape} /><div><h3>Start with a conversation.</h3><p>Tell us what you’re building, what’s working and where you need support.</p></div></article>
          <article><span aria-hidden="true" className={styles.processShape} /><div><h3>Agree the priorities.</h3><p>We shape the work together around your goals and the monthly budget.</p></div></article>
          <article><span aria-hidden="true" className={styles.processShape} /><div><h3>Get moving in January.</h3><p>We put the plan into action, review the work and adjust as your business develops.</p></div></article>
        </div>
      </div>
    </section>

    <section id="lets-talk" className={styles.contact} aria-labelledby="contact-title" data-cta="new-year-offer">
      <div className={`${styles.wrap} ${styles.contactGrid}`}>
        <div><p className={styles.eyebrow}>LET’S MAKE JANUARY COUNT</p><h2 id="contact-title">Your next chapter<br />starts with a<br /><span>conversation.</span></h2></div>
        <div className={styles.contactCard}><p className={styles.contactPrice}>US$2,500 <span>/ month</span></p><p>Tell us about your business and what you’d like to achieve. We’ll talk through where our team can help.</p><a className={styles.primary} href={contact}>Discuss my 2027 marketing</a><p className={styles.contactHint}>Opens our contact form. Mention “2027 offer” in your message.</p><div className={styles.email}><span>Prefer email?</span><a href={`mailto:${site.email}?subject=2027%20marketing%20offer`}>{site.email}</a></div><p className={styles.deadline}>Month-to-month payments.<br />Offer available until <strong>28 December 2026.</strong></p></div>
      </div>
    </section>

    <section className={`${styles.wrap} ${styles.faq}`} aria-labelledby="faq-title"><div><p className={styles.eyebrow}>A FEW USEFUL ANSWERS</p><h2 id="faq-title">Before we talk.</h2></div><div>{faqs.map(({ question, answer }) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>
    <div className={`${styles.wrap} ${styles.back}`}><Link href="/">Explore Brands Essential Insights</Link><a href={site.wixUrl}>Visit our main website</a></div>
  </div>;
}
