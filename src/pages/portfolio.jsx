import { useRef, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import "../css/common.css";

/* ─────────────────────────────────────────
   Images  (your existing website screenshots)
───────────────────────────────────────── */
const banner = "/img/portfolio.webp";
const feralroots = "/img/work-6.webp";
const urcts = "/img/work-14.webp";
const zky = "/img/work-8.webp";
const abb = "/img/work-5.webp";
const riya = "/img/work-10.webp";
const sterlocareportfiolo = "/img/work-12.webp";
const TalentTribe = "/img/work-9.webp";
const vriskha = "/img/work-2.webp";
const vatcomm = "/img/work-4.webp";
const greenstar = "/img/work-3.webp";
const sterlo = "/img/work-11.webp";
const tgcc = "/img/work-1.webp";

/* Logo / brochure / card / lead-gen images.
   Put the files in  static/img/portfolio/  (name.webp).
   Until a file exists, a coloured gradient placeholder is shown. */
const P = (name) => `/img/portfolio/${name}.webp`;
const LOGO_TEST = "/img/landing-page/client-slide-4.webp";
const BROCHURE_TEST = "/img/brochure-portfolio-designs.webp";
const CARD_TEST = "/img/business-card-portfolio.webp";
const LEAD_TEST = "/img/landing-page/package/lead-generation-system-1.webp";

/* ─────────────────────────────────────────
   Portfolio data  -> edit here
───────────────────────────────────────── */
const CATEGORIES = [
  { key: "website",  label: "Websites",        blurb: "" },
  { key: "logo",     label: "Logo Design",     blurb: "" },
  { key: "brochure", label: "Brochures",       blurb: "" },
  { key: "card",     label: "Business Cards",  blurb: "" },
  { key: "lead",     label: "Lead Generation", blurb: "" },
];

/* ═════════════════════════════════════════════════════════
   ADD YOUR OWN IMAGES HERE
   One line = one item. Copy the image into  static/img/...  and write its path.
   You can add or remove lines freely (the grid adjusts itself).
═════════════════════════════════════════════════════════ */

/* LOGOS: 15 logos -> 5 x 3 grid. Replace each LOGO_TEST with that logo's path,
   e.g.  "/img/landing-page/client-slide-1.webp"  */
const LOGO_IMAGES = [
  "/img/landing-page/portfolio-feralRoots.webp", // 1
  "/img/landing-page/portfolio-am-builders.webp", // 2
  "/img/landing-page/portfolio-greenstar.webp", // 3
  "/img/landing-page/portfolio-talent-tribe.webp", // 4
  "/img/landing-page/portfolio-tech-global.webp", // 5
  "/img/landing-page/portfolio-urcts.webp", // 6
  "/img/landing-page/portfolio-vatcomm.webp", // 7
  "/img/landing-page/portfolio-velnira-ventures.webp", // 8
  "/img/landing-page/portfolio-vriksha.webp", // 9
  "/img/landing-page/portfolio-zyra.webp", // 10
];

/* BROCHURES: each brochure is a flip-book.
   - ONE brochure = one block  { title, pages: [ ... ] }
   - ONE page     = one line with that page's image path (first line = cover).
   - Click the book = next page. Click its left edge = previous page.
   - Add more pages by adding a line. Add more brochures by copying a whole block.
   Right now the pages use TEST images -> on each line replace  BROCHURE_TEST / CARD_TEST / LEAD_TEST
   with your own path, for example  "/img/brochures/company-1.webp"  */
const BROCHURES = [
  {
    title: "",
    pages: [
      "/img/portfolio/brochures-company-1.webp", 
      "/img/portfolio/brochures-company-2.webp",    
      "/img/portfolio/brochures-company-3.webp", 
      "/img/portfolio/brochures-company-4.webp",
      "/img/portfolio/brochures-company-5.webp",
    ],
  },
  {
    title: "",
    pages: [
      "/img/portfolio/brochures-product-1.webp", 
      "/img/portfolio/brochure-product-2.webp",   
      "/img/portfolio/brochure-product-3.webp",   
      "/img/portfolio/brochure-product-4.webp",
      "/img/portfolio/brochure-product-5.webp",
    ],
  },
  {
    title: "",
    pages: [
      "/img/portfolio/brochure-service-1.webp", // page 1 (cover)  -> "/img/brochures/service-1.webp"
      "/img/portfolio/brochure-service-2.webp",     // page 2          -> "/img/brochures/service-2.webp"
      "/img/portfolio/brochure-service-3.webp",  
      "/img/portfolio/brochure-service-4.webp",   // page 3          -> "/img/brochures/service-3.webp"
    ],
  },
];

/* BUSINESS CARDS: image = the card (shown once).
   Add  image2: "..."  (back side) only if you want front + back cards overlapping. */
const BUSINESS_CARDS = [
  { image: "/img/portfolio/business-cards-1.webp" },
  { image: "/img/portfolio/business-cards-2.webp" },
  { image: "/img/portfolio/business-cards-3.webp" },

];

/* LEAD GENERATION: stat + statLabel = the big result number and its caption */
const LEADS = [
  { title: "", stat: "", statLabel: "",  image: "/img/landing-page/package/lead-generation-system-1.webp" },
  { title: "",    stat: "", statLabel: "", image: "/img/landing-page/package/lead-generation-system-2.webp" },
  { title: "",     stat: "", statLabel: "",   image: "/img/landing-page/package/lead-generation-system-3.webp" },
  { title: "",     stat: "", statLabel: "",   image: "/img/landing-page/package/lead-generation-system-4.webp" },
  { title: "",     stat: "", statLabel: "",   image: "/img/landing-page/package/lead-generation-system-5.webp" },
  { title: "",     stat: "", statLabel: "",   image: "/img/landing-page/package/lead-generation-system-6.webp" },



];

const RAW_PROJECTS = [
  /* Websites (url = opens live site, image = tall screenshot) */
  { cat: "website", title: "feralroots.in",           url: "https://feralroots.in/",                 image: feralroots },
  { cat: "website", title: "urcts.in",                url: "https://www.urcts.in/",                  image: urcts },
  { cat: "website", title: "vrikshabuilders.com",     url: "https://staging.vrikshabuilders.com/",   image: vriskha },
  { cat: "website", title: "vatcommtechnologies.com", url: "https://www.vatcommtechnologies.com/",   image: vatcomm },
  { cat: "website", title: "greenstarexports.com",    url: "https://www.greenstarexports.com/",      image: greenstar },
  { cat: "website", title: "tgcc.com.my",             url: "https://www.tgcc.com.my/",               image: tgcc },
  { cat: "website", title: "zky.co.in",               url: "https://zky.co.in/",                     image: zky },
  { cat: "website", title: "abbmc.in",                url: "https://abbmc.in/",                      image: abb },
  { cat: "website", title: "riyaconsultancy.com",     url: "https://riyaconsultancy.com",            image: riya },
  { cat: "website", title: "talenttribe.in",          url: "https://talenttribe.in/",                image: TalentTribe },
  { cat: "website", title: "sterlo.io",               url: "https://www.sterlo.io/",                 image: sterlo },
  { cat: "website", title: "sterlocare.com",          url: "https://www.sterlocare.com/",            image: sterlocareportfiolo },

  /* Logos, brochures, cards and lead gen come from the lists above */
  ...LOGO_IMAGES.map((image, n) => ({ cat: "logo", title: `Client Logo ${n + 1}`, image })),
  ...BROCHURES.map((b) => ({ cat: "brochure", ...b })),
  ...BUSINESS_CARDS.map((c) => ({ cat: "card", title: "", ...c })),
  ...LEADS.map((l) => ({ cat: "lead", ...l })),
];

const PROJECTS = RAW_PROJECTS.map((p, i) => ({ ...p, i }));
const by = (key) => PROJECTS.filter((p) => p.cat === key);

const GR = [
  "#f47a1f,#ffb066", "#ff6b6b,#ffa36b", "#00b894,#55efc4", "#0984e3,#74b9ff",
  "#e17055,#fab1a0", "#e8590c,#ffa94d", "#00cec9,#81ecec", "#2d3436,#636e72",
];
const gradient = (i) => `linear-gradient(135deg,${GR[i % GR.length]})`;

/* ─────────────────────────────────────────
   CSS  (all scoped under .pf so it never touches the rest of the site)
───────────────────────────────────────── */
const PortfolioStyles = () => (
  <style>{`
.pf{--ink:#0f1020;--mut:#6b7086;--pri:#f47a1f;--pri-dark:#d45a00;--pri-soft:#fff0e1;--line:#f1e6da;--bg:#fff;--bleed:#fff;
  background:var(--bg);color:var(--ink);font-family:Inter,system-ui,-apple-system,sans-serif;line-height:1.5;text-align:left}
.pf *,.pf *::before,.pf *::after{box-sizing:border-box}
.pf h1,.pf h2,.pf h3,.pf p{margin:0;color:inherit}
.pf a,.pf a:hover{color:inherit;text-decoration:none}
/* full-width background (covers any dark side areas) */
.pf-bleed{box-shadow:0 0 0 100vmax var(--bleed);clip-path:inset(0 -100vmax)}
.pf-in{max-width:1240px;margin:0 auto;padding:0 24px}

/* STICKY NAV (sits under the Docusaurus navbar) */
.pf-nav{z-index:40;background:rgba(255,255,255,.95);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.pf-nav-portal{position:fixed;left:0;right:0;top:0;z-index:150;display:none;background:rgba(255,255,255,.96);backdrop-filter:blur(14px);border-bottom:1px solid var(--line);box-shadow:0 8px 18px -12px rgba(0,0,0,.3)}
.pf-nav .pf-in{position:relative;display:flex;gap:6px;overflow-x:auto;padding-top:12px;padding-bottom:12px;scrollbar-width:none;-ms-overflow-style:none}
.pf-nav .pf-in::-webkit-scrollbar{display:none}
.pf-nav a{padding:9px 18px;border-radius:999px;font-weight:600;font-size:14px;color:var(--mut);white-space:nowrap;transition:.2s}
.pf-nav a:hover{color:var(--pri-dark);background:var(--pri-soft)}
.pf-nav a.on{background:var(--pri-soft);color:var(--pri-dark);font-weight:700;box-shadow:inset 0 0 0 1.5px #ffd0a3}

/* SECTIONS */
.pf-cat{padding:48px 0 40px;scroll-margin-top:calc(var(--pf-top,60px) + 90px)}
.pf-sh{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;margin-bottom:26px}
.pf-no{font-size:14px;font-weight:700;color:var(--pri-dark);letter-spacing:2px;margin-bottom:10px}
.pf-sh h2{font-size:clamp(30px,3vw,42px);letter-spacing:-1.5px;line-height:1.05;color:var(--ink)}
.pf-sh p{color:var(--mut);max-width:380px}

/* scroll reveal (only active once JS has loaded) */
@keyframes pf-rise{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
.pf-js .pf-reveal{opacity:0}
.pf-js .pf-reveal.pf-in-view{opacity:1;animation:pf-rise .7s ease backwards;animation-delay:var(--d,0ms)}

/* gradient placeholder + image */
.pf-ph{position:relative;display:grid;place-items:center;color:#fff;font-weight:700;text-align:center;padding:12px;overflow:hidden}
.pf-ph>img{position:absolute;inset:0;width:100%;height:100%;object-position:top;max-width:none}

/* WEBSITES : browser mockups */
.pf-web-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(360px,100%),1fr));gap:34px}
.pf-browser{display:block;background:#fff;border-radius:16px;border:1px solid #e9e9ee;overflow:hidden;transition:transform .35s,box-shadow .35s}
.pf-browser:hover{transform:translateY(-8px);box-shadow:0 24px 48px -18px rgba(0,0,0,.22)}
.pf-bar{height:36px;background:#fff;display:flex;align-items:center;gap:6px;padding:0 14px;border-bottom:1px solid #eeeef2}
.pf-bar i{width:10px;height:10px;border-radius:50%}
.pf-bar i:nth-child(1){background:#ff6b6b}
.pf-bar i:nth-child(2){background:#ffcf5c}
.pf-bar i:nth-child(3){background:#5ad37a}
.pf-bar span{margin-left:12px;flex:1;background:#f4f4f7;border-radius:6px;padding:3px 12px;font-size:12px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pf-screen{position:relative;overflow:hidden;aspect-ratio:16/10;container-type:size;background:#f3f3f6}
.pf-screen .pf-ph{position:absolute;inset:0;z-index:0}
.pf-screen .pf-shot{position:absolute;top:0;left:0;width:100%;height:auto;max-width:none;z-index:1;
  transform:translateY(0);transition:transform .8s ease;will-change:transform}
.pf-browser:hover .pf-shot{
  transform:translateY(min(0px,calc(-100% + 260px)));
  transform:translateY(min(0px,calc(-100% + 100cqh)));
  transition:transform var(--dur,6s) linear}
.pf-visit{position:absolute;right:14px;bottom:14px;z-index:2;background:#fff0e1;color:#d45a00;font-size:12px;font-weight:700;padding:8px 14px;border-radius:999px;opacity:0;transform:translateY(8px);transition:.3s}
.pf-browser:hover .pf-visit{opacity:1;transform:none}

/* LOGOS */
.pf-logo-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}
.pf-logo{aspect-ratio:3/2;border-radius:18px;position:relative;display:grid;place-items:center;padding:14px;overflow:hidden;transition:transform .35s}
.pf-logo img{width:100%;height:100%;object-fit:contain;position:relative;z-index:1;transition:transform .4s}
.pf-miss{font-size:11px;line-height:1.3;color:#c0392b;text-align:center;word-break:break-all}
.pf-logo:hover{transform:scale(1.04) rotate(-1deg)}
.pf-logo:hover img{transform:scale(.92)}

/* BROCHURES */
.pf-broch-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(330px,100%),1fr));gap:48px 34px;padding-bottom:10px}
.pf-book{position:relative;aspect-ratio:3/4;border-radius:6px 14px 14px 6px;overflow:hidden;
  box-shadow:6px 6px 0 #ffe0c4,12px 12px 0 #fff0e0,0 30px 50px -20px rgba(150,70,10,.35);transition:transform .4s}
.pf-book::before{content:"";position:absolute;left:0;top:0;bottom:0;width:14px;background:linear-gradient(90deg,rgba(0,0,0,.28),transparent);z-index:3}
.pf-book .pf-ph{position:absolute;inset:0}
.pf-broch:hover .pf-book{transform:translate(-4px,-8px) rotate(-1.5deg)}
.pf-broch b{display:block;margin-top:28px;font-size:16px;color:var(--ink)}
.pf-broch small{color:var(--mut)}
.pf-book{perspective:1400px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.pf-arrows{display:flex;justify-content:center;gap:14px;margin-top:22px}
.pf-arrow{width:42px;height:42px;border:0;padding:0;border-radius:50%;background:var(--pri-soft);color:var(--pri-dark);box-shadow:0 4px 12px rgba(0,0,0,.12);display:grid;place-items:center;cursor:pointer;transition:background .2s,color .2s,transform .2s}
.pf-arrow svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.pf-arrow:hover{background:var(--pri);color:#fff;transform:scale(1.08)}
.pf-arrow:focus-visible{outline:3px solid var(--pri);outline-offset:2px}
.pf-page{position:absolute;inset:0}
.pf-page .pf-ph{position:absolute;inset:0}
.pf-turn{z-index:2;transform-origin:left center;backface-visibility:hidden;box-shadow:-10px 0 24px rgba(0,0,0,.28);animation-duration:.65s;animation-timing-function:ease-in-out;animation-fill-mode:forwards}
.pf-turn-next{animation-name:pf-turn-next}
.pf-turn-prev{animation-name:pf-turn-prev}
@keyframes pf-turn-next{0%{transform:rotateY(0);opacity:1}75%{opacity:1}100%{transform:rotateY(-105deg);opacity:0}}
@keyframes pf-turn-prev{0%{transform:rotateY(-105deg);opacity:0}25%{opacity:1}100%{transform:rotateY(0);opacity:1}}

/* BUSINESS CARDS */
.pf-bc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(340px,100%),1fr));gap:26px}
.pf-stage{background:linear-gradient(135deg, #fff1e4a6, #ffe0c747);border-radius:26px;padding:50px 30px 34px;text-align:center;transition:transform .35s}
.pf-stage:hover{transform:translateY(-6px)}
.pf-pair{position:relative;width:100%;max-width:340px;aspect-ratio:340/210;margin:0 auto 24px}
.pf-c{position:absolute;width:76%;aspect-ratio:7/4;border-radius:12px;box-shadow:0 18px 34px -10px rgba(120,60,10,.4);overflow:hidden;transition:transform .5s}
.pf-c.back{left:24%;top:0;transform:rotate(6deg)}
.pf-c.front{left:0;top:14%;transform:rotate(-5deg)}
.pf-stage:hover .pf-c.back{transform:rotate(12deg) translate(14px,-6px)}
.pf-stage:hover .pf-c.front{transform:rotate(-9deg) translate(-10px,4px)}
.pf-c .pf-ph{position:absolute;inset:0;font-size:13px}
.pf-stage b{font-size:16px;color:var(--ink)}
.pf-single{height:230px;display:grid;place-items:center;margin-bottom:6px}
.pf-single img{max-width:100%;max-height:100%;width:auto;height:auto;border-radius:12px;filter:drop-shadow(0 18px 22px rgba(120,60,10,.3));transform:rotate(-3deg);transition:transform .45s}
.pf-stage:hover .pf-single img{transform:rotate(0) scale(1.05)}

/* LEAD GEN */
.pf-lead-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(340px,100%),1fr));gap:28px}
.pf-lead{background:#fff;border:1px solid var(--line);border-radius:24px;overflow:hidden;transition:transform .35s,box-shadow .35s}
.pf-lead:hover{transform:translateY(-8px);box-shadow:0 30px 60px -24px rgba(244,122,31,.35)}
.pf-lead-im{position:relative;aspect-ratio:16/9}
.pf-lead-im .pf-ph{position:absolute;inset:0}
.pf-big{font-size:56px;font-weight:800;letter-spacing:-2px;line-height:1;background:linear-gradient(90deg,#ff9a3c,#e8590c);-webkit-background-clip:text;background-clip:text;color:transparent}
.pf-lbl{color:var(--mut);font-size:13px;margin:6px 0 16px}

/* CTA */
.pf-cta{--bleed:var(--ink);margin-top:110px;background:var(--ink);color:#fff;text-align:center;padding:100px 24px;position:relative;overflow:hidden}
.pf-cta::before{content:"";position:absolute;width:500px;height:500px;border-radius:50%;background:var(--pri);filter:blur(120px);opacity:.45;top:-250px;left:50%;transform:translateX(-50%)}
.pf-cta h2{position:relative;font-size:clamp(34px,6vw,64px);letter-spacing:-2px;line-height:1.05;margin-bottom:18px;color:#fff}
.pf-cta p{position:relative;color:#b6b9cf;margin-bottom:34px}
.pf-cta a.pf-btn{position:relative;display:inline-block;background:#fff;color:var(--ink);font-weight:700;padding:16px 34px;border-radius:999px;transition:transform .25s}
.pf-cta a.pf-btn:hover{transform:scale(1.06);color:var(--ink)}

@media(max-width:900px){
  .pf-logo-grid{grid-template-columns:repeat(3,1fr);gap:12px}
  .pf-cat{padding:40px 0 32px}
  .pf-web-grid{gap:26px}
  .pf-broch-grid{gap:40px 26px}
}
@media(max-width:600px){
  .pf-in{padding:0 16px}
  .pf-cat{padding:32px 0 24px}
  .pf-sh{margin-bottom:20px;gap:10px}
  .pf-sh p{max-width:none}
  .pf-logo-grid{grid-template-columns:repeat(2,1fr);gap:10px}
  .pf-logo{padding:10px;border-radius:14px}
  .pf-web-grid,.pf-bc-grid,.pf-lead-grid{grid-template-columns:1fr;gap:20px}
  .pf-broch-grid{grid-template-columns:1fr;gap:36px}
  .pf-broch{width:100%;max-width:360px;margin:0 auto}
  .pf-stage{padding:34px 16px 26px;border-radius:20px}
  .pf-single{height:170px}
  .pf-lead{border-radius:18px}
  .pf-arrow{width:38px;height:38px}
  .pf-arrow svg{width:17px;height:17px}
  .pf-nav a{padding:8px 14px;font-size:13px}
  .pf-nav .pf-in{padding-top:10px;padding-bottom:10px}
}
/* touch screens have no hover: always show the "Visit site" button */
@media(hover:none){
  .pf-visit{opacity:1;transform:none}
}
@media(prefers-reduced-motion:reduce){
  .pf *{transition:none!important;animation:none!important}
  .pf-js .pf-reveal{opacity:1}
}
`}</style>
);

/* ─────────────────────────────────────────
   Icons
───────────────────────────────────────── */
function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

/* ─────────────────────────────────────────
   Image that hides itself if the file is missing
───────────────────────────────────────── */
const IS_DEV = process.env.NODE_ENV !== "production";

function Img({ src, alt, className, onLoad, fallback = null }) {
  const ref = useRef(null);
  const [ok, setOk] = useState(true);

  const fail = () => {
    if (IS_DEV) console.warn(`[portfolio] image not found: ${src}`);
    setOk(false);
  };

  // handles images that failed before React attached (server-rendered HTML)
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) fail();
  }, []);

  if (!ok) return fallback;
  return (
    <img
      ref={ref}
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={onLoad}
      onError={fail}
    />
  );
}

