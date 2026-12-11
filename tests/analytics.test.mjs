import assert from "node:assert/strict";
import test from "node:test";
import { analyticsReferrer, analyticsUrl, isAnalyticsHost, marketingLinkEvent } from "../lib/analytics.ts";

test("marketing funnel distinguishes offer visits from contact clicks without counting them as leads", () => {
  assert.equal(marketingLinkEvent("https://insights.brands-essential.com/new-year-marketing-2027"), "marketing_offer_click");
  assert.equal(marketingLinkEvent("https://insights.brands-essential.com/new-year-marketing-2027/#lets-talk"), "marketing_offer_click");
  assert.equal(marketingLinkEvent("https://www.brands-essential.com/contact?utm_source=insights"), "contact_click");
  for (const url of ["invalid", "https://example.com/contact", "https://insights.brands-essential.com/new-year-marketing-2027-other", "https://www.brands-essential.com.example.com/contact", "http://www.brands-essential.com/contact", "mailto:varsha@brands-essential.com"]) assert.equal(marketingLinkEvent(url), null);
});

test("development and preview traffic cannot enter production analytics", () => {
  assert.equal(isAnalyticsHost("insights.brands-essential.com"), true);
  for (const host of ["localhost", "127.0.0.1", "preview.vercel.app", "example.com", "insights.brands-essential.com.example.com"]) assert.equal(isAnalyticsHost(host), false);
});

test("campaign attribution keeps approved slugs without leaking form data or ad identifiers", () => {
  const url = analyticsUrl("https://insights.brands-essential.com/insights/example?utm_source=linkedin&utm_medium=organic_social&utm_campaign=website_planning&utm_content=quote_checklist&email=person%40example.com&message=private&gclid=ad-id#private", true);
  assert.equal(url, "https://insights.brands-essential.com/insights/example?utm_source=linkedin&utm_medium=organic_social&utm_campaign=website_planning&utm_content=quote_checklist");
});

test("nonpersonal campaign names are bounded and validated", () => {
  assert.equal(analyticsUrl("https://insights.brands-essential.com/?utm_source=person%40example.com&utm_campaign=1234567890&utm_content=" + "x".repeat(101), true), "https://insights.brands-essential.com/");
  assert.equal(analyticsUrl("https://insights.brands-essential.com/?utm_campaign=https%3A%2F%2Fprivate.example", true), "https://insights.brands-essential.com/");
});

test("ordinary page history and referrers exclude query data, fragments and credentials", () => {
  assert.equal(analyticsUrl("https://user:password@example.com/page?utm_source=linkedin#private"), "https://example.com/page");
  assert.equal(analyticsReferrer("https://example.com/private/path?token=secret#private"), "https://example.com/");
});

test("invalid and non-web URLs are not sent to analytics", () => {
  for (const value of ["", "broken", "javascript:alert(1)", "mailto:person@example.com", "file:///private/file"]) {
    assert.equal(analyticsUrl(value, true), "");
    assert.equal(analyticsReferrer(value), "");
  }
});
