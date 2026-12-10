# AlloDent website content

All text for allodent.net, written and checked outside AI Studio. AI Studio uses these files as they are. It does not rewrite, shorten or add text.

## Files
- site.json: clinic facts (address, phone, hours, dentists, languages, brand colours, reviewer line, legal note).
- images.json: the logo and favicon (downloaded once during the build), and real clinic photos once they arrive..
- redirects.json: 301 redirects, host rules and hreflang rule.
- pages/*.json: one file per page, French and English together.

## Page format
- routes.fr / routes.en: exact URL, with trailing slash.
- meta.title, meta.description: use exactly.
- h1, intro, sections[].h2, sections[].body[] (one paragraph per item), sections[].items[] (cards with h3, body, link, image).
- faq[]: q and a. Render as a visible FAQ section and as FAQPage structured data with the same text.
- Links are written [[anchor text|/path/]]. Render as a normal link with that anchor text.
- reviewedBy: show site.json reviewedBy line under the H1 or at the end of the page.
- legalNote: show site.json legalNote on every service page.
- robots: when present, use it as the meta robots value.
- Keys starting with _ (like _pending, _sources, _note) are notes for the team. Never show them on the site.

## Rules
- No em dash or en dash anywhere. No "near me". No reviews, ratings or testimonials (Quebec dentist advertising rules).
- Run `python3 check.py` before every commit.

## Design (approved Dec 10 2026)
- design/allodent.css: the full design system (colours, type, every component, responsive rules, motion). Import it once in the root layout. Never rewrite it.
- design/home.html: the approved homepage, rendered with the real French content. Copy its HTML structure and class names exactly. HTML comments name the content field for each text.
- images/allodent-hero.webp: the home hero background.
- site.json uiLabels: every interface label (badges, chips, buttons, headings that are not page content), in French and English.
- site.json homeFeaturedServices: the 6 service cards on the homepage.
- The reviewedBy line goes at the bottom of the About page and at the bottom of every service page, never in a hero.
- The LiFet credit bar (.ad-credit) is a sibling right after the footer on every page, never inside it.

## Ready-made page components (use these, do not rebuild pages by hand)
dist/allodent-site.js exports React components that render every page exactly as approved, with all text already wired to the JSON files:
- SitePage({ lang, pageName, heroSrc }): picks the right page. lang is "fr" or "en". pageName is a page file name (home, contact, emergency, area-hudson-qc...). heroSrc is the imported hero image URL (home only).
- findPage(path): returns { name, lang, page } for a URL path with trailing slash, or null (404).
- PAGES, SERVICE_PAGES, site, images, redirects: the content, for SEO tags and routing.
- HomePage, ContactPage, ContentPage, SiteLayout, SiteHeader, SiteFooter: the parts, if needed.
The components include the header, mobile menu, footer and LiFet credit bar, the scroll reveal, the header shadow, today's hours, the contact form embed and the map. They do not set <head> tags: the app keeps doing title, meta, canonical, hreflang and JSON-LD.
Source: src/site.jsx (built with esbuild, React external).
