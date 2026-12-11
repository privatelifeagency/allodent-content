// AlloDent site components. Built into dist/allodent-site.js (React is external).
// Content comes from the JSON files in this package. Never edit text here.
import { useEffect, useRef, useState } from "react";
import site from "../site.json";
import images from "../images.json";
import redirectsJson from "../redirects.json";
import home from "../pages/home.json";
import aboutUs from "../pages/about-us.json";
import contact from "../pages/contact.json";
import services from "../pages/services.json";
import generalDentistry from "../pages/general-dentistry.json";
import teethCleaning from "../pages/teeth-cleaning.json";
import familyDentistry from "../pages/family-dentistry.json";
import emergency from "../pages/emergency.json";
import oralCancerScreening from "../pages/oral-cancer-screening.json";
import cavityFilling from "../pages/cavity-filling.json";
import rootCanalTreatment from "../pages/root-canal-treatment.json";
import dentalCrowns from "../pages/dental-crowns.json";
import extractions from "../pages/extractions.json";
import wisdomTeethRemoval from "../pages/wisdom-teeth-removal.json";
import periodontist from "../pages/periodontist.json";
import dentures from "../pages/dentures.json";
import dentalImplants from "../pages/dental-implants.json";
import teethWhitening from "../pages/teeth-whitening.json";
import cosmeticDentistry from "../pages/cosmetic-dentistry.json";
import invisalignOrthodontics from "../pages/invisalign-orthodontics.json";
import sedationDentistry from "../pages/sedation-dentistry.json";
import serviceAreas from "../pages/service-areas.json";
import areaPincourt from "../pages/area-pincourt-qc.json";
import areaIlePerrot from "../pages/area-l-ile-perrot-qc.json";
import areaVaudreuil from "../pages/area-vaudreuil-dorion-qc.json";
import areaWestIsland from "../pages/area-west-island-montreal.json";
import areaKirkland from "../pages/area-kirkland-qc.json";
import areaPointeClaire from "../pages/area-pointe-claire-qc.json";
import areaBeaconsfield from "../pages/area-beaconsfield-qc.json";
import areaBaieDurfe from "../pages/area-baie-durfe-qc.json";
import areaDorval from "../pages/area-dorval-qc.json";
import areaDdo from "../pages/area-dollard-des-ormeaux-qc.json";
import areaPierrefonds from "../pages/area-pierrefonds-qc.json";
import areaSaintLazare from "../pages/area-saint-lazare-qc.json";
import areaHudson from "../pages/area-hudson-qc.json";
import cdcp from "../pages/canadian-dental-care-plan.json";
import ifhp from "../pages/the-interim-federal-health-program.json";
import gallery from "../pages/gallery.json";
import thankYou from "../pages/thank-you.json";
import terms from "../pages/terms-and-conditions.json";
import privacy from "../pages/privacy-policy.json";
import offer from "../pages/offer.json";


export const SERVICE_PAGES = ["general-dentistry","teeth-cleaning","family-dentistry","emergency","oral-cancer-screening","cavity-filling","root-canal-treatment","dental-crowns","extractions","wisdom-teeth-removal","periodontist","dentures","dental-implants","teeth-whitening","cosmetic-dentistry","invisalign-orthodontics","sedation-dentistry"];
export const TOWN_PAGES = ["area-pincourt-qc","area-l-ile-perrot-qc","area-vaudreuil-dorion-qc","area-west-island-montreal","area-kirkland-qc","area-pointe-claire-qc","area-beaconsfield-qc","area-baie-durfe-qc","area-dorval-qc","area-dollard-des-ormeaux-qc","area-pierrefonds-qc","area-saint-lazare-qc","area-hudson-qc"];

export const PAGES = {
  "home": home, "about-us": aboutUs, "contact": contact, "services": services,
  "general-dentistry": generalDentistry, "teeth-cleaning": teethCleaning, "family-dentistry": familyDentistry,
  "emergency": emergency, "oral-cancer-screening": oralCancerScreening, "cavity-filling": cavityFilling,
  "root-canal-treatment": rootCanalTreatment, "dental-crowns": dentalCrowns, "extractions": extractions,
  "wisdom-teeth-removal": wisdomTeethRemoval, "periodontist": periodontist, "dentures": dentures,
  "dental-implants": dentalImplants, "teeth-whitening": teethWhitening, "cosmetic-dentistry": cosmeticDentistry,
  "invisalign-orthodontics": invisalignOrthodontics, "sedation-dentistry": sedationDentistry,
  "service-areas": serviceAreas, "area-pincourt-qc": areaPincourt, "area-l-ile-perrot-qc": areaIlePerrot,
  "area-vaudreuil-dorion-qc": areaVaudreuil, "area-west-island-montreal": areaWestIsland, "area-kirkland-qc": areaKirkland,
  "area-pointe-claire-qc": areaPointeClaire, "area-beaconsfield-qc": areaBeaconsfield, "area-baie-durfe-qc": areaBaieDurfe,
  "area-dorval-qc": areaDorval, "area-dollard-des-ormeaux-qc": areaDdo, "area-pierrefonds-qc": areaPierrefonds,
  "area-saint-lazare-qc": areaSaintLazare, "area-hudson-qc": areaHudson,
  "canadian-dental-care-plan": cdcp, "the-interim-federal-health-program": ifhp,
  "gallery": gallery, "thank-you": thankYou, "terms-and-conditions": terms, "privacy-policy": privacy,
  "offer": offer,
};
export { site, images };
export const redirects = redirectsJson;

/** Find the page for a URL path. Returns { name, lang, page } or null. Paths must end with "/". */
export function findPage(path) {
  for (const [name, page] of Object.entries(PAGES)) {
    if (page.routes.fr === path) return { name, lang: "fr", page };
    if (page.routes.en === path) return { name, lang: "en", page };
  }
  return null;
}

/** Key used to pass the visitor's first name and request to the thank-you page. Never put these in the URL. */
export const THANKS_KEY = "allodent_thanks";

/* ---------- helpers ---------- */
const L = (key, lang) => site.uiLabels[key][lang];
const hasLink = (t) => /\[\[[^\]]+\]\]/.test(t);
const tel = `tel:${site.phone.tel}`;
const PHONE = site.phone.display;
const other = (lang) => (lang === "fr" ? "en" : "fr");
const photo = (key) => (images.photos && images.photos[key]) || null;

/** Text with [[label|/link/]] links. Every "514 453-9810" outside a link becomes a tap-to-call link. */
export function Rich({ text }) {
  const out = []; let k = 0;
  const pushText = (s) => {
    const parts = s.split(PHONE);
    parts.forEach((p, i) => { if (p) out.push(p); if (i < parts.length - 1) out.push(<a key={"t" + k++} href={tel}>{PHONE}</a>); });
  };
  const re = /\[\[([^|\]]+)\|([^\]]+)\]\]/g; let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) pushText(text.slice(last, m.index));
    out.push(<a key={"l" + k++} href={m[2]}>{m[1]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) pushText(text.slice(last));
  return <>{out}</>;
}

function fmtTime(hhmm, lang) {
  const [h, m] = hhmm.split(":").map(Number);
  if (lang === "fr") return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
  const ap = h >= 12 ? "p.m." : "a.m."; const h12 = ((h + 11) % 12) + 1;
  return m ? `${h12}:${String(m).padStart(2, "0")} ${ap}` : `${h12} ${ap}`;
}
export function fmtHours(day, lang) {
  if (day.closed) return site.closedLabel[lang];
  return lang === "fr" ? `${fmtTime(day.open, lang)} à ${fmtTime(day.close, lang)}` : `${fmtTime(day.open, lang)} to ${fmtTime(day.close, lang)}`;
}

const ICONS = {
  pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />,
  shield: <><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></>,
  check: <path d="M20 6 9 17l-5-5" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
};
export function Icon({ name, size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>;
}

function AddressLines({ lang }) {
  const d = lang === "fr" ? site.address.displayFr : site.address.displayEn;
  const i = d.indexOf(", " + site.address.city);
  return <>{d.slice(0, i)}<br />{d.slice(i + 2)}</>;
}
function Logo({ lang, width = 160, height = 44 }) {
  return <img src={site.logoUrl} alt={lang === "fr" ? "Logo AlloDent" : "AlloDent logo"} width={width} height={height} />;
}

/* ---------- client behaviour: scroll reveal, header shadow, one FAQ open at a time ---------- */
function useSiteEffects() {
  useEffect(() => {
    const doc = document.documentElement;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(document.querySelectorAll(".ad-reveal"));
    els.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible"); });
    let io;
    if (!reduce && "IntersectionObserver" in window) {
      doc.classList.add("ad-js");
      io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
      els.forEach((el) => { if (!el.classList.contains("is-visible")) io.observe(el); });
    }
    const header = document.querySelector(".ad-header");
    const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); io && io.disconnect(); };
  }, []);
}

