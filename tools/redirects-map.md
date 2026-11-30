# Redirect map

Checked the live apex URL `https://joysun.cm/` and its indexed page. The old site's home response exposed no additional discoverable page URLs in the available crawl, and `https://joysun.cm/sitemap.xml` was not accessible during this pass. The `www` hostname was also inaccessible; the apex host is therefore used as the new canonical host based on the working live URL. Recheck host redirects and crawl the old sitemap before deployment if the old host starts responding differently.

| Old URL | New URL | Status |
|---|---|---|
| `https://joysun.cm/` | `https://joysun.cm/index.html` | 301 |
