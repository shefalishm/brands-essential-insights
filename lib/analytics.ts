export const measurementId = "G-HX714HW1PT";
export const analyticsStorageKey = "be-analytics-consent-v1";

export function isAnalyticsHost(hostname: string) {
  return hostname === "insights.brands-essential.com";
}

export function marketingLinkEvent(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    const pathname = url.pathname.replace(/\/$/, "");
    if (url.hostname === "insights.brands-essential.com" && pathname === "/new-year-marketing-2027") return "marketing_offer_click";
    if (url.hostname === "www.brands-essential.com" && pathname === "/contact") return "contact_click";
    return null;
  } catch {
    return null;
  }
}

// Campaign names must be nonpersonal slugs. Never forward arbitrary query data.
const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_content", "utm_term", "utm_source_platform"] as const;
const campaignSlug = /^[a-zA-Z0-9][a-zA-Z0-9._~-]{0,99}$/;

export function analyticsUrl(value: string, includeCampaign = false) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    const safe = new URL(url.origin + url.pathname);
    if (includeCampaign) {
      for (const key of campaignKeys) {
        const slug = url.searchParams.get(key);
        if (slug && campaignSlug.test(slug) && !/^\d{7,}$/.test(slug)) safe.searchParams.set(key, slug);
      }
    }
    return safe.href;
  } catch {
    return "";
  }
}

export function analyticsReferrer(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin + "/" : "";
  } catch {
    return "";
  }
}
