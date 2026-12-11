# Comparison improvements, December 11, 2026

The November 12 to December 9 Insights Search Console report showed 9.27K impressions and five clicks. Buffer/Hootsuite/Later had 286 impressions, no clicks and average position 12.2; Wix/Squarespace had 386 impressions, no clicks and position 14.9; the SEO tools comparison had 3,678 impressions, no clicks and position 29.4. These observations prioritize improvements; they do not predict ranking gains.

Updated those three existing URLs with clearer titles and descriptions, direct answers, budget and workflow decisions, and contextual links to the approved US$2,500/month 2027 offer. Original publication dates and URLs are retained; updated dates are December 11. Offer links use no internal UTM tags, preserving acquisition attribution.

Current primary-source checks: [Buffer](https://buffer.com/pricing), [Hootsuite](https://www.hootsuite.com/plans), [Later](https://later.com/pricing/), [Wix](https://www.wix.com/plans), [Squarespace](https://www.squarespace.com/pricing), [Acuity billing](https://support.squarespace.com/hc/en-us/articles/360034944391-Acuity-Scheduling-pricing-billing-and-invoices), [Wix metadata](https://support.wix.com/en/article/adding-seo-title-tags-and-meta-descriptions-to-your-pages), [Ahrefs](https://ahrefs.com/pricing), [SE Ranking](https://seranking.com/subscription.html), [Semrush](https://www.semrush.com/pricing/seo-ai-search/), [Ahrefs volume explanation](https://help.ahrefs.com/en/articles/72571-how-accurate-is-keyword-search-volume-in-ahrefs), [Ahrefs difficulty explanation](https://help.ahrefs.com/en/articles/72265-what-does-kd-stand-for-in-keywords-explorer).

Corrected the Hootsuite approval comparison to distinguish Advanced/Enterprise from Standard. Added Essentials as another small-team option. Regional Ahrefs and SE Ranking price displays are not represented as current USD quotes. The Squarespace fee example is labelled hypothetical. No hands-on product benchmarking or client performance is invented.

Added consent-gated marketing_offer_click to the existing Insights click handler. This records the source page and a query-free destination when someone follows an offer link. Contact clicks retain their separate event. Neither is counted as generate_lead. Development and preview hosts remain excluded. Tests cover destination matching, spoofed domains and non-web URLs; existing privacy sanitization is retained.

Validation: ten tests, lint and production build pass. Generated pages each retain one H1, the correct canonical, the update date and a working offer path. No em dashes added. Live deployment results are recorded separately after verification.

GA4 records four generate_lead events for November 13 to December 10, including two attributed to webgrity.net/referral. These still require reconciliation with Wix enquiries; this release does not silently reclassify historic leads or permanently discard traffic.

Scope: shefalishm/brands-essential-insights and its linked Vercel project only. The separate ChatGPT profile claim is tracked outside this repository.