/** Dropdown content for the Services and Cities menu items (null for the other items). */
function submenu(href, lang) {
  if (href === services.routes[lang]) {
    return { kind: "services", allLabel: L("allServices", lang), title: L("navServicesTitle", lang), lead: L("navServicesLead", lang),
      groups: services[lang].sections.filter((g) => g.items && g.items.length).map((g) => ({ title: g.h2, links: g.items.map((it) => [it.h3, it.link]) })) };
  }
  if (href === serviceAreas.routes[lang]) {
    const links = serviceAreas[lang].sections[3].body.map((t) => /\[\[([^|\]]+)\|([^\]]+)\]\]/.exec(t)).filter(Boolean).map((m) => [m[1], m[2]]);
    return { kind: "cities", allLabel: L("allCities", lang), title: L("navCitiesTitle", lang), lead: L("navCitiesLead", lang), groups: [{ title: null, links: links.slice(0, Math.ceil(links.length / 2)) }, { title: null, links: links.slice(Math.ceil(links.length / 2)) }] };
  }
  return null;
}

/* ---------- layout ---------- */
export function SiteHeader({ lang, pageName }) {
  const page = PAGES[pageName] || home;
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState(null);
  const panelRef = useRef(null);
  const path = page.routes[lang];
  const isContact = pageName === "contact";
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current; const prev = document.activeElement;
    const focusables = () => Array.from(panel.querySelectorAll("a,button"));
    focusables()[0] && focusables()[0].focus();
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") { const f = focusables(); const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
    };
    document.addEventListener("keydown", onKey); document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; prev && prev.focus && prev.focus(); };
  }, [open]);
  const current = (href) => (href === path || (href !== `/${lang}/` && path.startsWith(href)) || (href.endsWith("/service-areas/") && path.includes("/service-area/")) || (href.endsWith("/services/") && path.includes("/service/")) ? "page" : undefined);
  return (
    <header className="ad-header">
      <div className="ad-wrap ad-header__row">
        <a className="ad-logo" href={`/${lang}/`}><Logo lang={lang} /></a>
        <nav className="ad-nav" aria-label={L("menu", lang)} onKeyDown={(e) => { if (e.key === "Escape" && document.activeElement) document.activeElement.blur(); }}>
          {site.nav[lang].map(([label, href]) => {
            const sub = submenu(href, lang);
            if (!sub) return <a key={href} href={href} aria-current={current(href)}>{label}</a>;
            return (
              <div key={href} className="ad-nav__item">
                <a href={href} aria-current={current(href)} aria-haspopup="true">{label}<svg className="ad-nav__chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></a>
                <div className={"ad-nav__drop ad-nav__drop--" + sub.kind}>
                  <div className="ad-nav__panel">
                    <div className="ad-nav__feature">
                      <span className="ad-nav__fico"><Icon name={sub.kind === "services" ? "shield" : "pin"} size={22} /></span>
                      <div className="ad-nav__ftitle">{sub.title}</div>
                      <p className="ad-nav__flead">{sub.lead}</p>
                      {sub.kind === "cities" && <p className="ad-nav__faddr"><AddressLines lang={lang} /></p>}
                      <a className="ad-nav__fbtn" href={href}>{sub.allLabel} <span aria-hidden="true">&#8594;</span></a>
                      {sub.kind === "services"
                        ? <a className="ad-nav__fline" href={tel}><Icon name="phone" size={16} /><span>{L("sameDayLine", lang)}<br /><strong>{PHONE}</strong></span></a>
                        : <a className="ad-nav__fline" href={site.directionsUrl} target="_blank" rel="noopener"><Icon name="pin" size={16} />{L("directions", lang)}</a>}
                    </div>
                    <div className="ad-nav__cols">
                      {sub.groups.map((g, i) => (
                        <div key={i} className="ad-nav__group" style={{ "--i": i }}>
                          {g.title && <div className="ad-nav__gtitle">{g.title}</div>}
                          {g.links.map(([t, u]) => <a key={u} href={u} aria-current={u === path ? "page" : undefined}><span>{t}</span><svg className="ad-nav__go" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>)}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>
        <div className="ad-header__actions">
          <a className="ad-lang ad-hide-sm" href={page.routes[other(lang)]} hrefLang={other(lang) + "-CA"}>{L("otherLang", lang)}</a>
          {!isContact && <a className="ad-btn ad-btn--outline ad-hide-sm" href={site.bookingPath[lang]}>{site.ctaLabel[lang]}</a>}
          <a className="ad-btn ad-btn--primary ad-btn--sm" href={tel} aria-label={site.callLabel[lang]}><Icon name="phone" size={18} /><span className="ad-hide-sm">{site.callLabel[lang]}</span></a>
          <button className="ad-menu-btn" type="button" aria-label={L("menu", lang)} aria-expanded={open} onClick={() => setOpen(true)}><Icon name="menu" size={22} /></button>
        </div>
      </div>
      {open && (
        <div className="ad-mpanel" role="dialog" aria-modal="true" aria-label={L("menu", lang)} ref={panelRef}>
          <div className="ad-mpanel__top">
            <a className="ad-logo" href={`/${lang}/`}><Logo lang={lang} width={140} height={38} /></a>
            <button className="ad-menu-btn ad-mpanel__close" type="button" aria-label={L("close", lang)} onClick={() => setOpen(false)}><Icon name="x" size={22} /></button>
          </div>
          <nav className="ad-mpanel__nav">
            {site.nav[lang].map(([label, href]) => {
              const sub = submenu(href, lang);
              if (!sub) return <a key={href} href={href} aria-current={current(href)} onClick={() => setOpen(false)}>{label}</a>;
              const isOpen = openSub === href;
              return (
                <div key={href} className="ad-mpanel__item">
                  <div className="ad-mpanel__row">
                    <a href={href} aria-current={current(href)} onClick={() => setOpen(false)}>{label}</a>
                    <button type="button" className="ad-mpanel__toggle" aria-expanded={isOpen} aria-label={L("openSubmenu", lang) + " : " + label} onClick={() => setOpenSub(isOpen ? null : href)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                  </div>
                  {isOpen && <div className="ad-mpanel__sub">{sub.groups.flatMap((g) => g.links).map(([t, u]) => <a key={u} href={u} aria-current={u === path ? "page" : undefined} onClick={() => setOpen(false)}>{t}</a>)}</div>}
                </div>
              );
            })}
            <a href={page.routes[other(lang)]} hrefLang={other(lang) + "-CA"} onClick={() => setOpen(false)}>{L("otherLang", lang)}</a>
          </nav>
          <div className="ad-mpanel__btns">
            {!isContact && <a className="ad-btn ad-btn--primary" href={site.bookingPath[lang]}>{site.ctaLabel[lang]}</a>}
            <a className="ad-btn ad-btn--ghost" href={tel}><Icon name="phone" size={18} />{site.callLabel[lang]}</a>
          </div>
        </div>
      )}
    </header>
  );
}

/** The black LiFet credit bar. Always the very last element on every page. */
export function CreditBar() {
  const c = site.uiLabels.creditText;
  return <div className="ad-credit"><a href={c.href} target="_blank" rel="noopener"><span>{c.before}</span><span className="ad-credit__heart">&#9829;</span><span>{c.after}</span><img src={c.logo} alt={c.logoAlt} /></a></div>;
}

export function SiteFooter({ lang }) {
  const links = ["service-areas", "canadian-dental-care-plan", "the-interim-federal-health-program", "privacy-policy", "terms-and-conditions"];
  return (
    <>
      <footer className="ad-footer">
        <div className="ad-wrap ad-footer__grid">
          <div>
            <a className="ad-footer__logo" href={`/${lang}/`}><Logo lang={lang} width={150} height={40} /></a>
            <p style={{ margin: "14px 0 0" }}><AddressLines lang={lang} /><br /><a href={tel} style={{ color: "#fff" }}>{PHONE}</a></p>
          </div>
          <div>
            <div className="ad-footer__title">{L("hoursTitle", lang)}</div>
            {site.hours.map((d) => <div key={d.day}>{d[lang]} : {fmtHours(d, lang)}</div>)}
          </div>
          <div>
            <div className="ad-footer__title">{L("servicesTitle", lang)}</div>
            {site.homeFeaturedServices.map((n) => <div key={n}><a href={PAGES[n].routes[lang]}>{PAGES[n][lang].h1}</a></div>)}
            <div><a href={services.routes[lang]} style={{ color: "#7FD0F2" }}>{services[lang].h1}</a></div>
          </div>
          <div>
            <div className="ad-footer__title">{L("linksTitle", lang)}</div>
            {links.map((n) => <div key={n}><a href={PAGES[n].routes[lang]}>{PAGES[n][lang].h1}</a></div>)}
          </div>
        </div>
        <div className="ad-wrap ad-footer__bottom"><span>{site.legalNote[lang]}</span><span>© 2026 AlloDent</span></div>
      </footer>
      <CreditBar />
    </>
  );
}

/** Wraps every site page: header, main, footer, then the LiFet credit bar as the last element. */
export function SiteLayout({ lang, pageName, children }) {
  useSiteEffects();
  return (<><SiteHeader lang={lang} pageName={pageName} /><main>{children}</main><SiteFooter lang={lang} /></>);
}

/* ---------- shared blocks ---------- */
function Paras({ body, className = "ad-p" }) { return body.map((b, i) => <p key={i} className={className || undefined}><Rich text={b} /></p>); }
function Checks({ body }) { return <div className="ad-checks">{body.map((b, j) => <div key={j} className="ad-check"><Icon name="check" size={18} /><span><Rich text={b} /></span></div>)}</div>; }
const isList = (body) => body && body.length >= 3 && body.every((b) => b.length < 140 && !hasLink(b));
function Body({ body }) { return isList(body) ? <Checks body={body} /> : <Paras body={body} />; }

function HoursTable({ lang, flat }) {
  return <div className="ad-hours ad-reveal" style={flat ? { border: 0, padding: 0 } : undefined}>{site.hours.map((d) => <div key={d.day} className={"ad-hours__row" + (d.close === "20:00" ? " is-evening" : "") + (d.closed ? " is-closed" : "")}><span>{d[lang]}</span><span>{fmtHours(d, lang)}</span></div>)}</div>;
}

function Crumbs({ lang, items }) {
  return (
    <nav className="pg-crumbs" aria-label={L("crumbAria", lang)}>
      {items.map(([t, u], i) => <span key={i} style={{ display: "contents" }}>{i > 0 && <span aria-hidden="true">/</span>}{u ? <a href={u}>{t}</a> : <span aria-current="page">{t}</span>}</span>)}
    </nav>
  );
}
const homeCrumb = (lang) => [L("crumbHome", lang), `/${lang}/`];

function Btns({ lang, call }) {
  if (call) return <div className="ad-btns"><a className="ad-btn ad-btn--primary" href={tel}><Icon name="phone" size={18} />{site.callLabel[lang]}</a></div>;
  return (
    <div className="ad-btns">
      <a className="ad-btn ad-btn--primary" href={site.bookingPath[lang]}>{site.ctaLabel[lang]}</a>
      <a className="ad-btn ad-btn--ghost" href={tel}><Icon name="phone" size={18} />{PHONE}</a>
    </div>
  );
}

/** Page hero. With a photo or a side card it is 2 columns; with neither, the text is centered. */
function HeroA({ lang, crumbs, h1, intro, extra, img, side, call, ratio = "4 / 5" }) {
  const solo = !img && !side;
  return (
    <section className={"pg-heroA" + (solo ? " pg-heroA--solo" : "")}>
      <div className="ad-wrap">
        <Crumbs lang={lang} items={crumbs} />
        <div className="pg-heroA__grid">
          <div className="pg-heroA__text ad-reveal">
            <h1 className="ad-h1">{h1}</h1>
            {intro && <p className="pg-lead"><Rich text={intro} /></p>}
            {extra}
            <Btns lang={lang} call={call} />
          </div>
          {img && <div className="pg-heroA__media" style={{ aspectRatio: ratio }}><img src={img.src} alt={img.alt ? img.alt[lang] : ""} /></div>}
          {side && <div className="pg-heroA__side">{side}</div>}
        </div>
      </div>
    </section>
  );
}

function Split({ s, white }) {
  return <section className={"ad-band" + (white ? " ad-band--white" : "")}><div className="ad-wrap ad-split ad-reveal"><h2 className="ad-h2 ad-split__side">{s.h2}</h2><div className="ad-split__main"><Body body={s.body} /></div></div></section>;
}
function Stacked({ s, white = true }) {
  return <section className={"ad-band" + (white ? " ad-band--white" : "")}><div className="ad-wrap pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 24, maxWidth: 760 }}>{s.h2}</h2><div className="pg-body"><Body body={s.body} /></div></div></section>;
}
function ImgSplit({ s, img, lang, white }) {
  if (!img) return <Stacked s={s} white={white} />;
  return (
    <section className={"ad-band" + (white ? " ad-band--white" : "")}>
      <div className="ad-wrap ad-split ad-split--center ad-reveal">
        <div style={{ flex: "1 1 440px", minWidth: 0 }}><h2 className="ad-h2" style={{ marginBottom: 20 }}>{s.h2}</h2><Body body={s.body} /></div>
        <div className="ad-photo"><img src={img.src} alt={img.alt ? img.alt[lang] : ""} /></div>
      </div>
    </section>
  );
}
function PhotoBand({ s, img, children }) {
  return (
    <section className="ad-photoband">
      <div className="ad-photoband__img" aria-hidden="true">{img && <img src={img.src} alt="" />}</div>
      <div className="ad-photoband__shade" aria-hidden="true"></div>
      {children || <div className="ad-wrap ad-split ad-reveal"><h2 className="ad-h2 ad-split__side">{s.h2}</h2><div className="ad-split__main"><Body body={s.body} /></div></div>}
    </section>
  );
}

/** FAQ: the first answer is open on load, and opening one closes the others. */
function Faq({ lang, faq }) {
  const listRef = useRef(null);
  if (!faq || !faq.length) return null;
  const onToggle = (e) => {
    const el = e.currentTarget;
    if (!el.open || !listRef.current) return;
    listRef.current.querySelectorAll("details[open]").forEach((d) => { if (d !== el) d.open = false; });
  };
  return (
    <section className="ad-band">
      <div className="ad-wrap ad-split" style={{ alignItems: "flex-start" }}>
        <div className="ad-faq__aside"><h2 className="ad-h2">{L("faqTitle", lang)}</h2>
          <div className="ad-faq__box"><div className="ad-faq__box-title">{L("faqBoxTitle", lang)}</div><a className="ad-btn ad-btn--primary ad-btn--sm" href={tel}>{site.callLabel[lang]}</a></div></div>
        <div className="ad-faq__list" ref={listRef}>
          {faq.map((f, i) => <details key={i} className="ad-faq__item" name="faq" open={i === 0} onToggle={onToggle}><summary><Rich text={f.q} /></summary><p><Rich text={f.a} /></p></details>)}
        </div>
      </div>
    </section>
  );
}

function CtaBand({ lang, hideBooking }) {
  return (
    <section className="ad-cta">
      <div className="ad-wrap ad-cta__row">
        <h2 className="ad-h2">{contact[lang].h1}</h2>
        <div className="ad-btns" style={{ marginTop: 0 }}>
          {!hideBooking && <a className="ad-btn ad-btn--white" href={site.bookingPath[lang]}>{site.ctaLabel[lang]}</a>}
          <a className="ad-btn ad-btn--line-white" href={tel}>{site.callLabel[lang]}</a>
        </div>
      </div>
    </section>
  );
}
function Reviewed({ lang }) { return <div className="ad-wrap"><p className="ad-reviewed">{site.reviewedBy[lang]}</p></div>; }

function RouteCard({ title, stops }) {
  return (
    <div className="pg-route">
      <div className="pg-aside__title">{title}</div>
      <div className="pg-route__line">
        {stops.map(([t, b], i) => <div key={i} className={"pg-stop" + (i === stops.length - 1 ? " is-end" : "")}><span className="pg-stop__dot"></span><div><div className="pg-stop__t">{t}</div>{b && <div className="pg-stop__b">{b}</div>}</div></div>)}
      </div>
    </div>
  );
}

function TodayHours({ lang }) {
  const [txt, setTxt] = useState(null);
  useEffect(() => {
    const day = new Intl.DateTimeFormat("en-US", { timeZone: "America/Toronto", weekday: "long" }).format(new Date());
    const d = site.hours.find((h) => h.day === day);
    if (d) setTxt(fmtHours(d, lang));
  }, [lang]);
  return (
    <div className="ad-info__item"><span className="ad-ico"><Icon name="clock" /></span>
      <div>{txt && <><strong>{L("today", lang)}</strong> : {txt}<br /></>}<span className={txt ? "ad-info__sub" : ""}>{L("eveningLine", lang)}</span></div></div>
  );
}

function serviceCard(name, lang) {
  for (const g of services[lang].sections) for (const it of g.items || []) if (it.link === PAGES[name].routes[lang]) return it;
  return null;
}

/* ---------- appointment form (native, same on the contact page and the offer pages) ---------- */
/**
 * onSubmit(data) is supplied by the app and sends the request to the LiFet CRM. It must return a Promise.
 * data = { firstName, lastName, phone, email, language, reason, reasonOther, source, pageLang, pagePath }
 * After success the visitor goes to the thank-you page. Name and request travel in sessionStorage, never in the URL.
 */
export function AppointmentForm({ lang, source, onSubmit, idPrefix = "f" }) {
  const T = site.form[lang];
  const [state, setState] = useState("idle");
  const id = (k) => `${idPrefix}-${k}`;
  const handle = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      firstName: (fd.get("firstName") || "").toString().trim(), lastName: (fd.get("lastName") || "").toString().trim(),
      phone: (fd.get("phone") || "").toString().trim(), email: (fd.get("email") || "").toString().trim(),
      language: (fd.get("language") || "").toString(), reason: (fd.get("reason") || "").toString(),
      reasonOther: (fd.get("reasonOther") || "").toString().trim(), source, pageLang: lang,
      pagePath: typeof window !== "undefined" ? window.location.pathname : "",
    };
    setState("sending");
    try {
      if (onSubmit) await onSubmit(data);
      try { sessionStorage.setItem(THANKS_KEY, JSON.stringify({ name: data.firstName, reason: data.reason === T.reasons[T.reasons.length - 1] && data.reasonOther ? data.reasonOther : data.reason, language: data.language, phone: data.phone })); } catch (_) {}
      window.location.assign(thankYou.routes[lang]);
    } catch (err) { setState("error"); }
  };
  const field = (name, label, type, ac) => (
    <label className="pg-field" htmlFor={id(name)}><span className="pg-label">{label} <span aria-hidden="true">*</span></span>
      <input className="pg-input" id={id(name)} type={type} name={name} autoComplete={ac} required /></label>
  );
  return (
    <form className="pg-form" onSubmit={handle} noValidate={false}>
      {field("firstName", T.first, "text", "given-name")}
      {field("lastName", T.last, "text", "family-name")}
      {field("phone", T.phone, "tel", "tel")}
      {field("email", T.email, "email", "email")}
      <fieldset className="pg-field pg-field--full pg-fieldset"><legend className="pg-label">{T.lang} <span aria-hidden="true">*</span></legend>
        <div className="pg-choices">{T.langs.map((v, i) => <label key={v} className="pg-choice"><input type="radio" name="language" value={v} defaultChecked={i === 0} required /> {v}</label>)}</div></fieldset>
      <fieldset className="pg-field pg-field--full pg-fieldset"><legend className="pg-label">{T.reason} <span aria-hidden="true">*</span></legend>
        <div className="pg-choices">{T.reasons.map((v) => <label key={v} className="pg-choice"><input type="radio" name="reason" value={v} required /> {v}</label>)}</div>
        <input className="pg-input" type="text" name="reasonOther" placeholder={T.other} aria-label={T.other} style={{ marginTop: 8 }} /></fieldset>
      <p className="pg-consent pg-field--full"><Rich text={T.consent} /></p>
      {state === "error" && <p className="pg-form__error pg-field--full" role="alert"><Rich text={T.error} /></p>}
      <button className="ad-btn ad-btn--primary pg-field--full pg-form__send" type="submit" disabled={state === "sending"}>{state === "sending" ? T.sending : T.send}</button>
    </form>
  );
}

/* ---------- Google reviews (Local Marketing Manager widgets) ---------- */
const REVIEW_H = 300; // measured content height of the carousel (292 px), no inner scroll
const BADGE_H = 196;  // measured content height of the badge (193 px)
function reviewPageSize(width) {
  if (width < 450) return 1;
  if (width < 675) return 2;
  if (width < 918) return 3;
  if (width < 1144) return 4;
  return 5;
}
/** Carousel of Google reviews. The page size follows the width of its own box, on every screen size. */
export function ReviewCarousel({ lang }) {
  const boxRef = useRef(null);
  const [size, setSize] = useState(0);
  useEffect(() => {
    const el = boxRef.current; if (!el) return;
    const update = () => { const w = el.offsetWidth; if (w) setSize(reviewPageSize(w)); };
    update();
    let ro; if ("ResizeObserver" in window) { ro = new ResizeObserver(update); ro.observe(el); } else window.addEventListener("resize", update);
    return () => { ro ? ro.disconnect() : window.removeEventListener("resize", update); };
  }, []);
  return (
    <div className="ad-reviews__carousel" ref={boxRef} style={{ height: REVIEW_H }}>
      {size > 0 && <iframe src={images.reviews.carousel + size} title={L("reviewsFrame", lang)} scrolling="no" loading="lazy" style={{ width: "100%", height: REVIEW_H, border: 0, display: "block" }}></iframe>}
    </div>
  );
}
/** Google rating badge (rating, stars, review count). */
export function ReviewBadge({ lang }) {
  return <div className="ad-reviews__badge"><iframe src={images.reviews.badge} title={L("reviewsFrame", lang)} scrolling="no" loading="lazy" style={{ width: "100%", height: BADGE_H, border: 0, display: "block" }}></iframe></div>;
}
/** White section with the title, the badge and the carousel. */
function ReviewsSection({ lang, badge = true }) {
  return (
    <section className="ad-band ad-band--white ad-reviews">
      <div className="ad-wrap">
        <div className="pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 8 }}>{L("reviewsTitle", lang)}</h2></div>
        {badge && <ReviewBadge lang={lang} />}
        <ReviewCarousel lang={lang} />
      </div>
    </section>
  );
}

/** City links for every service page. */
function CitiesBlock({ lang }) {
  const links = serviceAreas[lang].sections[3].body.map((t) => /\[\[([^|\]]+)\|([^\]]+)\]\]/.exec(t)).filter(Boolean).map((m) => [m[1], m[2]]);
  return (
    <section className="ad-band ad-cities">
      <div className="ad-wrap">
        <div className="pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 12 }}>{L("citiesTitle", lang)}</h2><div className="pg-body"><p className="ad-p">{L("citiesLead", lang)}</p></div></div>
        <div className="ad-cities__grid">{links.map(([t, u]) => <a key={u} className="ad-city ad-reveal" href={u}><span className="ad-city__ico"><Icon name="pin" size={18} /></span><span>{t}</span><svg className="ad-city__go" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>)}</div>
      </div>
    </section>
  );
}

/** Service cards picked for one city, with its own intro. */
function TownServices({ lang, page }) {
  const ts = page.townServices; if (!ts) return null;
  const city = page.crumb[lang];
  const cards = ts.picks.map((n) => [n, serviceCard(n, lang)]).filter(([, it]) => it);
  return (
    <section className="ad-band ad-band--white">
      <div className="ad-wrap">
        <div className="pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 12 }}>{L("townServicesTitle", lang).replace("{city}", city)}</h2><div className="pg-body"><p className="ad-p">{ts[lang]}</p></div></div>
        <div className="pg-cards" style={{ marginTop: 32 }}>{cards.map(([n, it]) => <a key={n} className="pg-card ad-reveal" href={it.link}><span className="pg-card__t">{it.h3}</span><span className="pg-card__b">{it.body}</span><span className="pg-card__go">{L("learnMore", lang)} &#8594;</span></a>)}</div>
        <div className="pg-center" style={{ marginTop: 28 }}><a className="ad-btn ad-btn--outline" href={services.routes[lang]}>{L("allServices", lang)}</a></div>
      </div>
    </section>
  );
}

/** Google map with the AlloDent place card and directions from the city. */
function TownMap({ lang, page }) {
  const city = page.crumb[lang];
  const dir = site.directionsUrl + "&origin=" + encodeURIComponent(page.mapOrigin || city);
  return (
    <section className="ad-band">
      <div className="ad-wrap">
        <div className="pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 28 }}>{L("townMapTitle", lang)}</h2></div>
        <div className="ad-townmap">
          <iframe className="ad-map" src={lang === "fr" ? site.mapEmbed : site.mapEmbedEn} title={lang === "fr" ? "Carte : AlloDent, Pincourt" : "Map: AlloDent, Pincourt"} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          <div className="ad-townmap__card">
            <span className="ad-ico"><Icon name="pin" /></span>
            <div className="ad-townmap__name">AlloDent, Pincourt</div>
            <p className="ad-p" style={{ margin: 0 }}><AddressLines lang={lang} /></p>
            <a className="ad-btn ad-btn--primary" href={dir} target="_blank" rel="noopener">{L("directionsFrom", lang).replace("{city}", city)}</a>
            <a className="ad-btn ad-btn--ghost" href={tel}><Icon name="phone" size={18} />{PHONE}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- pages ---------- */
export function HomePage({ lang, heroSrc }) {
  const c = home[lang]; const S = c.sections; const em = photo("emergency"); const band = photo("about40");
  // The info card sits exactly on the line between the hero and the next section, at every height.
  const infoRef = useRef(null);
  useEffect(() => {
    const el = infoRef.current; if (!el) return;
    const card = el.firstElementChild;
    const host = el.parentElement || el;
    const set = () => host.style.setProperty("--info-h", card.offsetHeight + "px");
    set();
    let ro; if ("ResizeObserver" in window) { ro = new ResizeObserver(set); ro.observe(card); } else window.addEventListener("resize", set);
    return () => { ro ? ro.disconnect() : window.removeEventListener("resize", set); };
  }, []);
  return (
    <SiteLayout lang={lang} pageName="home">
      <section className="ad-hero ad-hero--home">
        <div className="ad-hero__bg" style={heroSrc ? { backgroundImage: `url(${heroSrc})` } : undefined} aria-hidden="true"></div>
        <div className="ad-hero__fade" aria-hidden="true"></div>
        <div className="ad-wrap ad-hero__in">
          <div className="ad-hero__text">
            <div className="ad-badge ad-rise">{L("newPatientsBadge", lang)}</div>
            <h1 className="ad-h1 ad-rise">{c.h1}</h1>
            <p className="ad-hero__intro ad-rise-2"><Rich text={c.intro} /></p>
            <div className="ad-rise-3"><Btns lang={lang} /></div>
          </div>
        </div>
      </section>

      <div className="ad-wrap ad-info" ref={infoRef}>
        <div className="ad-info__card">
          <div className="ad-info__item"><span className="ad-ico"><Icon name="pin" /></span><div><AddressLines lang={lang} /></div></div>
          <TodayHours lang={lang} />
          <div className="ad-info__item"><span className="ad-ico ad-ico--green"><Icon name="phone" /></span><div><a href={tel}><strong>{PHONE}</strong></a><br /><span className="ad-info__sub">{L("sameDayLine", lang)}</span></div></div>
        </div>
      </div>

      <Split s={S[0]} />

      <section className="ad-band ad-band--white">
        <div className="ad-wrap">
          <div className="ad-services__head ad-reveal">
            <div><h2 className="ad-h2">{S[1].h2}</h2><p className="ad-p"><Rich text={S[1].body[0]} /></p></div>
            <a className="ad-btn ad-btn--outline" href={services.routes[lang]}>{L("allServices", lang)}</a>
          </div>
          <div className="ad-cards">
            {site.homeFeaturedServices.map((n, i) => { const it = serviceCard(n, lang); return it && (
              <a key={n} className="ad-card ad-reveal" href={it.link}><span className="ad-card__num">{String(i + 1).padStart(2, "0")}</span><span className="ad-card__title">{it.h3}</span><span className="ad-card__body">{it.body}</span><span className="ad-card__more">{L("learnMore", lang)} <span aria-hidden="true">&#8594;</span></span></a>); })}
          </div>
          <div className="ad-services__more"><Paras body={S[1].body.slice(1)} className="" /></div>
        </div>
      </section>

      <section className="ad-dark">
        <div className={"ad-wrap ad-split ad-split--center" + (em ? "" : " pg-center")}>
          <div style={{ flex: "1 1 460px", minWidth: 0 }} className="ad-reveal">
            <div className="pg-eyebrow">{L("emergencyEyebrow", lang)}</div>
            <h2 className="ad-h2" style={{ marginBottom: 20 }}>{S[2].h2}</h2>
            <p className="ad-p" style={{ marginBottom: 28 }}><Rich text={S[2].body[0]} /></p>
            <a className="ad-btn ad-btn--primary ad-btn--big" href={tel}><Icon name="phone" />{L("callNumber", lang)}</a>
            <div className="ad-notice"><div className="ad-notice__title">{L("closedTitle", lang)}</div><Paras body={S[2].body.slice(1)} /></div>
          </div>
          {em && <div className="ad-photo ad-reveal"><img src={em.src} alt={em.alt[lang]} /></div>}
        </div>
      </section>

      <section className="ad-band">
        <div className="ad-wrap ad-split ad-split--center">
          <div style={{ flex: "1 1 420px", minWidth: 0 }} className="ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 18 }}>{S[3].h2}</h2><Paras body={S[3].body} /></div>
          <HoursTable lang={lang} />
        </div>
      </section>

      <section className="ad-band ad-band--white">
        <div className="ad-wrap pg-center">
          <h2 className="ad-h2 ad-reveal" style={{ maxWidth: 720 }}>{S[4].h2}</h2>
          <div className="ad-steps">{S[4].body.slice(0, 3).map((b, i) => <div key={i} className="ad-step ad-reveal"><span className="ad-step__n">{i + 1}</span><p><Rich text={b} /></p></div>)}</div>
          {S[4].body[3] && <div className="ad-callout ad-reveal" style={{ justifyContent: "center" }}><Icon name="check" size={22} /><span><Rich text={S[4].body[3]} /></span></div>}
        </div>
      </section>

      <section className="ad-band">
        <div className="ad-wrap">
          <div className="ad-panel ad-reveal">
            <div style={{ flex: "1 1 300px" }}><span className="ad-panel__icon"><Icon name="shield" size={30} /></span><h2 className="ad-h2">{S[5].h2}</h2></div>
            <div style={{ flex: "2 1 480px", minWidth: 0 }}><Paras body={S[5].body} /></div>
          </div>
          <div className="ad-perks">{L("chips", lang).map((x) => <div key={x} className="ad-perk ad-reveal"><span className="ad-perk__ico"><Icon name="check" size={18} /></span><span>{x}</span></div>)}</div>
        </div>
      </section>

      <PhotoBand img={band}>
        <div className="ad-wrap ad-split ad-split--center ad-reveal">
          <div style={{ flex: "1 1 300px" }}><div className="ad-big">40+</div><div className="ad-big__label">{L("yearsLabel", lang)}</div></div>
          <div className="ad-split__main"><h2 className="ad-h2" style={{ marginBottom: 18 }}>{S[6].h2}</h2><Paras body={S[6].body} /></div>
        </div>
      </PhotoBand>

      <ReviewsSection lang={lang} />
      <Faq lang={lang} faq={c.faq} />
      <CtaBand lang={lang} />
    </SiteLayout>
  );
}

function ServicesHubPage({ lang }) {
  const c = services[lang]; const groups = c.sections.filter((g) => g.items && g.items.length); const howto = c.sections.find((g) => !g.items || !g.items.length);
  return (
    <SiteLayout lang={lang} pageName="services">
      <HeroA lang={lang} crumbs={[homeCrumb(lang), [c.h1Short || "Services", null]]} h1={c.h1} intro={c.intro} img={photo("servicesHero")} />
      {groups.map((g, i) => (
        <section key={i} className={"ad-band" + (i % 2 === 0 ? " ad-band--white" : "")} style={{ padding: "80px 0" }}>
          <div className="ad-wrap">
            <div className="pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 32 }}>{g.h2}</h2></div>
            <div className="pg-cards">{g.items.map((it) => <a key={it.link} className="pg-card ad-reveal" href={it.link}><span className="pg-card__t">{it.h3}</span><span className="pg-card__b">{it.body}</span><span className="pg-card__go">{L("learnMore", lang)} &#8594;</span></a>)}</div>
          </div>
        </section>
      ))}
      {howto && <PhotoBand s={howto} img={photo("clinicBand")} />}
      <ReviewsSection lang={lang} />
      <Faq lang={lang} faq={c.faq} />
      <CtaBand lang={lang} />
    </SiteLayout>
  );
}

/** All 17 service pages. Section rhythm: split, centered, split, photo band, split, split. */
function ServicePage({ lang, pageName }) {
  const page = PAGES[pageName]; const c = page[lang]; const S = c.sections;
  const isEmergency = pageName === "emergency";
  return (
    <SiteLayout lang={lang} pageName={pageName}>
      <HeroA lang={lang} crumbs={[homeCrumb(lang), [services[lang].h1Short || "Services", services.routes[lang]], [c.h1, null]]} h1={c.h1} intro={c.intro}
        extra={<p className="pg-legal">{site.legalNote[lang]}</p>} img={photo("serviceHero")} call={false} />
      {isEmergency && <section className="ad-dark" style={{ padding: "40px 0" }}><div className="ad-wrap pg-center"><a className="ad-btn ad-btn--primary ad-btn--big" href={tel}><Icon name="phone" />{L("callNumber", lang)}</a></div></section>}
      {S.map((s, i) => {
        if (i === 3) return <PhotoBand key={i} s={s} img={photo("clinicBand")} />;
        if (i === 1) return <Stacked key={i} s={s} white />;
        return <Split key={i} s={s} white={i === 4} />;
      })}
      <ReviewsSection lang={lang} />
      <CitiesBlock lang={lang} />
      <Faq lang={lang} faq={c.faq} />
      {page.reviewedBy && <Reviewed lang={lang} />}
      <CtaBand lang={lang} />
    </SiteLayout>
  );
}

function AreasHubPage({ lang }) {
  const c = serviceAreas[lang]; const S = c.sections; const rt = serviceAreas.routes2[lang];
  const towns = S[3].body.map((t) => { const m = /\[\[([^|\]]+)\|([^\]]+)\]\]/.exec(t); return m ? [m[1], m[2]] : [t, null]; });
  const stops = (k, sec) => rt[k].map(([t, b]) => [t, b === null ? sec.body[0] : b]);
  return (
    <SiteLayout lang={lang} pageName="service-areas">
      <HeroA lang={lang} crumbs={[homeCrumb(lang), [site.nav[lang][2][0], null]]} h1={c.h1} intro={c.intro} img={photo("areasHero")} ratio="1 / 1" />
      <section className="ad-band ad-band--white">
        <div className="ad-wrap">
          <div className="pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 20 }}>{S[0].h2}</h2><div className="pg-body"><p className="ad-p"><Rich text={S[0].body[0]} /></p></div></div>
          <div className="pg-regions" style={{ marginTop: 40 }}>
            <RouteCard title={S[1].h2} stops={stops(0, S[1])} />
            <RouteCard title={S[2].h2} stops={stops(1, S[2])} />
          </div>
        </div>
      </section>
      <section className="ad-band">
        <div className="ad-wrap">
          <div className="pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 32 }}>{S[3].h2}</h2></div>
          <div className="pg-cards">{towns.map(([t, u]) => <a key={u || t} className="pg-card ad-reveal" href={u}><span className="pg-card__t">{t}</span><span className="pg-card__go">{L("learnMore", lang)} &#8594;</span></a>)}</div>
        </div>
      </section>
      <PhotoBand img={photo("clinicBand")}><div className="ad-wrap pg-center ad-reveal"><div className="ad-big">{towns.length}</div><div className="ad-big__label">{S[3].h2}</div></div></PhotoBand>
      <ReviewsSection lang={lang} />
      <Faq lang={lang} faq={c.faq} />
      <CtaBand lang={lang} />
    </SiteLayout>
  );
}

/** All 13 city pages. Hero with the route card on the right. */
function TownPage({ lang, pageName }) {
  const page = PAGES[pageName]; const c = page[lang]; const S = c.sections;
  return (
    <SiteLayout lang={lang} pageName={pageName}>
      <HeroA lang={lang} crumbs={[homeCrumb(lang), [site.nav[lang][2][0], serviceAreas.routes[lang]], [page.crumb[lang], null]]} h1={c.h1} intro={c.intro}
        side={<RouteCard title={S[0].h2} stops={page.route[lang]} />} />
      <Split s={S[0]} white />
      <TownMap lang={lang} page={page} />
      <TownServices lang={lang} page={page} />
      <ImgSplit s={S[1]} img={photo("clinicBand")} lang={lang} white={false} />
      <PhotoBand s={S[2]} img={null} />
      <Stacked s={S[3]} white={false} />
      <ReviewsSection lang={lang} />
      <Faq lang={lang} faq={c.faq} />
      {page.reviewedBy && <Reviewed lang={lang} />}
      <CtaBand lang={lang} />
    </SiteLayout>
  );
}

function AboutPage({ lang }) {
  const c = aboutUs[lang]; const S = c.sections; const team = photo("team") || {};
  return (
    <SiteLayout lang={lang} pageName="about-us">
      <HeroA lang={lang} crumbs={[homeCrumb(lang), [c.h1Short || site.nav[lang][3][0], null]]} h1={c.h1} intro={c.intro} img={photo("aboutHero")} ratio="4 / 3" />
      <section className="ad-band ad-band--white">
        <div className="ad-wrap">
          <div className="pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 12 }}>{S[0].h2}</h2><div className="pg-body" style={{ marginBottom: 40 }}><Paras body={S[0].body} /></div></div>
          <div className="pg-team">{site.dentists.map((d, i) => { const p = team[i]; return (
            <div key={i} className={"pg-person ad-reveal" + (p ? "" : " pg-person--text")}>{p && <img src={p.src} alt={d[lang]} style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", display: "block" }} />}
              <div className="pg-person__body"><div className="pg-person__name">{d[lang]}</div><div className="pg-person__role">{L("dentistRole", lang)}</div></div></div>); })}</div>
        </div>
      </section>
      <Split s={S[1]} />
      <PhotoBand s={S[3]} img={photo("clinicBand")} />
      <Split s={S[2]} white />
      <Split s={S[4]} />
      <Stacked s={S[5]} white />
      <ReviewsSection lang={lang} />
      <Faq lang={lang} faq={c.faq} />
      {aboutUs.reviewedBy && <Reviewed lang={lang} />}
      <CtaBand lang={lang} />
    </SiteLayout>
  );
}

export function ContactPage({ lang, onFormSubmit }) {
  const c = contact[lang]; const S = c.sections;
  // sections in contact.json: 0 address, 1 hours, 2 form, 3 emergency, 4 what to bring
  return (
    <SiteLayout lang={lang} pageName="contact">
      <HeroA lang={lang} crumbs={[homeCrumb(lang), [site.nav[lang][4][0], null]]} h1={c.h1} intro={c.intro} img={photo("contactHero")} ratio="4 / 3" call />
      <section className="ad-band" style={{ paddingTop: 48 }}>
        <div className="ad-wrap ad-split ad-contact">
          <div className="ad-split__main ad-contact__form">
            <div className="ad-reveal"><h2 className="ad-h2" style={{ fontSize: 28, marginBottom: 12 }}>{S[2].h2}</h2><Paras body={S[2].body} /></div>
            <div className="ad-formcard" style={{ padding: 32 }}><AppointmentForm lang={lang} source="contact" onSubmit={onFormSubmit} idPrefix="contact" /></div>
          </div>
          <div className="ad-split__side ad-contact__aside">
            <div className="ad-info__card ad-info__card--stack">
              <div className="ad-info__item" style={{ marginBottom: 16 }}><span className="ad-ico"><Icon name="pin" /></span><div><strong>{S[0].h2}</strong><br /><AddressLines lang={lang} /></div></div>
              <div className="ad-info__item" style={{ marginBottom: 16 }}><span className="ad-ico ad-ico--green"><Icon name="phone" /></span><div><a href={tel}><strong>{PHONE}</strong></a></div></div>
              <div className="pg-aside__title" style={{ marginTop: 8 }}>{S[1].h2}</div>
              <HoursTable lang={lang} flat />
              <div className="pg-aside__title" style={{ marginTop: 24 }}>{S[4].h2}</div>
              <Checks body={S[4].body} />
              <div className="ad-reviews__inline"><ReviewBadge lang={lang} /></div>
            </div>
          </div>
        </div>
      </section>
      <section className="ad-dark">
        <div className="ad-wrap"><div className="ad-notice" style={{ marginTop: 0 }}><div className="ad-notice__title">{S[3].h2}</div><Paras body={S[3].body} /></div></div>
      </section>
      <section className="ad-band" style={{ paddingTop: 72, paddingBottom: 72 }}>
        <div className="ad-wrap"><iframe className="ad-map" src={lang === "fr" ? site.mapEmbed : site.mapEmbedEn} title={lang === "fr" ? "Carte : AlloDent, Pincourt" : "Map: AlloDent, Pincourt"} loading="eager" referrerPolicy="no-referrer-when-downgrade"></iframe></div>
      </section>
      <ReviewsSection lang={lang} badge={false} />
      <Faq lang={lang} faq={c.faq} />
      <CtaBand lang={lang} hideBooking />
    </SiteLayout>
  );
}

/** CDCP and IFHP pages: hero, eligibility and co-pay cards (CDCP only), then article with a side panel. */
function InsurancePage({ lang, pageName }) {
  const page = PAGES[pageName]; const c = page[lang]; const S = c.sections; const isCdcp = pageName === "canadian-dental-care-plan";
  const bring = isCdcp ? S[4] : S[1];
  const articleSecs = isCdcp ? [S[0], S[3], S[4], S[5], S[6]] : S;
  const pct = ["0 %", "40 %", "60 %"];
  return (
    <SiteLayout lang={lang} pageName={pageName}>
      <HeroA lang={lang} crumbs={[homeCrumb(lang), [c.h1, null]]} h1={c.h1} intro={c.intro} img={photo("insuranceHero")} ratio="4 / 3" />
      {isCdcp && (
        <section className="ad-band ad-band--white">
          <div className="ad-wrap pg-center ad-reveal">
            <h2 className="ad-h2" style={{ marginBottom: 16 }}>{S[1].h2}</h2>
            <div className="pg-body"><p className="ad-p"><Rich text={S[1].body[0]} /></p><Checks body={S[1].body.slice(1, 4)} /><p className="ad-p" style={{ marginTop: 16 }}><Rich text={S[1].body[4]} /></p></div>
          </div>
        </section>
      )}
      {isCdcp && (
        <section className="ad-band">
          <div className="ad-wrap">
            <div className="pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 32 }}>{S[2].h2}</h2></div>
            <div className="pg-tiers">{S[2].body.slice(0, 3).map((b, i) => { const [range, rest] = b.split(" : "); return (
              <div key={i} className={"pg-tier ad-reveal" + (i === 0 ? " is-main" : "")}><div className="pg-tier__range">{range}</div><div className="pg-tier__pct">{pct[i]}</div><div className="pg-tier__t">{(rest || "").replace(/\.$/, "")}</div></div>); })}</div>
            <div className="pg-center"><p className="ad-p pg-body" style={{ marginTop: 24 }}><Rich text={S[2].body[3]} /></p></div>
          </div>
        </section>
      )}
      <section className="ad-band ad-band--white">
        <div className="ad-wrap pg-article">
          <div className="pg-article__main">{articleSecs.map((s, i) => <section key={i} className="ad-reveal"><h2 className="ad-h2">{s.h2}</h2><Body body={s.body} /></section>)}</div>
          <aside className="pg-aside">
            <div className="pg-aside__card"><div className="pg-aside__title">{site.ctaLabel[lang]}</div><a className="ad-btn ad-btn--primary" href={site.bookingPath[lang]}>{site.ctaLabel[lang]}</a><a className="ad-btn ad-btn--ghost" href={tel} style={{ marginTop: 12 }}><Icon name="phone" size={18} />{PHONE}</a></div>
            <div className="pg-aside__card"><div className="pg-aside__title">{bring.h2}</div><Checks body={bring.body.slice(0, 2)} /></div>
            <div className="pg-aside__card"><div className="pg-aside__title">{L("hoursTitle", lang)}</div><HoursTable lang={lang} flat /></div>
            <div className="pg-aside__card ad-reviews__inline"><ReviewBadge lang={lang} /></div>
          </aside>
        </div>
      </section>
      <ReviewsSection lang={lang} badge={false} />
      <Faq lang={lang} faq={c.faq} />
      {page.reviewedBy && <Reviewed lang={lang} />}
      <CtaBand lang={lang} />
    </SiteLayout>
  );
}

/** Privacy, terms, gallery: centered hero, then one readable column. */
function TextPage({ lang, pageName }) {
  const page = PAGES[pageName]; const c = page[lang];
  return (
    <SiteLayout lang={lang} pageName={pageName}>
      <section className="pg-heroA pg-heroA--solo pg-heroA--quiet"><div className="ad-wrap"><Crumbs lang={lang} items={[homeCrumb(lang), [c.h1, null]]} /><div className="pg-heroA__grid"><div className="pg-heroA__text"><h1 className="ad-h1">{c.h1}</h1>{c.intro && <p className="pg-lead"><Rich text={c.intro} /></p>}</div></div></div></section>
      {c.sections.length > 0 && <section className="ad-band ad-band--white"><div className="ad-wrap"><div className="pg-legaltext">{c.sections.map((s, i) => <section key={i}><h2 className="ad-h2">{s.h2}</h2><Body body={s.body} /></section>)}</div></div></section>}
      <CtaBand lang={lang} />
    </SiteLayout>
  );
}

/** Landing and thank-you header: centered logo (not a link), no menu. Logo goes left on phones when the language switch is shown. */
function LpHeader({ lang, switchTo }) {
  return (
    <header className="lp-header">
      <div className="ad-wrap lp-header__row">
        <span></span>
        <span className="lp-logo"><Logo lang={lang} /></span>
        {switchTo ? (
          <nav className="lp-lang" aria-label={lang === "fr" ? "Langue" : "Language"}>
            {lang === "fr" ? <><span aria-current="true">FR</span><a href={switchTo} hrefLang="en-CA">EN</a></> : <><a href={switchTo} hrefLang="fr-CA">FR</a><span aria-current="true">EN</span></>}
          </nav>
        ) : <span></span>}
      </div>
    </header>
  );
}

/** Thank-you page for every form on the site. No navbar, no footer, only the credit bar. */
export function ThankYouPage({ lang }) {
  const c = thankYou[lang]; const T = thankYou.labels[lang];
  const [d, setD] = useState(null);
  useEffect(() => { try { const v = sessionStorage.getItem(THANKS_KEY); if (v) setD(JSON.parse(v)); } catch (_) {} }, []);
  const h1 = d && d.name ? T.h1Named.replace("{name}", d.name) : c.h1;
  return (
    <>
      <LpHeader lang={lang} />
      <main>
        <section className="ad-band pg-thanks">
          <div className="ad-wrap pg-center">
            <span className="pg-thanks__icon"><Icon name="check" size={32} /></span>
            <h1 className="ad-h1" style={{ maxWidth: 780, margin: "0 auto" }}>{h1}</h1>
            <p className="pg-lead" style={{ margin: "20px auto 0" }}><Rich text={c.intro} /></p>
            {d && (d.reason || d.language || d.phone) && (
              <div className="pg-aside__card pg-thanks__card">
                <div className="pg-aside__title">{T.summary}</div>
                {d.reason && <div className="ad-hours__row"><span>{T.reason}</span><span>{d.reason}</span></div>}
                {d.language && <div className="ad-hours__row"><span>{T.lang}</span><span>{d.language}</span></div>}
                {d.phone && <div className="ad-hours__row"><span>{T.phone}</span><span>{d.phone}</span></div>}
              </div>
            )}
            <div className="pg-body" style={{ marginTop: 40 }}><Paras body={c.sections[0].body.slice(0, 1)} /></div>
            <div className="ad-btns" style={{ justifyContent: "center" }}><a className="ad-btn ad-btn--primary" href={`/${lang}/`}>{T.home}</a><a className="ad-btn ad-btn--ghost" href={tel}><Icon name="phone" size={18} />{PHONE}</a></div>
          </div>
        </section>
      </main>
      <CreditBar />
    </>
  );
}

/** Ad landing page (/fr/offer/ and /en/offer/). No navbar, logo not clickable, language switch, sticky call bar. */
export function OfferPage({ lang, heroSrc, giftSrc, onFormSubmit }) {
  useSiteEffects();
  const T = offer[lang];
  return (
    <>
      <LpHeader lang={lang} switchTo={offer.routes[other(lang)]} />
      <main>
        <section className="ad-hero">
          <div className="ad-hero__bg" style={heroSrc ? { backgroundImage: `url(${heroSrc})` } : undefined} aria-hidden="true"></div>
          <div className="ad-hero__fade" aria-hidden="true"></div>
          <div className="ad-wrap ad-hero__in">
            <div className="ad-hero__text">
              <div className="ad-badge ad-rise">{T.badge}</div>
              <h1 className="ad-h1 ad-rise lp-h1">{T.h1}</h1>
              <p className="ad-hero__intro ad-rise-2">{T.lead}</p>
              <div className="ad-btns ad-rise-3"><a className="ad-btn ad-btn--primary" href="#reserver">{T.claim}</a><a className="ad-btn ad-btn--ghost" href={tel}><Icon name="phone" size={18} />{PHONE}</a></div>
            </div>
          </div>
        </section>
        <div className="ad-wrap" style={{ position: "relative", marginTop: -56 }}><div className="ad-chips" style={{ marginTop: 0 }}>{T.chips.map((x) => <div key={x} className="ad-chip">{x}</div>)}</div></div>

        <section className="ad-band">
          <div className="ad-wrap">
            <div className="pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 16 }}>{T.incH}</h2><div className="pg-body"><p className="ad-p">{T.incL}</p></div></div>
            <div className="pg-cards" style={{ marginTop: 40 }}>{T.inc.map((x, i) => <div key={i} className="pg-card ad-reveal"><span className="ad-card__num">{i + 1}</span><span className="pg-card__t">{x.h3}</span><span className="pg-card__b">{x.body}</span></div>)}</div>
            <div className="pg-center"><p className="ad-p" style={{ marginTop: 28 }}>{T.price} <a href={tel}>{PHONE}</a></p></div>
          </div>
        </section>

        <section className="ad-band ad-band--white">
          <div className={"ad-wrap ad-split ad-split--center" + (giftSrc ? "" : " pg-center")}>
            {giftSrc && <div className="lp-gift ad-reveal"><span className="lp-gift__glow" aria-hidden="true"></span><div className="lp-gift__float"><div className="lp-gift__buzz"><img src={giftSrc} alt={images.toothbrush.alt[lang]} width="1500" height="200" /></div></div><span className="lp-gift__ground" aria-hidden="true"></span></div>}
            <div style={{ flex: "1 1 440px", minWidth: 0 }} className="ad-reveal">
              <div className="pg-eyebrow">{T.badge}</div>
              <h2 className="ad-h2" style={{ marginBottom: 16 }}>{T.giftH}</h2>
              <div className="pg-body"><p className="ad-p">{T.giftL}</p><Checks body={T.gift} /><p className="pg-legal">{T.terms}</p></div>
              <div className="ad-btns"><a className="ad-btn ad-btn--primary" href="#reserver">{T.claim}</a></div>
              <div className="ad-reviews__inline ad-reviews__inline--left"><ReviewBadge lang={lang} /></div>
            </div>
          </div>
        </section>

        <section className="ad-band" id="reserver">
          <div className="ad-wrap">
            <div className="pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 12 }}>{T.formH}</h2><div className="pg-body"><p className="ad-p">{T.formL}</p></div></div>
            <div className="pg-formwide" style={{ maxWidth: 860, margin: "32px auto 0" }}><AppointmentForm lang={lang} source="offer" onSubmit={onFormSubmit} idPrefix="offer" /></div>
          </div>
        </section>

        <PhotoBand img={photo("clinicBand")}>
          <div className="ad-wrap">
            <div className="pg-center ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 40 }}>{T.whyH}</h2></div>
            <div className="pg-timeline lp-why">{T.why.map((x, i) => <div key={i} className="pg-fact ad-reveal"><div className="pg-card__t">{x.h3}</div><div className="pg-fact__t">{x.body}</div></div>)}</div>
          </div>
        </PhotoBand>

        <ReviewsSection lang={lang} badge={false} />

        <section className="ad-band">
          <div className="ad-wrap ad-split" style={{ alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 380px", minWidth: 0 }} className="ad-reveal">
              <h2 className="ad-h2" style={{ marginBottom: 20 }}>{T.hoursH}</h2>
              <HoursTable lang={lang} />
              <div className="ad-info__item" style={{ marginTop: 24 }}><span className="ad-ico"><Icon name="pin" /></span><div>{T.addr.split("\n").map((l, i) => <span key={i}>{l}<br /></span>)}<span className="ad-info__sub">{T.park}</span></div></div>
            </div>
            <iframe className="ad-map lp-map" src={lang === "fr" ? site.mapEmbed : site.mapEmbedEn} title={T.map} loading="eager" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </section>

        <section className="ad-cta">
          <div className="ad-wrap pg-center">
            <h2 className="ad-h2" style={{ color: "#fff" }}>{T.final}</h2>
            <div className="ad-btns" style={{ justifyContent: "center" }}><a className="ad-btn ad-btn--white" href="#reserver">{T.claim}</a><a className="ad-btn ad-btn--line-white" href={tel}>{PHONE}</a></div>
          </div>
        </section>

        <div className="lp-bar"><div className="ad-wrap lp-bar__row"><a className="ad-btn ad-btn--ghost" href={tel}><Icon name="phone" size={18} />{T.callShort} {PHONE}</a><a className="ad-btn ad-btn--primary" href="#reserver">{T.claim}</a></div></div>
      </main>
      <footer className="ad-footer lp-footer"><div className="ad-wrap ad-footer__bottom"><span>{site.legalNote[lang]}</span><span>© 2026 AlloDent · <a href={privacy.routes[lang]}>{privacy[lang].h1}</a></span></div></footer>
      <CreditBar />
    </>
  );
}

/* ---------- structured data (JSON-LD) for the <head> ---------- */
const DAYS = { Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6, Sunday: 7 };
function crumbsFor(name, lang) {
  const P = PAGES[name]; const c = P[lang]; const homeC = [L("crumbHome", lang), `/${lang}/`];
  if (name === "home" || name === "offer" || name === "thank-you") return null;
  if (SERVICE_PAGES.includes(name)) return [homeC, ["Services", services.routes[lang]], [c.h1, P.routes[lang]]];
  if (TOWN_PAGES.includes(name)) return [homeC, [site.nav[lang][2][0], serviceAreas.routes[lang]], [P.crumb[lang], P.routes[lang]]];
  return [homeC, [c.h1, P.routes[lang]]];
}
/**
 * JSON-LD for one page, as one object with an @graph. Put it in a single <script type="application/ld+json"> in the head.
 * Includes: Dentist (the clinic), WebSite, WebPage, BreadcrumbList, FAQPage, and Service (service and city pages) or Offer (offer pages).
 * No AggregateRating or Review on purpose.
 * Usage in the route head: scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd(match.name, match.lang)) }]
 */
export function jsonLd(name, lang) {
  const P = PAGES[name]; if (!P) return null;
  const c = P[lang]; const S = site.schema; const base = S.siteUrl;
  const url = base + P.routes[lang];
  const clinicId = base + "/#dentist"; const siteId = base + "/#website";
  const cities = TOWN_PAGES.map((n) => ({ "@type": n === "area-west-island-montreal" ? "Place" : "City", name: PAGES[n].crumb[lang], url: base + PAGES[n].routes[lang] }));
  const dentist = {
    "@type": "Dentist", "@id": clinicId, name: site.name || "AlloDent", alternateName: S.alternateName[lang],
    description: home[lang].meta.description, url: base + home.routes[lang], logo: site.logoUrl, image: site.logoUrl,
    telephone: "+" + site.phone.tel.replace(/[^0-9]/g, ""),
    address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postalCode, addressCountry: site.address.country },
    geo: { "@type": "GeoCoordinates", latitude: S.geo.latitude, longitude: S.geo.longitude },
    hasMap: S.hasMap,
    openingHoursSpecification: site.hours.filter((d) => !d.closed).map((d) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: "https://schema.org/" + d.day, opens: d.open, closes: d.close })),
    areaServed: cities, knowsLanguage: S.knowsLanguage, currenciesAccepted: S.currenciesAccepted, paymentAccepted: S.paymentAccepted,
    medicalSpecialty: "https://schema.org/Dentistry", isAcceptingNewPatients: true, sameAs: S.sameAs,
    employee: site.dentists.map((d) => ({ "@type": "Person", name: d[lang], jobTitle: L("dentistRole", lang) })),
  };
  const graph = [dentist,
    { "@type": "WebSite", "@id": siteId, url: base + "/", name: "AlloDent", inLanguage: [lang === "fr" ? "fr-CA" : "en-CA"], publisher: { "@id": clinicId } }];
  const page = { "@type": "WebPage", "@id": url + "#webpage", url, name: c.meta ? c.meta.title : c.h1, inLanguage: lang === "fr" ? "fr-CA" : "en-CA", isPartOf: { "@id": siteId }, about: { "@id": clinicId } };
  if (c.meta && c.meta.description) page.description = c.meta.description;
  const cr = crumbsFor(name, lang);
  if (cr) { page.breadcrumb = { "@id": url + "#breadcrumb" };
    graph.push({ "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: cr.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: base + u })) }); }
  graph.push(page);
  if (c.faq && c.faq.length) graph.push({ "@type": "FAQPage", "@id": url + "#faq", mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1"), acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1") } })) });
  if (SERVICE_PAGES.includes(name)) graph.push({ "@type": "Service", "@id": url + "#service", name: c.h1, serviceType: c.h1, description: c.meta ? c.meta.description : c.intro, url, provider: { "@id": clinicId }, areaServed: cities });
  if (TOWN_PAGES.includes(name)) graph.push({ "@type": "Service", "@id": url + "#service", name: c.h1, serviceType: lang === "fr" ? "Soins dentaires" : "Dental care", url, provider: { "@id": clinicId }, areaServed: { "@type": name === "area-west-island-montreal" ? "Place" : "City", name: P.crumb[lang] } });
  if (name === "offer") graph.push({ "@type": "Offer", "@id": url + "#offer", name: offer[lang].h1, description: offer[lang].lead, url, offeredBy: { "@id": clinicId }, areaServed: cities });
  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Pick the right page component for a page name.
 * heroSrc: imported URL of images/allodent-hero.webp (home and offer pages).
 * giftSrc: imported URL of images/allodent-toothbrush.webp (offer pages).
 * onFormSubmit: async (data) => void, sends the appointment form to the LiFet CRM (contact and offer pages).
 */
export function SitePage({ lang, pageName, heroSrc, giftSrc, onFormSubmit }) {
  if (pageName === "home") return <HomePage lang={lang} heroSrc={heroSrc} />;
  if (pageName === "contact") return <ContactPage lang={lang} onFormSubmit={onFormSubmit} />;
  if (pageName === "offer") return <OfferPage lang={lang} heroSrc={heroSrc} giftSrc={giftSrc} onFormSubmit={onFormSubmit} />;
  if (pageName === "thank-you") return <ThankYouPage lang={lang} />;
  if (pageName === "services") return <ServicesHubPage lang={lang} />;
  if (pageName === "service-areas") return <AreasHubPage lang={lang} />;
  if (pageName === "about-us") return <AboutPage lang={lang} />;
  if (pageName === "canadian-dental-care-plan" || pageName === "the-interim-federal-health-program") return <InsurancePage lang={lang} pageName={pageName} />;
  if (SERVICE_PAGES.includes(pageName)) return <ServicePage lang={lang} pageName={pageName} />;
  if (TOWN_PAGES.includes(pageName)) return <TownPage lang={lang} pageName={pageName} />;
  return <TextPage lang={lang} pageName={pageName} />;
}

/** Kept for older imports: same as SitePage for any non-home page. */
export function ContentPage({ lang, pageName }) { return <SitePage lang={lang} pageName={pageName} />; }
