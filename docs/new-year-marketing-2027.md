# New Year 2027 offer page

Created 6 December 2026 for the campaign beginning 7 December.

## Agreed offer

- US$2,500 per month, paid month to month, without a long-term retainer.
- Marketing strategy, social media, articles/content, email campaigns and SEO/AEO/GEO strategy.
- Monthly priorities and delivery scope agreed through a client conversation. No public content quotas or invented unlimited-work promise.
- Available until 28 December 2026, for an agreed January 2027 start.

## Design research

Reviewed live copy and browser screenshots of these pages on 6 December 2026:

- https://www.designjoy.co/ : a direct subscription proposition, prominent flexibility and a visually distinct offer card.
- https://www.manypixels.co/pricing : clear monthly pricing and terms, scannable service explanations and buying-question FAQs.
- https://www.brands-essential.com/ : existing Questrial-style display typography, navy/yellow palette and simple language about experience and AI.

Also read https://www.superside.com/web-design-services for service grouping and copy hierarchy. Its visual review was limited to a loading screen, so it was not used as a verified visual reference. These references are design observations, not evidence of conversion performance.

## Implementation

- Canonical route: `/new-year-marketing-2027` in the existing Insights project only.
- Responsive original design with a CSS 2027 illustration, no additional image download, video, font or client-side dependency.
- Campaign page removes the article-category navigation and points its header action to the enquiry section; ordinary Insights navigation is unchanged.
- Uses the existing Wix contact form through a clearly labelled button, with nonpersonal campaign parameters, plus a direct email alternative. No new on-page form or backend has been added. The destination form was visually verified, without creating a test enquiry.
- Canonical metadata, custom social preview, Service/Offer structured data and sitemap entry.
- No Wix edits, outreach, homepage banner or indexing submissions in this change.

## Verification

- Desktop and 390px mobile visual checks; mobile price appears before the first CTA.
- Hero anchor, FAQ expansion and contact destination checked in the browser.
- Production build, ESLint, nine existing tests and whitespace checks passed.

## Campaign close

The page visibly states the dated deadline. After 28 December, replace the promotional offer with a closed-offer message or an evergreen enquiry page and remove the expired Offer schema. No deadline extension or recurring price guarantee has been invented.
