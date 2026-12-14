# Insights URL notifications

The Insights host has a root-level UTF-8 IndexNow verification file. It is an ownership proof for URL notifications, not a credential granting access to business accounts. Do not use it for unrelated hosts.

Submit only new, materially updated or deleted Insights URLs to https://www.bing.com/indexnow with host, key, keyLocation and urlList. This setup does not run a scheduled job or automatically submit the whole archive. Verify the live key file before notification and retain the HTTP result outside the public repository.

HTTP 200 confirms receipt. HTTP 202 means receipt with key validation pending. Neither establishes completed indexing or rankings. Google Search Console URL Inspection remains a separate workflow.

Sources checked December 14, 2026: https://www.indexnow.org/documentation and https://www.indexnow.org/faq .
