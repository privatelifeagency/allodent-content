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

export const SERVICE_PAGES = ["general-dentistry","teeth-cleaning","family-dentistry","emergency","oral-cancer-screening","cavity-filling","root-canal-treatment","dental-crowns","extractions","wisdom-teeth-removal","periodontist","dentures","dental-implants","teeth-whitening","cosmetic-dentistry","invisalign-orthodontics","sedation-dentistry"];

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

/* ---------- helpers ---------- */
const L = (key, lang) => site.uiLabels[key][lang];
const hasLink = (t) => /\[\[[^\]]+\]\]/.test(t);

export function Rich({ text }) {
  const out = []; const re = /\[\[([^|\]]+)\|([^\]]+)\]\]/g; let last = 0, m, i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<a key={i++} href={m[2]}>{m[1]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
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
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>;
}

const tel = `tel:${site.phone.tel}`;
function AddressLines({ lang }) {
  const d = lang === "fr" ? site.address.displayFr : site.address.displayEn;
  const i = d.indexOf(", " + site.address.city);
  return <>{d.slice(0, i)}<br />{d.slice(i + 2)}</>;
}
const other = (lang) => (lang === "fr" ? "en" : "fr");

/* ---------- client behaviour: scroll reveal + header shadow ---------- */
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

/* ---------- layout ---------- */
export function SiteHeader({ lang, pageName }) {
  const page = PAGES[pageName] || home;
  const [open, setOpen] = useState(false);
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
  const current = (href) => (href === path || (href !== `/${lang}/` && path.startsWith(href)) ? "page" : undefined);
  return (
    <header className="ad-header">
      <div className="ad-wrap ad-header__row">
        <a className="ad-logo" href={`/${lang}/`}><img src={site.logoUrl} alt={lang === "fr" ? "Logo AlloDent" : "AlloDent logo"} width="160" height="44" /></a>
        <nav className="ad-nav" aria-label={L("menu", lang)}>
          {site.nav[lang].map(([label, href]) => <a key={href} href={href} aria-current={current(href)}>{label}</a>)}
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
            <a className="ad-logo" href={`/${lang}/`}><img src={site.logoUrl} alt={lang === "fr" ? "Logo AlloDent" : "AlloDent logo"} width="140" height="38" /></a>
            <button className="ad-menu-btn ad-mpanel__close" type="button" aria-label={L("close", lang)} onClick={() => setOpen(false)}><Icon name="x" size={22} /></button>
          </div>
          <nav className="ad-mpanel__nav">
            {site.nav[lang].map(([label, href]) => <a key={href} href={href} aria-current={current(href)} onClick={() => setOpen(false)}>{label}</a>)}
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

export function SiteFooter({ lang }) {
  const links = ["service-areas", "canadian-dental-care-plan", "the-interim-federal-health-program", "privacy-policy", "terms-and-conditions"];
  return (
    <>
      <footer className="ad-footer">
        <div className="ad-wrap ad-footer__grid">
          <div>
            <a className="ad-footer__logo" href={`/${lang}/`}><img src={site.logoUrl} alt={lang === "fr" ? "Logo AlloDent" : "AlloDent logo"} width="150" height="40" /></a>
            <p style={{ margin: "14px 0 0" }}><AddressLines lang={lang} /><br /><a href={tel} style={{ color: "#fff" }}>{site.phone.display}</a></p>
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
      <div className="ad-credit"><a href={site.uiLabels.creditText.href} target="_blank" rel="noopener"><span>{site.uiLabels.creditText.before}</span><span className="ad-credit__heart">&#9829;</span><span>{site.uiLabels.creditText.after}</span><img src={site.uiLabels.creditText.logo} alt={site.uiLabels.creditText.logoAlt} /></a></div>
    </>
  );
}

/** Wraps every page: header, main, footer, then the LiFet credit bar as the last element. */
export function SiteLayout({ lang, pageName, children }) {
  useSiteEffects();
  return (<><SiteHeader lang={lang} pageName={pageName} /><main>{children}</main><SiteFooter lang={lang} /></>);
}

/* ---------- shared blocks ---------- */
function Paras({ body, className = "ad-p" }) { return body.map((b, i) => <p key={i} className={className}><Rich text={b} /></p>); }

function HoursTable({ lang }) {
  return <div className="ad-hours ad-reveal">{site.hours.map((d) => <div key={d.day} className={"ad-hours__row" + (d.close === "20:00" ? " is-evening" : "") + (d.closed ? " is-closed" : "")}><span>{d[lang]}</span><span>{fmtHours(d, lang)}</span></div>)}</div>;
}

function Faq({ lang, faq }) {
  if (!faq || !faq.length) return null;
  return (
    <section className="ad-band">
      <div className="ad-wrap ad-split" style={{ alignItems: "flex-start" }}>
        <div className="ad-faq__aside"><h2 className="ad-h2">{L("faqTitle", lang)}</h2>
          <div className="ad-faq__box"><div className="ad-faq__box-title">{L("faqBoxTitle", lang)}</div><a className="ad-btn ad-btn--primary ad-btn--sm" href={tel}>{site.callLabel[lang]}</a></div></div>
        <div className="ad-faq__list">{faq.map((f, i) => <details key={i} className="ad-faq__item"><summary><Rich text={f.q} /></summary><p><Rich text={f.a} /></p></details>)}</div>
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

/* ---------- pages ---------- */
export function HomePage({ lang, heroSrc }) {
  const c = home[lang]; const S = c.sections;
  return (
    <SiteLayout lang={lang} pageName="home">
      <section className="ad-hero">
        <div className="ad-hero__bg" style={heroSrc ? { backgroundImage: `url(${heroSrc})` } : undefined} aria-hidden="true"></div>
        <div className="ad-hero__fade" aria-hidden="true"></div>
        <div className="ad-wrap ad-hero__in">
          <div className="ad-hero__text">
            <div className="ad-badge ad-rise">{L("newPatientsBadge", lang)}</div>
            <h1 className="ad-h1 ad-rise">{c.h1}</h1>
            <p className="ad-hero__intro ad-rise-2"><Rich text={c.intro} /></p>
            <div className="ad-btns ad-rise-3">
              <a className="ad-btn ad-btn--primary" href={site.bookingPath[lang]}>{site.ctaLabel[lang]}</a>
              <a className="ad-btn ad-btn--ghost" href={tel}><Icon name="phone" size={18} />{site.phone.display}</a>
            </div>
          </div>
        </div>
      </section>

      <div className="ad-wrap ad-info">
        <div className="ad-info__card">
          <div className="ad-info__item"><span className="ad-ico"><Icon name="pin" /></span><div><AddressLines lang={lang} /></div></div>
          <TodayHours lang={lang} />
          <div className="ad-info__item"><span className="ad-ico ad-ico--green"><Icon name="phone" /></span><div><strong>{site.phone.display}</strong><br /><span className="ad-info__sub">{L("sameDayLine", lang)}</span></div></div>
        </div>
        <div className="ad-chips">{L("chips", lang).map((t) => <div key={t} className="ad-chip">{t}</div>)}</div>
      </div>

      <section className="ad-band">
        <div className="ad-wrap ad-split ad-reveal">
          <h2 className="ad-h2 ad-split__side">{S[0].h2}</h2>
          <div className="ad-split__main"><Paras body={S[0].body} /></div>
        </div>
      </section>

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
        <div className="ad-wrap ad-split ad-split--center">
          <div style={{ flex: "1 1 460px", minWidth: 0 }} className="ad-reveal">
            <div className="ad-eyebrow">{L("emergencyEyebrow", lang)}</div>
            <h2 className="ad-h2" style={{ marginBottom: 20 }}>{S[2].h2}</h2>
            <p className="ad-p" style={{ marginBottom: 28 }}><Rich text={S[2].body[0]} /></p>
            <a className="ad-btn ad-btn--primary ad-btn--big" href={tel}><Icon name="phone" />{L("callNumber", lang)}</a>
            <div className="ad-notice"><div className="ad-notice__title">{L("closedTitle", lang)}</div><Paras body={S[2].body.slice(1)} /></div>
          </div>
          <div className="ad-photo ad-reveal" aria-hidden={images.photos.emergency ? undefined : "true"}>{images.photos.emergency && <img src={images.photos.emergency.src} alt={images.photos.emergency.alt[lang]} />}</div>
        </div>
      </section>

      <section className="ad-band">
        <div className="ad-wrap ad-split ad-split--center">
          <div style={{ flex: "1 1 420px", minWidth: 0 }} className="ad-reveal"><h2 className="ad-h2" style={{ marginBottom: 18 }}>{S[3].h2}</h2><Paras body={S[3].body} /></div>
          <HoursTable lang={lang} />
        </div>
      </section>

      <section className="ad-band ad-band--white">
        <div className="ad-wrap">
          <h2 className="ad-h2 ad-reveal" style={{ maxWidth: 720 }}>{S[4].h2}</h2>
          <div className="ad-steps">{S[4].body.slice(0, 3).map((b, i) => <div key={i} className="ad-step ad-reveal"><span className="ad-step__n">{i + 1}</span><p><Rich text={b} /></p></div>)}</div>
          {S[4].body[3] && <div className="ad-callout ad-reveal"><Icon name="check" size={22} /><span><Rich text={S[4].body[3]} /></span></div>}
        </div>
      </section>

      <section className="ad-band">
        <div className="ad-wrap">
          <div className="ad-panel ad-reveal">
            <div style={{ flex: "1 1 300px" }}><span className="ad-panel__icon"><Icon name="shield" size={30} /></span><h2 className="ad-h2">{S[5].h2}</h2></div>
            <div style={{ flex: "2 1 480px", minWidth: 0 }}><Paras body={S[5].body} /></div>
          </div>
        </div>
      </section>

      <section className="ad-photoband">
        <div className="ad-photoband__img" aria-hidden="true">{images.photos.about40 && <img src={images.photos.about40.src} alt="" />}</div>
        <div className="ad-photoband__shade" aria-hidden="true"></div>
        <div className="ad-wrap ad-split ad-split--center ad-reveal">
          <div style={{ flex: "1 1 300px" }}><div className="ad-big">40+</div><div className="ad-big__label">{L("yearsLabel", lang)}</div></div>
          <div className="ad-split__main"><h2 className="ad-h2" style={{ marginBottom: 18 }}>{S[6].h2}</h2><Paras body={S[6].body} /></div>
        </div>
      </section>

      <Faq lang={lang} faq={c.faq} />
      <CtaBand lang={lang} />
    </SiteLayout>
  );
}

export function ContactPage({ lang }) {
  const c = contact[lang]; const S = c.sections;
  const byH2 = (k) => S.find((s) => s.h2 === k);
  // sections in contact.json: 0 address, 1 hours, 2 form, 3 emergency, 4 what to bring
  useEffect(() => {
    if (document.querySelector(`script[src="${site.formEmbed.script}"]`)) return;
    const s = document.createElement("script"); s.src = site.formEmbed.script; s.async = true; document.body.appendChild(s);
  }, []);
  return (
    <SiteLayout lang={lang} pageName="contact">
      <section className="ad-band" style={{ paddingBottom: 48 }}>
        <div className="ad-wrap ad-reveal">
          <h1 className="ad-h1" style={{ maxWidth: 820 }}>{c.h1}</h1>
          <p className="ad-hero__intro" style={{ maxWidth: 720 }}><Rich text={c.intro} /></p>
          <div className="ad-btns"><a className="ad-btn ad-btn--primary" href={tel}><Icon name="phone" size={18} />{site.callLabel[lang]}</a></div>
        </div>
      </section>
      <section style={{ paddingBottom: 96 }}>
        <div className="ad-wrap ad-split ad-contact">
          <div className="ad-split__main ad-contact__form">
            <h2 className="ad-h2" style={{ fontSize: 28, marginBottom: 12 }}>{S[2].h2}</h2>
            <Paras body={S[2].body} />
            <div className="ad-formcard">
              <iframe src={site.formEmbed.src} style={{ border: "none", width: "100%", minHeight: 900 }} scrolling="no" id={site.formEmbed.id} title={site.formEmbed.title[lang]}></iframe>
            </div>
          </div>
          <div className="ad-split__side ad-contact__aside">
            <div className="ad-info__card" style={{ display: "block" }}>
              <div className="ad-info__item" style={{ marginBottom: 18 }}><span className="ad-ico"><Icon name="pin" /></span><div><strong>{S[0].h2}</strong><br /><AddressLines lang={lang} /></div></div>
              <div className="ad-info__item" style={{ marginBottom: 18 }}><span className="ad-ico ad-ico--green"><Icon name="phone" /></span><div><a href={tel}><strong>{site.phone.display}</strong></a></div></div>
              <div className="ad-footer__title" style={{ color: "#0B2E40", marginTop: 8 }}>{S[1].h2}</div>
              <div className="ad-hours" style={{ border: 0, padding: 0 }}>{site.hours.map((d) => <div key={d.day} className={"ad-hours__row" + (d.close === "20:00" ? " is-evening" : "") + (d.closed ? " is-closed" : "")}><span>{d[lang]}</span><span>{fmtHours(d, lang)}</span></div>)}</div>
              <div className="ad-footer__title" style={{ color: "#0B2E40", marginTop: 24 }}>{S[4].h2}</div>
              <div className="ad-checks">{S[4].body.map((b, i) => <div key={i} className="ad-check"><Icon name="check" size={18} /><span><Rich text={b} /></span></div>)}</div>
            </div>
          </div>
        </div>
      </section>
      <section className="ad-dark">
        <div className="ad-wrap"><div className="ad-notice" style={{ marginTop: 0 }}><div className="ad-notice__title">{S[3].h2}</div><Paras body={S[3].body} /></div></div>
      </section>
      <section className="ad-band" style={{ paddingTop: 72, paddingBottom: 72 }}>
        <div className="ad-wrap"><iframe className="ad-map" src={site.mapEmbed} title={lang === "fr" ? "Carte : AlloDent, Pincourt" : "Map: AlloDent, Pincourt"} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe></div>
      </section>
      <Faq lang={lang} faq={c.faq} />
      <CtaBand lang={lang} hideBooking />
    </SiteLayout>
  );
}

/** Every other page: services hub, service pages, areas, CDCP, IFHP, about, legal, gallery, thank-you. */
export function ContentPage({ lang, pageName }) {
  const page = PAGES[pageName]; const c = page[lang];
  const isService = SERVICE_PAGES.includes(pageName);
  const isQuiet = ["privacy-policy", "terms-and-conditions", "thank-you", "gallery"].includes(pageName);
  const isList = (body) => body && body.length >= 3 && body.every((b) => b.length < 140 && !hasLink(b));
  return (
    <SiteLayout lang={lang} pageName={pageName}>
      <section className="ad-band ad-pagehero">
        <div className="ad-wrap ad-reveal">
          <h1 className="ad-h1" style={{ maxWidth: 860 }}>{c.h1}</h1>
          {c.intro && <p className="ad-hero__intro" style={{ maxWidth: 760 }}><Rich text={c.intro} /></p>}
          {isService && <p className="ad-legal">{site.legalNote[lang]}</p>}
          {!isQuiet && <div className="ad-btns">
            {pageName === "emergency"
              ? <><a className="ad-btn ad-btn--primary ad-btn--big" href={tel}><Icon name="phone" />{L("callNumber", lang)}</a><a className="ad-btn ad-btn--ghost" href={site.bookingPath[lang]}>{site.ctaLabel[lang]}</a></>
              : <><a className="ad-btn ad-btn--primary" href={site.bookingPath[lang]}>{site.ctaLabel[lang]}</a><a className="ad-btn ad-btn--ghost" href={tel}><Icon name="phone" size={18} />{site.phone.display}</a></>}
          </div>}
        </div>
      </section>
      {c.sections.map((s, i) => {
        if (s.items) return (
          <section key={i} className={"ad-band" + (i % 2 === 0 ? " ad-band--white" : "")}>
            <div className="ad-wrap">
              <h2 className="ad-h2 ad-reveal" style={{ marginBottom: 36 }}>{s.h2}</h2>
              <div className="ad-cards">{s.items.map((it) => <a key={it.link} className="ad-card ad-reveal" href={it.link}><span className="ad-card__title">{it.h3}</span><span className="ad-card__body">{it.body}</span><span className="ad-card__more">{L("learnMore", lang)} <span aria-hidden="true">&#8594;</span></span></a>)}</div>
            </div>
          </section>);
        const body = isList(s.body)
          ? <div className="ad-checks">{s.body.map((b, j) => <div key={j} className="ad-check"><Icon name="check" size={18} /><span>{b}</span></div>)}</div>
          : <Paras body={s.body} />;
        return i % 2 === 0 ? (
          <section key={i} className="ad-band"><div className="ad-wrap ad-split ad-reveal"><h2 className="ad-h2 ad-split__side">{s.h2}</h2><div className="ad-split__main">{body}</div></div></section>
        ) : (
          <section key={i} className="ad-band ad-band--white"><div className="ad-wrap ad-reveal" style={{ maxWidth: 1200 }}><h2 className="ad-h2" style={{ marginBottom: 22, maxWidth: 760 }}>{s.h2}</h2><div style={{ maxWidth: 820 }}>{body}</div></div></section>
        );
      })}
      <Faq lang={lang} faq={c.faq} />
      {page.reviewedBy && <div className="ad-wrap"><p className="ad-reviewed">{site.reviewedBy[lang]}</p></div>}
      {!isQuiet && <CtaBand lang={lang} />}
    </SiteLayout>
  );
}

/** Pick the right page component for a page name. heroSrc is only used by the home page. */
export function SitePage({ lang, pageName, heroSrc }) {
  if (pageName === "home") return <HomePage lang={lang} heroSrc={heroSrc} />;
  if (pageName === "contact") return <ContactPage lang={lang} />;
  return <ContentPage lang={lang} pageName={pageName} />;
}