/* gradient placeholder with the real image on top */
function Ph({ src, title, i }) {
  return (
    <div className="pf-ph" style={{ background: gradient(i) }}>
      <span>{title}</span>
      <Img src={src} alt={title} />
    </div>
  );
}

/* ─────────────────────────────────────────
   Cards
───────────────────────────────────────── */
function WebsiteCard({ p }) {
  const screenRef = useRef(null);

  // Scroll time depends on screenshot height. Higher SCROLL_SPEED = faster scroll.
  const SCROLL_SPEED = 0.1;
  const setDuration = () => {
    const wrap = screenRef.current;
    const img = wrap && wrap.querySelector(".pf-shot");
    if (!img) return;
    const distance = Math.max(0, img.offsetHeight - wrap.clientHeight);
    const seconds = Math.min(Math.max(distance / SCROLL_SPEED, 1.5), 6);
    img.style.setProperty("--dur", `${seconds.toFixed(1)}s`);
  };

  useEffect(() => {
    setDuration();
    window.addEventListener("resize", setDuration, { passive: true });
    return () => window.removeEventListener("resize", setDuration);
  }, []);

  return (
    <a
      className="pf-browser pf-reveal"
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${p.title}`}
    >
      <div className="pf-bar">
        <i /><i /><i />
        <span>{p.title}</span>
      </div>
      <div className="pf-screen" ref={screenRef}>
        <div className="pf-ph" >
          <span>{p.title}</span>
        </div>
        <Img className="pf-shot" src={p.image} alt={p.title} onLoad={setDuration} />
        <span className="pf-visit">Visit site ↗</span>
      </div>
    </a>
  );
}

function LogoCard({ p }) {
  return (
    <div className="pf-logo pf-reveal">
      <Img
        src={p.image}
        alt={p.title}
        fallback={IS_DEV ? <span className="pf-miss">Image not found:<br />{p.image}</span> : null}
      />
    </div>
  );
}

function BrochureCard({ p }) {
  const pages = p.pages && p.pages.length ? p.pages : [p.image];
  const total = pages.length;
  const [idx, setIdx] = useState(0);
  const [flip, setFlip] = useState(null); // { dir: "next" | "prev", target: pageIndex }

  // load all pages in advance so the flip never shows an empty page
  useEffect(() => {
    if (total < 2) return;
    pages.forEach((src) => {
      const im = new Image();
      im.src = src;
    });
  }, []);

  const go = (dir) => {
    if (flip || total < 2) return;
    const target = dir === "next" ? (idx + 1) % total : (idx - 1 + total) % total;
    setFlip({ dir, target });
    window.setTimeout(() => {
      setIdx(target);
      setFlip(null);
    }, 650);
  };

  const onBookClick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    go(e.clientX - r.left < r.width * 0.25 ? "prev" : "next"); // left edge = previous
  };
  // page that stays underneath / page that is turning
  const under = flip ? (flip.dir === "next" ? pages[flip.target] : pages[idx]) : pages[idx];
  const turning = flip ? (flip.dir === "next" ? pages[idx] : pages[flip.target]) : null;

  return (
    <div className="pf-broch pf-reveal">
      <div className="pf-book" onClick={onBookClick}>
        <div className="pf-page">
          <Ph key={under} src={under} title={p.title} i={p.i} />
        </div>
        {flip && (
          <div className={`pf-page pf-turn pf-turn-${flip.dir}`}>
            <Ph key={turning} src={turning} title={p.title} i={p.i} />
          </div>
        )}
      </div>
      {total > 1 && (
        <div className="pf-arrows">
          <button type="button" className="pf-arrow" aria-label="Previous page" onClick={() => go("prev")}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 5 8 12 15 19" /></svg>
          </button>
          <button type="button" className="pf-arrow" aria-label="Next page" onClick={() => go("next")}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 5 16 12 9 19" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}

function CardStage({ p }) {
  // only "image"  -> the card is shown ONCE
  // "image" + "image2" (back side) -> front and back cards overlap
  if (!p.image2) {
    return (
      <div className="pf-stage pf-reveal">
        <div className="pf-single">
          <Img src={p.image} alt={p.title || "Business card"} />
        </div>
        {p.title && <b>{p.title}</b>}
      </div>
    );
  }
  return (
    <div className="pf-stage pf-reveal">
      <div className="pf-pair">
        <div className="pf-c back"><Ph src={p.image2} title="Back" i={p.i + 3} /></div>
        <div className="pf-c front"><Ph src={p.image} title={p.title} i={p.i} /></div>
      </div>
      {p.title && <b>{p.title}</b>}
    </div>
  );
}

function LeadCard({ p }) {
  return (
    <div className="pf-lead pf-reveal">
      <div className="pf-lead-im"><Ph src={p.image} title={p.title} i={p.i} /></div>
    </div>
  );
}

/* grid wrapper + card per category */
const LAYOUT = {
  website:  { grid: "pf-web-grid",   Card: WebsiteCard },
  logo:     { grid: "pf-logo-grid",  Card: LogoCard },
  brochure: { grid: "pf-broch-grid", Card: BrochureCard },
  card:     { grid: "pf-bc-grid",    Card: CardStage },
  lead:     { grid: "pf-lead-grid",  Card: LeadCard },
};

/* Tab links (used by the in-page bar and by the bar that follows you while scrolling) */
function Tabs({ active }) {
  const boxRef = useRef(null);

  // on small screens the tab bar scrolls sideways: keep the active tab in view
  useEffect(() => {
    const box = boxRef.current;
    const el = box && box.querySelector("a.on");
    if (box && el) {
      box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
    }
  }, [active]);

  return (
    <div className="pf-in" ref={boxRef}>
      {CATEGORIES.map((c) => (
        <a key={c.key} href={`#${c.key}`} className={active === c.key ? "on" : ""}>
          {c.label}
        </a>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   Main Export
───────────────────────────────────────── */
export default function Portfolio() {
  const rootRef = useRef(null);
  const navWrapRef = useRef(null);
  const portalRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(CATEGORIES[0].key);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    // reveal-on-scroll is enabled only after JS runs, so content is never hidden without JS
    setMounted(true);
    root.classList.add("pf-js");

    // Finds how tall the site header is (top info bar + menu, whatever it is called) by looking at
    // what is fixed/sticky at the top-centre of the screen. Works for any custom header.
    const fixedAncestor = (el, bar) => {
      for (let n = el; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
        if (n === bar) return null; // ignore our own tab bar
        const pos = window.getComputedStyle(n).position;
        if (pos === "fixed" || pos === "sticky") return n;
      }
      return null;
    };
    const headerBottom = (bar) => {
      const x = Math.round(window.innerWidth / 2);
      let y = 0;
      for (let k = 0; k < 4; k += 1) {
        const probeY = Math.min(y + 1, window.innerHeight - 1);
        let found = null;
        const stack = document.elementsFromPoint(x, probeY);
        for (let i = 0; i < stack.length && !found; i += 1) found = fixedAncestor(stack[i], bar);
        if (!found) break;
        const bottom = found.getBoundingClientRect().bottom;
        if (bottom <= y) break;
        y = bottom;
      }
      return Math.max(0, Math.round(y));
    };

    // Tab bar: pinned under the site navbar once you scroll to it (JS based, works even where CSS sticky does not)
    const wrap = navWrapRef.current;
    let ticking = false;
    const updateNav = () => {
      ticking = false;
      if (!wrap) return;
      const bar = portalRef.current; // the copy of the tabs that lives in <body>
      const topOffset = headerBottom(bar); // bottom edge of the site header
      root.style.setProperty("--pf-top", `${topOffset}px`); // used for scroll-to-section offset
      const navH = bar && bar.offsetHeight ? bar.offsetHeight : wrap.offsetHeight;
      const passed = wrap.getBoundingClientRect().top <= topOffset;
      const rootBottom = root.getBoundingClientRect().bottom;
      const show = passed && rootBottom > topOffset;
      if (bar) {
        bar.style.display = show ? "block" : "none";
        bar.style.top = `${topOffset}px`;
        // slide the bar away when the portfolio section ends (so it never covers the footer)
        const shift = Math.min(0, rootBottom - topOffset - navH);
        bar.style.transform = shift ? `translateY(${shift}px)` : "";
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateNav);
      }
    };
    // capture = true -> also catches scrolling inside any inner scroll container, not only the window
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const poll = window.setInterval(updateNav, 150); // safety net
    updateNav();

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("pf-in-view");
            reveal.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    root.querySelectorAll(".pf-reveal").forEach((el, i) => {
      el.style.setProperty("--d", `${(i % 4) * 70}ms`);
      reveal.observe(el);
    });

    // highlight the menu item of the section being viewed
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    root.querySelectorAll("section.pf-cat").forEach((s) => spy.observe(s));

    return () => {
      reveal.disconnect();
      spy.disconnect();
      document.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
      window.clearInterval(poll);
      root.classList.remove("pf-js");
    };
  }, []);

  return (
    <Layout title="Portfolio" description="Websites, logos, brochures, business cards and lead generation work.">
      <PortfolioStyles />

      {/* Banner (your original, styled by common.css) */}
      <section className="sc-banner">
        <div className="sc-banner-inner">
          <div className="sc-banner-left">
            <div className="sc-banner-eyebrow">
              <span className="sc-banner-dot" />
              Our Work
            </div>
            <h1 className="sc-banner-title">
              Our <span className="sc-highlight">Portfolio</span>
            </h1>
            <p className="sc-banner-subtitle">
              We craft stunning digital experiences — from e-commerce stores to
              SaaS platforms. Hover to explore, click to visit each live project.
            </p>
            <a href="#projects" className="sc-banner-cta">
              Explore More <ArrowRightIcon />
            </a>
          </div>
          <div className="sc-banner-right">
            <img src={banner} alt="Portfolio showcase" />
          </div>
        </div>
      </section>

      <div className="pf pf-bleed" ref={rootRef}>
        {/* TAB MENU (a second copy that follows you while scrolling is rendered below, in <body>) */}
        <div className="pf-nav-wrap" ref={navWrapRef}>
          <nav className="pf-nav">
            <Tabs active={active} />
          </nav>
        </div>

        {/* SECTIONS */}
        <main id="projects">
          {CATEGORIES.map((c, idx) => {
            const { grid, Card } = LAYOUT[c.key];
            return (
              <section className="pf-cat" id={c.key} key={c.key}>
                <div className="pf-in">
                  <div className="pf-sh pf-reveal">
                    <div>
                      <div className="pf-no">0{idx + 1} / 0{CATEGORIES.length}</div>
                      <h2>{c.label}</h2>
                    </div>
                    <p>{c.blurb}</p>
                  </div>
                  <div className={grid}>
                    {by(c.key).map((p) => (
                      <Card key={p.i} p={p} />
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </main>


      </div>

      {mounted &&
        createPortal(
          <nav className="pf pf-nav pf-nav-portal" ref={portalRef}>
            <Tabs active={active} />
          </nav>,
          document.body
        )}
    </Layout>
  );
}