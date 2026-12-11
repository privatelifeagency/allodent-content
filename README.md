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

## Design (final, approved Dec 10 2026)
- design/allodent.css: the full design system (colours, type, every component, every page layout, responsive rules, motion). Import it once in the root layout. Never rewrite it.
- images/allodent-hero.webp: the hero background on the home page and the offer pages.
- images/allodent-toothbrush.webp: the AlloDent electric toothbrush on the offer pages.
- Google reviews: ReviewsWidget renders the LiFet reputation widget (images.json reviews) and loads its script once; the script sets the height. One white reviews section per page on home, services hub, every service page, cities hub, every city page, about, contact, CDCP, IFHP and the offer pages. City pages also show a map with a "Directions from your location" button and their own 6 service cards and intro on a dark band. Service pages list the 13 cities.
- The header has Services and Villes dropdowns (hover or keyboard focus opens the list, a click opens the hub). The map is the Google place embed for AlloDent, in the page language, loaded with the page.
- site.json uiLabels: every interface label, in French and English. site.json form: every appointment form label.
- images.json photos: all null for now. A section without a photo renders centered and complete. Add real clinic photos there later; the components pick them up.
- Layout rules built into the CSS: on tablet and phone, 2 column heroes drop their photo and every collapsed column is centered (opening hours rows keep day left, time right). Any short last row of cards is centered on every screen size. The first FAQ answer is open on load and only one is open at a time.
- The LiFet credit bar (.ad-credit) is the last element on every page, a sibling after the footer, never inside it.

## Ready-made page components (use these, do not rebuild pages by hand)
dist/allodent-site.js exports React components that render every page exactly as approved, with all text wired to the JSON files:
- SitePage({ lang, pageName, heroSrc, giftSrc, onFormSubmit }): picks the right page. lang is "fr" or "en". pageName is a page file name (home, contact, offer, thank-you, emergency, area-hudson-qc...). heroSrc is the imported URL of images/allodent-hero.webp (used by home and offer). giftSrc is the imported URL of images/allodent-toothbrush.webp (offer pages). onFormSubmit is an async function the app supplies to send the appointment form to the LiFet CRM (used by contact and offer).
- onFormSubmit(data) receives { firstName, lastName, phone, email, language, reason, reasonOther, source, pageLang, pagePath }. source is "contact" or "offer". Resolve when the CRM accepted it, throw on failure (the form then shows the error and the phone number). On success the component stores the first name and request in sessionStorage (key THANKS_KEY) and goes to /fr/thank-you/ or /en/thank-you/, which shows "Merci Marie, votre demande est envoyée". Never put personal data in the URL.
- Page templates: home, services hub, 17 service pages, cities hub, 13 city pages (route card from the page's route field), about, contact (native form, map), CDCP and IFHP (co-pay cards on CDCP), privacy, terms, gallery, thank-you (no navbar, no footer, credit bar only), offer (/fr/offer/ and /en/offer/: no navbar, logo not clickable, FR | EN switch, sticky call bar, form, minimal footer).
- findPage(path): returns { name, lang, page } for a URL path with trailing slash, or null (404).
- jsonLd(name, lang): the full JSON-LD for a page as one @graph (Dentist with address, geo, hours, map, languages, areaServed, dentists; WebSite; WebPage; BreadcrumbList; FAQPage; Service on service and city pages; Offer on the offer pages). Put it in one <script type="application/ld+json"> in the head and remove any other JSON-LD. No ratings or reviews on purpose.
- PAGES, SERVICE_PAGES, TOWN_PAGES, THANKS_KEY, site, images, redirects: the content, for SEO tags and routing.
- AppointmentForm, HomePage, ContactPage, OfferPage, ThankYouPage, SiteLayout, SiteHeader, SiteFooter, CreditBar: the parts, if needed.
The components do not set <head> tags: the app keeps doing title, meta, canonical, hreflang, robots and JSON-LD from each page file.
Source: src/site.jsx (built with esbuild, React external).
