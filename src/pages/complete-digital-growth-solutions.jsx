import { Fragment, useEffect, useRef, useState } from "react";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";

// ── SEO ──
const SEO_TITLE = "Digital Marketing & Business Growth Packages | PCS";
const SEO_DESC = "Grow your business with PCS digital growth packages. Get website development, SEO, Google & Meta Ads & sell your product online. Start with a free growth audit.";
const SEO_KEYWORDS = "digital marketing agency for small business, seo services for startups, Website and branding packages, lead generation, lead generation for real estate, b2b lead generation, digital marketing company in coimbatore, SEO Company in coimbatore, performance marketing companies, Social Media Marketing, ecommerce marketing agency, Graphic Design Company in Coimbatore, Website Development Company in Coimbatore, Static Website Development Company in Coimbatore";
const SITE_URL = "https://www.priyamconsultancy.com";
const PAGE_URL = SITE_URL + "/complete-digital-growth-solutions";

// ── Logo ──
const HEADER_LOGO = "/img/priyam-consultancy-logo.png"; // white header
const FOOTER_LOGO = "/img/footer-logo.png";               // dark footer

// ── Contact ──
const PHONE = "+91 96774 44048";
const WHATSAPP_URL = "https://wa.me/919677444048";
const EMAIL = "sales@priyamconsultancy.com";

// ── EmailJS (enquiry form) ──
const EMAILJS = {
    serviceId: "service_tgb7n97",
    templateId: "template_x7m4ng8", // TODO: Growth Package-ku pudhu Template ID podunga
    publicKey: "55EA8RJ-Jkog63gtR",
};

// ── Marquee strip words ──
const MARQUEE = [
    "Lead Generation",
    "SEO Services",
    "Performance Marketing",
    "Social Media Marketing",
    "Ecommerce Marketing",
    "Graphic Design",
    "Website Development"
];

// ── Hero points (shown as a 2 x 2 grid) ──
const HERO_POINTS = [
    "Digital Marketing: SEO, Google Ads and Meta Ads",
    "Website & E-commerce Development",
    "Marketplace Setup, Product Listing & Optimisation",
    "Branding & Social Media Marketing",
];

// ── Clients [image, name] ──
const CLIENTS = [
    ["/img/landing-page/client-slide-1.webp", "Talent Tribe"],
    ["/img/landing-page/client-slide-2.webp", "Star Health"],
    ["/img/landing-page/client-slide-3.webp", "Sterlo Build"],
    ["/img/landing-page/client-slide-4.webp", "Riya Consultancy"],
    ["/img/landing-page/client-slide-5.webp", "ZKY"],
    ["/img/landing-page/client-slide-6.webp", "Sterlo"],
    ["/img/landing-page/client-slide-7.webp", "Sterlo Care"],
    ["/img/landing-page/client-slide-8.webp", "Feral Roots"],
    ["/img/landing-page/client-slide-9.webp", "Vriksha"],
    ["/img/landing-page/client-slide-10.webp", "Tech Global"],
    ["/img/landing-page/client-slide-11.webp", "AM Builders"],
    ["/img/landing-page/client-slide-12.webp", "Analytix Hub"],
    ["/img/landing-page/client-slide-13.webp", "AB"],
    ["/img/landing-page/client-slide-14.webp", "Tactive"],
    ["/img/landing-page/client-slide-15.webp", "Ey Chiquita"],
    ["/img/landing-page/client-slide-16.webp", "CureTek"],
    ["/img/landing-page/client-slide-17.webp", "AINQA"],
    ["/img/landing-page/client-slide-18.webp", "Vatcomm"],
    ["/img/landing-page/client-slide-19.webp", "Naturals"],
    ["/img/landing-page/client-slide-20.webp", "URCTS"],
    ["/img/landing-page/greenstar-logo.webp", "Greenstar"],
    ["/img/landing-page/client-slide-25.webp", "Orvix"],
    ["/img/landing-page/client-slide-23.webp", "Attox"],
    ["/img/landing-page/client-slide-24.webp", "Adhoc"],
    ["/img/landing-page/client-slide-26.webp", "Velnira ventures"]
];

// ── Testimonials ──
const TESTIMONIALS = [
    {
        "text": "PCS delivered a modern responsive website with SEO optimization, analytics integration, heatmap tracking, and performance monitoring. We appreciate their team's dedication, technical expertise, and timely support, which significantly improved our online visibility, website performance, and customer engagement.",
        "logo": "/img/landing-page/testi-logo-5.webp",
        "name": "Mr.Ashwin",
        "role": "Founder"
    },
    {
        "text": "Our basic single-page website was upgraded into a professionally structured multi-page platform with enhanced SEO, GMB optimization, analytics setup, and customer activity tracking. We thank the PCS team for their commitment, quick support, and valuable contribution in strengthening our online presence.",
        "logo": "/img/landing-page/testi-logo-4.webp",
        "name": "Mr.Sabarinath",
        "role": "Founder"
    },
    {
        "text": "A fresh UI design with strong website development, improved online reach, lead capture setup, and user activity insights was successfully developed by the PCS team. Every change request was handled patiently while turning our ideas into exactly what we expected. The late-night support before launch was truly appreciated.",
        "logo": "/img/landing-page/testi-logo-3.webp",
        "name": "Mr.Clement Selvam",
        "role": "Founder"
    },
    {
        "text": "As a growing forest-based natural products brand, we partnered with PCS to expand our store presence and online sales. PCS team developed a complete e-commerce platform with Razorpay setup, order management, inventory tracking, centralized dashboard, WhatsApp integration for smooth business operations.",
        "logo": "/img/landing-page/testi-logo-1.webp",
        "name": "Mr.Karupasamy",
        "role": "Director"
    },
    {
        "text": "Competing in the global market we required a website that matched international standards. With strategic content, SEO optimization, analytics integration, and performance enhancements, our digital presence was significantly strengthened. We appreciate the PCS team for their expertise, flexibility, consistent support throughout the process.",
        "logo": "/img/landing-page/testi-logo-2.webp",
        "name": "Mr.Gunasekaran",
        "role": "Founder"
    }
];

// ── FAQ [question, answer] (also used for FAQ schema) ──
const FAQS = [
    [
        "Which is the best digital marketing company in Coimbatore?",
        "The right agency depends on your goals, budget and industry. PCS focuses on measurable results: SEO, Google Ads, Meta Ads, websites and marketplace growth, with regular performance reports. Our free audit shows where your business stands and what we’d recommend."
    ],
    [
        "What digital marketing and business growth services does PCS offer?",
        "Priyam Consultancy Services (PCS) offers website development, SEO, AEO, GEO, Google Ads, Meta Ads, social media marketing, e-commerce development, marketplace support, branding and business process automation for startups, small businesses and established enterprises."
    ],
    [
        "Which growth package is right for my business?",
        "We offer four solutions: Business Launch Kit for startups establishing their online presence; Lead Generation System for businesses looking to attract customers and generate enquiries; Sell Online Launch for product sellers looking to establish or expand online sales; and Brand Upgrade for businesses refreshing their brand identity. If you’re unsure, a free digital marketing audit will help identify the right starting point."
    ],
    [
        "Can PCS help if my business doesn’t have a website yet?",
        "Absolutely. Our Business Launch Kit helps businesses establish their online presence with branding, custom website development, mobile-friendly design and local SEO. We can then move you towards lead generation through our digital marketing services."
    ],
    [
        "How can Google Ads help my business generate leads?",
        "Google Ads shows your business to people who are actively searching for what you offer. With the right targeting, landing pages and tracking, those clicks turn into calls, WhatsApp chats and enquiry forms."
    ],
    [
        "Does PCS provide Google Ads and Meta Ads management?",
        "Yes. We handle campaign setup, targeting, creatives, tracking and optimisation, with regular performance reports to evaluate results and find opportunities to improve."
    ],
    [
        "How long does SEO take to show results?",
        "SEO is gradual. Many businesses see early movement in about 3 to 6 months, depending on competition, website condition and the work involved. Ads can bring faster results while SEO builds."
    ],
    [
        "Do you provide e-commerce website development and marketplace selling support?",
        "Yes. Our Sell Online Launch solution includes e-commerce website development, marketplace onboarding, product listing, product page optimisation and Amazon Ads setup and monitoring. We support sellers expanding through platforms such as Amazon, Flipkart and Meesho."
    ],
    [
        "How much does digital marketing cost in Coimbatore, and how do I get started?",
        "Costs depend on your goals, competition and channels. Our Business Launch Kit starts at ₹9,999. The Lead Generation System, Sell Online Launch and Brand Upgrade are customised to your scope of work, and ad spend is paid separately to the advertising platforms. Start with a free audit and our team will recommend a suitable solution and share the relevant proposal and pricing."
    ],
    [
        "How can I get a free digital marketing audit?",
        "Fill in the short form or message us on WhatsApp. We’ll review your website, SEO, Google Business Profile and ads, then share actionable recommendations."
    ],
];

// ── Schema (JSON-LD) ──
const SCHEMAS = [
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
            { "@type": "ListItem", position: 2, name: "Complete Digital Growth Solutions", item: PAGE_URL },
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Priyam Consultancy Services",
        url: SITE_URL + "/",
        logo: SITE_URL + "/img/priyam-consultancy-logo.png",
        contactPoint: [{ "@type": "ContactPoint", telephone: PHONE, contactType: "customer support" }],
        sameAs: [
            "https://www.facebook.com/profile.php?id=61577125709962",
            "https://www.linkedin.com/company/priyam-consultancy-services/",
            "https://www.instagram.com/priyam_consultancy_services/",
            "https://x.com/services91032",
            "https://g.co/kgs/rdTYdi6",
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": PAGE_URL + "#service",
        name: "Complete Digital Growth Solutions",
        serviceType: "Digital Marketing, Website Development, Branding and Lead Generation Services",
        url: PAGE_URL,
        description: "Grow your business with Priyam Consultancy Services. We offer website development, branding, SEO, Google Ads, Meta Ads, social media marketing, ecommerce marketing and lead generation solutions for startups and growing businesses.",
        provider: {
            "@type": "Organization",
            name: "Priyam Consultancy Services",
            url: SITE_URL + "/",
            logo: { "@type": "ImageObject", url: SITE_URL + "/img/priyam-consultancy-logo.png" },
        },
        areaServed: { "@type": "Country", name: "India" },
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Digital Growth Packages",
            itemListElement: ["Business Launch Kit", "Lead Generation System", "Sell Online Launch", "Brand Upgrade"].map((n) => ({ "@type": "OfferCatalog", name: n })),
        },
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
];

function SEOHead() {
    return (
        <Head>
            <title>{SEO_TITLE}</title>
            <meta name="keywords" content={SEO_KEYWORDS} />
            <meta name="robots" content="index, follow" />
            <meta name="description" content={SEO_DESC} />
            <meta property="og:type" content="website" />
            <meta property="og:title" content={SEO_TITLE} />
            <meta property="og:description" content={SEO_DESC} />
            <meta property="og:url" content={PAGE_URL} />
            <meta name="twitter:card" content="summary_large_image" />
            <link rel="alternate" href={PAGE_URL} hrefLang="en" />
            <link rel="alternate" href={PAGE_URL} hrefLang="x-default" />
            <link rel="canonical" href={PAGE_URL} />
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap" />
            {SCHEMAS.map((s, i) => <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>)}
        </Head>
    );
}

// Page-scoped styles: every rule is prefixed with .pcs-growth so nothing leaks into the rest of the site.
const PageStyles = () => (
    <style>{String.raw`
 header[class*="headerWrapper"],.navbar,.footer,[class*="footerTop"],[class*="footerBottom"]{display:none}
 :where(.pcs-growth) p,:where(.pcs-growth) ul,:where(.pcs-growth) ol{margin:1em 0}
 :where(.pcs-growth) ul,:where(.pcs-growth) ol{padding-left:40px}
 :where(.pcs-growth) li{margin:0}
 :where(.pcs-growth) li+li{margin-top:0}
 :where(.pcs-growth) h1,:where(.pcs-growth) h2,:where(.pcs-growth) h3,:where(.pcs-growth) h4,:where(.pcs-growth) h5{color:inherit}
 :where(.pcs-growth) h4{font-size:1em;margin:1.33em 0}
 :where(.pcs-growth) a{color:inherit;text-decoration:underline}
 :where(.pcs-growth) a:hover{color:inherit}
 :where(.pcs-growth) svg{vertical-align:baseline}
 :where(.pcs-growth) details>summary{margin:0}
 .pcs-growth{overflow-x:clip}
 .pcs-growth section.pg-hero{display:block;visibility:visible;opacity:1;height:auto}
 .pcs-growth #err{margin-top:14px;color:#b42318;font-weight:600;text-align:center}
 .pcs-growth{--lime:#c8ff3d;--dk:#080a10;--dk2:#0f1424;--ln:#1f2740;--mu:#7e8aae;--pj:"Plus Jakarta Sans","Segoe UI",sans-serif;--sg:"Space Grotesk","Segoe UI",sans-serif;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
 html{scroll-padding-top:env(safe-area-inset-top,0px);scroll-behavior:smooth}
 .pcs-growth *,.pcs-growth *::before,.pcs-growth *::after{box-sizing:inherit}
 .pcs-growth{margin:0;font:16px/1.6 Inter,"Segoe UI",sans-serif;background:var(--dk);color:#fff}
 .pcs-growth h1,.pcs-growth h2,.pcs-growth h3{margin:0;line-height:1.08}
 .pcs-growth .w{max-width:1300px;margin:0 auto;padding:0 24px}
 .pcs-growth section{padding:90px 0}
 .pcs-growth svg.i{width:1.1em;height:1.1em;vertical-align:-.15em}
 .pcs-growth .ic{filter:grayscale(1) brightness(0) invert(1)}
 .pcs-growth .btn{display:inline-flex;align-items:center;gap:10px;background:var(--lime);color:#10130a;font:600 15px Inter,sans-serif;padding:19px 23px;border-radius:12px;text-decoration:none;border:0;cursor:pointer;box-shadow:0 0 30px rgba(200,255,61,.3)}
 .pcs-growth .btn.g{background:transparent;color:#fff;border:1px solid var(--ln);box-shadow:none}
 .pcs-growth .btn.g svg{color:#22c55e}
 .pcs-growth a:focus-visible,.pcs-growth button:focus-visible,.pcs-growth summary:focus-visible,.pcs-growth input:focus-visible,.pcs-growth select:focus-visible,.pcs-growth textarea:focus-visible{outline:3px solid #8b7bff;outline-offset:2px}
 .pcs-growth .pg-hero{overflow:hidden}
 .pcs-growth .hg{display:grid;grid-template-columns:1.05fr .95fr;gap:30px;align-items:center}
 @media(max-width:900px){
 .pcs-growth .hg{grid-template-columns:1fr}
 }
 .pcs-growth .eb{font:500 14px var(--sg);letter-spacing:.14em;text-transform:uppercase;color:var(--lime);display:flex;align-items:center;gap:10px;margin-bottom:22px}
 .pcs-growth .eb::before{content:"";width:28px;height:3px;background:var(--lime)}
 .pcs-growth .pg-hero h1{font:700 clamp(34px,4.4vw,58px)/1.08 var(--sg);letter-spacing:-.03em}
 .pcs-growth .pg-hero h1 em{font-style:normal;color:var(--lime)}
 .pcs-growth .pg-hero p{color:var(--mu);font-size:19px;line-height:1.55;max-width:760px;margin:22px 0 38px}
 .pcs-growth .pg-row{display:flex;flex-wrap:wrap;gap:14px}
 /* hero points: always 2 x 2 */
 .pcs-growth .dots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 28px;margin-top:28px;color:var(--mu);font-size:16px}
 .pcs-growth .dots span{display:flex;align-items:flex-start;gap:10px;min-width:0;line-height:1.4;overflow-wrap:anywhere}
 .pcs-growth .dots span::before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--lime);margin-top:.5em}
 .pcs-growth .vw{position:relative;width:560px;height:480px;max-width:100%}
 @media(max-width:600px){
 .pcs-growth .vw{transform:scale(.62);transform-origin:left top;margin-bottom:-180px}
 }
 .pcs-growth .glow{position:absolute;border-radius:50%;filter:blur(50px)}
 .pcs-growth .mc{position:absolute;left:20px;top:30px;width:475px;height:345px;background:#10152a;border:1px solid var(--ln);border-radius:24px;padding:28px 34px}
 .pcs-growth .mc small{color:var(--mu);font-size:14px}
 .pcs-growth .mc b{display:block;font:700 32px var(--sg)}
 .pcs-growth .mc svg{position:absolute;left:0;bottom:0;width:100%;height:240px}
 .pcs-growth .bc{position:absolute;left:0;top:335px;width:180px;height:100px;background:#10152a;border:1px solid var(--ln);border-radius:18px;padding:16px 18px;font-size:14px;color:#aab3d1}
 .pcs-growth .bars{display:flex;gap:7px;align-items:flex-end;margin-top:6px}
 .pcs-growth .bars i{width:16px;border-radius:3px;background:#22d3ee}
 .pcs-growth .bars i.l{background:var(--lime)}
 .pcs-growth .ck{position:absolute;right:0;top:310px;width:228px;height:168px;background:#11172b;border:1px solid var(--ln);border-radius:20px;padding:22px}
 .pcs-growth .ck .t{display:flex;gap:14px;align-items:center}
 .pcs-growth .ck .t i{flex:none;width:38px;height:38px;border-radius:50%;background:#22c55e;display:grid;place-items:center;font-style:normal;font-weight:700}
 .pcs-growth .ck .t s{display:block;height:7px;border-radius:4px;background:#fff;width:120px}
 .pcs-growth .ck .t s+s{width:70px;background:#3a4363;margin-top:8px;height:6px}
 .pcs-growth .ck .bar{height:26px;border-radius:12px;background:#1a2138;margin-top:22px}
 .pcs-growth .ck .bar+.bar{height:26px;background:var(--lime);width:130px;margin-top:10px}
 .pcs-growth .mqw{background:#fcf3e8;padding:26px 0;overflow:hidden}
 .pcs-growth .mq{background:#2c1a12;padding:20px 0;white-space:nowrap;overflow:hidden}
 .pcs-growth .mq div{display:inline-block;animation:mq 30s linear infinite;font:700 25px/1 Fraunces,Georgia,serif;color:#f2b84b}
 .pcs-growth .mq span{margin:0 34px}
 .pcs-growth .mq .s{color:#d9532b;margin:0 10px}
 @keyframes mq{to{transform:translateX(-50%)}}
 @media(prefers-reduced-motion:reduce){
 .pcs-growth .mq div{animation:none}
 html{scroll-behavior:auto}
 }
 .pcs-growth .pr{background:#fff;color:#14123a;font-family:var(--pj);text-align:center}
 .pcs-growth .pill{display:inline-flex;gap:8px;align-items:center;background:#efedfb;color:#5b3df5;font-weight:600;font-size:15px;padding:8px 18px;border-radius:99px;margin-bottom:18px}
 .pcs-growth .pr h2{font:800 clamp(34px,5.4vw,58px) var(--pj);letter-spacing:-.03em;color:#14123a}
 .pcs-growth .pr .sub{color:#666a85;font-size:21px;max-width:760px;margin:20px auto 50px;line-height:1.6}
 .pcs-growth .two{display:grid;grid-template-columns:1fr 1fr;gap:30px;text-align:left}
 @media(max-width:800px){
 .pcs-growth .two{grid-template-columns:1fr}
 }
 .pcs-growth .pcd{border:1px solid #e4e4ee;border-radius:26px;padding:40px;background:#fff}
 .pcs-growth .pcd.b{background:#f6f4ff}
 .pcs-growth .pcd h3{font:700 25px var(--pj);display:flex;align-items:center;gap:16px;margin-bottom:26px;letter-spacing:-.02em}
 .pcs-growth .pcd h3 i{flex:none;width:55px;height:55px;border-radius:15px;background:#5b3df5;display:grid;place-items:center;font-style:normal;font-size:26px}
 .pcs-growth .pcd.b h3 i{background:#ff7a2f}
 .pcs-growth .pcd ul{margin:0;padding:0}
 .pcs-growth .pcd li{list-style:none;display:flex;gap:14px;align-items:flex-start;padding:10px 0;font-size:20px;line-height:1.4}
 .pcs-growth .pcd li::before{content:"✕";flex:none;width:34px;height:34px;border-radius:50%;background:#fde4ea;color:#e11d48;display:grid;place-items:center;font-size:15px;margin-top:-3px}
 .pcs-growth .pcd small{display:inline-block;background:#f0eefc;color:#5b3df5;font-weight:600;font-size:15px;padding:3px 14px;border-radius:99px;border:1px solid #e1ddf8;margin-left:6px;white-space:nowrap}
 .pcs-growth .pcd.b small{background:#fff}
 .pcs-growth .bd{font:700 24px var(--pj);margin:50px 0 34px}
 .pcs-growth .btn.v{background:#5b3df5;color:#fff;box-shadow:0 12px 30px rgba(91,61,245,.35);font-family:var(--pj);font-weight:700;border-radius:14px;padding:22px 32px}
 .pcs-growth .sol{background:#f1f7f3;color:#14123a;font-family:var(--pj);padding:70px 0}
 .pcs-growth .sg{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center}
 @media(max-width:900px){
 .pcs-growth .sg{grid-template-columns:1fr}
 }
 .pcs-growth .sol h2{font:800 clamp(36px,5vw,58px) var(--pj);letter-spacing:-.03em}
 .pcs-growth .sol .l{font-size:21px;margin:18px 0 38px}
 .pcs-growth .sol h4{font:700 24px var(--pj);margin:0 0 18px}
 .pcs-growth .pk{display:flex;gap:20px;align-items:center;background:#fff;border:1px solid #dfe6e2;border-radius:20px;padding:20px 26px;margin-bottom:14px;font-size:20px;line-height:1.4}
 .pcs-growth .pk i{flex:none;font-style:normal;font-size:28px;color:#16a34a;filter:grayscale(1) brightness(.5) sepia(1) hue-rotate(80deg) saturate(4)}
 .pcs-growth .pk b span,.pcs-growth .pk em{color:#16a34a;font-weight:700;font-style:normal}
 .pcs-growth .cyw{display:flex;justify-content:center}
 .pcs-growth .cy{position:relative;width:540px;height:470px;flex:none}
 @media(max-width:600px){
 .pcs-growth .cy{transform:scale(.62);transform-origin:left top;margin-bottom:-180px}
 }
 .pcs-growth .cy svg{position:absolute;inset:0}
 .pcs-growth .cy div{position:absolute;width:190px;background:#fff;border-radius:20px;padding:18px 14px;text-align:center;font-size:15px;line-height:1.4;box-shadow:0 14px 34px rgba(20,18,58,.1)}
 .pcs-growth .cy div b{display:block;font:700 22px var(--pj)}
 .pcs-growth .cy .c{background:none;box-shadow:none;left:175px;top:195px}
 .pcs-growth .cy .c b{font-size:30px}
 .pcs-growth .cy .c span{color:#6b6f88;font-size:18px}
 .pcs-growth .off{background:#0d1226;font-family:var(--pj);padding:80px 0}
 .pcs-growth .off .k{text-align:center;color:#97bb2a;font-weight:700;font-size:15px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:12px}
 .pcs-growth .off h2{text-align:center;font:800 clamp(38px,5.4vw,62px) var(--pj);letter-spacing:-.03em;margin-bottom:6px}
 .pcs-growth .og{display:grid;grid-template-columns:.85fr 1.15fr;gap:26px;align-items:start}
 @media(max-width:800px){
 .pcs-growth .og{grid-template-columns:1fr}
 }
 .pcs-growth .tb{display:flex;align-items:center;gap:16px;width:100%;text-align:left;background:#1a2040;color:#fff;border:1px solid #232b4f;border-radius:18px;padding:23px 22px;margin-bottom:14px;font:700 21px var(--pj);cursor:pointer;letter-spacing:-.02em}
 .pcs-growth .tb em{font-style:normal;color:#7b84a6;font-size:18px}
 .pcs-growth .tb .ic{font-size:22px}
 .pcs-growth .tb[aria-selected=true]{background:var(--lime);color:#10130a;border-color:var(--lime)}
 .pcs-growth .tb[aria-selected=true] em{color:#6d8a1c}
 .pcs-growth .tb[aria-selected=true] .ic{filter:grayscale(1) brightness(0)}
 .pcs-growth .pn{background:#1a2040;border:1px solid #232b4f;border-radius:26px;padding:40px}
 .pcs-growth .pn .big{width:70px;height:70px;border-radius:18px;background:var(--lime);display:grid;place-items:center;font-size:30px;margin-bottom:24px;filter:none}
 .pcs-growth .pn h3{font:800 31px var(--pj);margin-bottom:8px}
 .pcs-growth .pn p{color:#a7aec9;font-size:20px;margin:0 0 22px}
 .pcs-growth .pn ul{margin:0 0 30px;padding:0}
 .pcs-growth .pn li{list-style:none;font-size:20px;padding:8px 0;font-weight:500}
 .pcs-growth .pn li::before{content:"✓";color:var(--lime);margin-right:16px}
 .pcs-growth .pf{display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap;border-top:1px solid #2a3257;padding-top:28px}
 .pcs-growth .pf small{display:block;color:#a7aec9;font-size:16px}
 .pcs-growth .pf b{font:700 29px var(--pj)}
 .pcs-growth .pf .btn{font-family:var(--pj);font-weight:700;box-shadow:none;border-radius:14px;padding:22px 30px}
 .pcs-growth .prc h2{font:700 clamp(34px,5.2vw,64px) var(--sg);letter-spacing:-.03em;margin-bottom:56px}
 .pcs-growth .pg{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
 @media(max-width:900px){
 .pcs-growth .pg{grid-template-columns:1fr}
 }
 .pcs-growth .cd{position:relative;background:var(--dk2);border:1px solid var(--ln);border-radius:30px;padding:38px 36px 50px}
 .pcs-growth .cd.pp{border-color:var(--lime);background:#0e1620}
 .pcs-growth .cd .m{position:absolute;top:-17px;left:28px;background:var(--lime);color:#10130a;font:700 14px var(--sg);letter-spacing:.04em;text-transform:uppercase;padding:7px 14px;border-radius:99px}
 .pcs-growth .cd h3{font:700 27px var(--sg);letter-spacing:-.01em}
 .pcs-growth .cd .p{font:700 50px var(--sg);margin:24px 0 8px;letter-spacing:-.03em}
 .pcs-growth .cd .p small{font:400 17px Inter;color:var(--mu);letter-spacing:0;margin-left:6px}
 .pcs-growth .cd>p{color:var(--mu);font-size:18px;margin:0 0 26px;min-height:58px;line-height:1.55}
 .pcs-growth .cd ul{margin:0;padding:26px 0 0;border-top:1px solid var(--ln)}
 .pcs-growth .cd li{list-style:none;display:flex;justify-content:space-between;padding:10px 0;font-size:18px;color:#e4e8f5}
 .pcs-growth .cd li i{font-style:normal;color:var(--lime)}
 .pcs-growth .cd li i.x{color:#4d5878}
 .pcs-growth .cd li i.t{color:#22d3ee;font-weight:600;font-size:16px}
 .pcs-growth .nt{color:var(--mu);font-size:19px;margin-top:30px}
 .pcs-growth .nt a{color:var(--lime);text-decoration:none}
 .pcs-growth .lt{background:#fff;color:#1a2433;text-align:center;font-family:var(--pj)}
 .pcs-growth .lt .k{color:#555d6b;font-size:15px;font-weight:500;margin-bottom:10px}
 .pcs-growth .lt h2{font:800 clamp(34px,4.6vw,50px) var(--pj);letter-spacing:-.025em;color:#0d1b2a}
 .pcs-growth .lt .s{color:#667085;font-size:16px;margin:12px 0 54px}
 .pcs-growth .ps{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;text-align:left}
 @media(max-width:900px){
 .pcs-growth .ps{grid-template-columns:1fr 1fr}
 }
 @media(max-width:520px){
 .pcs-growth .ps{grid-template-columns:1fr}
 }
 .pcs-growth .ps div{border:1px solid #e6eaee;border-radius:20px;padding:26px}
 .pcs-growth .ps i{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:#d9f7bf;font:800 18px var(--pj);font-style:normal;margin-bottom:16px;color:#14532d}
 .pcs-growth .ps b{display:block;font:700 20px var(--pj);margin-bottom:6px}
 .pcs-growth .ps span{color:#667085;font-size:15px}
 .pcs-growth .hw{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;text-align:left}
 @media(max-width:860px){
 .pcs-growth .hw{grid-template-columns:1fr}
 }
 .pcs-growth .ph{position:relative;height:340px}
 .pcs-growth .ph .im{position:absolute;left:0;top:0;width:78%;height:78%;border-radius:20px;background:linear-gradient(150deg,#e6efe9,#cfdcd5);display:grid;place-items:center;color:#7a8a82;font-size:14px;text-align:center;padding:20px}
 .pcs-growth .ph .ch{position:absolute;right:6%;top:46%;background:#b9f27c;border-radius:99px;padding:6px 16px;font-size:12px;font-weight:600;box-shadow:0 8px 24px rgba(120,200,60,.35)}
 .pcs-growth .ph .tk{position:absolute;left:20%;bottom:0;width:70%;background:#fff;border-radius:16px;padding:18px;box-shadow:0 16px 40px rgba(20,40,30,.14);font-weight:700;font-size:14px}
 .pcs-growth .ph .tk div{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}
 .pcs-growth .ph .tk div i{height:30px;border-radius:6px;background:#eef2f0}
 .pcs-growth .hs{display:flex;gap:18px;align-items:center;padding:22px 0 22px 22px;border-left:2px solid #e3e8e5;margin-left:0}
 .pcs-growth .hs:first-child{border-color:#14231c}
 .pcs-growth .hs i{flex:none;width:44px;height:44px;border-radius:12px;background:#bff58a;display:grid;place-items:center;font-style:normal;font-size:20px}
 .pcs-growth .hs b{display:block;font:700 17px var(--pj);color:#0d1b2a}
 .pcs-growth .hs span{color:#667085;font-size:14px}
 .pcs-growth .fq{background:#fff;font-family:var(--pj);text-align:center}
 .pcs-growth .fq h2{font:700 clamp(34px,4.4vw,48px) var(--pj);color:#0f6b5c;letter-spacing:-.02em}
 .pcs-growth .fq .s{color:#667085;font-size:14px;max-width:340px;margin:14px auto 50px}
 .pcs-growth .fg{display:grid;grid-template-columns:.8fr 1.2fr;gap:30px;text-align:left}
 @media(max-width:800px){
 .pcs-growth .fg{grid-template-columns:1fr}
 }
 .pcs-growth .fb{background:linear-gradient(160deg,#1b73a6,#7ac04a);border-radius:22px;padding:44px 28px;text-align:center;align-self:start;min-height:360px;display:flex;flex-direction:column;align-items:center;justify-content:center}
 .pcs-growth .fb .q{font-size:56px;margin-bottom:12px}
 .pcs-growth .fb h3{font:600 26px var(--pj);margin-bottom:12px}
 .pcs-growth .fb p{font-size:13px;opacity:.9;margin:0 0 28px;max-width:280px}
 .pcs-growth .fb .btn{background:#fff;color:#0d1b2a;box-shadow:none;border-radius:99px;padding:15px 60px;font-size:14px;font-family:var(--pj)}
 .pcs-growth details{background:#f1f3f2;border-radius:12px;margin-bottom:12px;padding:0 22px;color:#1a2433}
 .pcs-growth details[open]{background:#e5efe2}
 .pcs-growth summary{cursor:pointer;font-weight:500;font-size:16px;padding:20px 0;list-style:none;display:flex;justify-content:space-between;gap:12px}
 .pcs-growth summary::after{content:"+";font-size:24px;line-height:1}
 .pcs-growth details[open] summary::after{content:"–"}
 .pcs-growth details p{margin:0 0 20px;font-size:14px;color:#4b5563}
 .pcs-growth .cw{padding:40px 0 90px}
 .pcs-growth .cta{background:linear-gradient(120deg,#1a1450 30%,#131733 70%,#262f2a);border:1px solid #2f2a84;border-radius:44px;padding:64px 60px;display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center}
 @media(max-width:900px){
 .pcs-growth .cta{grid-template-columns:1fr;padding:34px 24px;border-radius:30px}
 }
 .pcs-growth .cta h2{font:700 clamp(40px,5.6vw,66px) var(--sg);letter-spacing:-.03em;color:#f1f1fb}
 .pcs-growth .cta p{color:#8b92c0;font-size:22px;margin:22px 0 38px;max-width:540px;line-height:1.6}
 .pcs-growth .cta .btn{padding:22px 30px}
 .pcs-growth label{display:block;font-size:14px;letter-spacing:.07em;color:#7f87b3;margin:18px 0 8px;text-transform:uppercase}
 .pcs-growth input,.pcs-growth select,.pcs-growth textarea{width:100%;background:#0a0d16;border:1px solid #1f2540;border-radius:14px;padding:18px;color:#fff;font:inherit;font-size:15px;height:56px}
 .pcs-growth textarea{height:80px;resize:vertical}
 .pcs-growth .cta form .btn{width:100%;justify-content:center;margin-top:24px;border-radius:16px;padding:23px;font-size:18px}
 .pcs-growth #ok{display:none;margin-top:14px;color:var(--lime);font-weight:600;text-align:center}
 .pcs-growth footer{padding:26px 0;color:var(--mu);font-size:14px;text-align:center}
 .pcs-growth{--pj:"Space Grotesk","Segoe UI",sans-serif}
 .pcs-growth section{border-top:1px solid var(--ln)}
 .pcs-growth .pg-hero,.pcs-growth .mqw{border-top:0}
 .pcs-growth .mqw{background:var(--dk);padding:0;border-block:1px solid var(--ln)}
 .pcs-growth .mq{background:var(--dk2);padding:22px 0}
 .pcs-growth .mq div{font:700 24px/1 var(--sg);color:#e8ecf8}
 .pcs-growth .mq .s{color:var(--lime)}
 .pcs-growth .pr,.pcs-growth .sol,.pcs-growth .lt,.pcs-growth .fq{background:var(--dk);color:#fff}
 .pcs-growth .sol{background:#0b0f1d}
 .pcs-growth .pill{background:rgba(200,255,61,.1);color:var(--lime);border:1px solid rgba(200,255,61,.25)}
 .pcs-growth .pr h2,.pcs-growth .sol h2,.pcs-growth .lt h2,.pcs-growth .fq h2{color:#fff}
 .pcs-growth .pr .sub,.pcs-growth .sol .l,.pcs-growth .lt .s,.pcs-growth .lt .k,.pcs-growth .fq .s{color:var(--mu)}
 .pcs-growth .pcd,.pcs-growth .pcd.b{background:var(--dk2);border-color:var(--ln)}
 .pcs-growth .pcd h3 i,.pcs-growth .pcd.b h3 i{background:var(--lime)}
 .pcs-growth .pcd h3 i .ic,.pcs-growth .pcd h3 i{filter:none}
 .pcs-growth .pcd h3 i{color:#10130a}
 .pcs-growth .pcd li{color:#e4e8f5}
 .pcs-growth .pcd li::before{background:rgba(255,90,110,.15);color:#ff6b81}
 .pcs-growth .pcd small,.pcs-growth .pcd.b small{background:rgba(200,255,61,.1);color:var(--lime);border-color:rgba(200,255,61,.25)}
 .pcs-growth .bd{color:#fff}
 .pcs-growth .btn.v{background:var(--lime);color:#10130a;box-shadow:0 0 30px rgba(200,255,61,.3)}
 .pcs-growth .sol h4,.pcs-growth .pk b,.pcs-growth .cy div b{color:#fff}
 .pcs-growth .pk{background:var(--dk2);border-color:var(--ln);color:#e4e8f5}
 .pcs-growth .pk i{filter:none;color:var(--lime)}
 .pcs-growth .pk b span,.pcs-growth .pk em{color:var(--lime)}
 .pcs-growth .cy div{background:var(--dk2);border:1px solid var(--ln);box-shadow:none;color:var(--mu)}
 .pcs-growth .cy .c{background:none;border:0}
 .pcs-growth .cy .c span{color:var(--mu)}
 .pcs-growth .cy path:nth-child(1){stroke:#22d3ee}
 .pcs-growth .cy path:nth-child(2){stroke:#8b7bff}
 .pcs-growth .cy path:nth-child(3){stroke:var(--lime)}
 .pcs-growth .cy path:nth-child(4){stroke:#3a4570}
 .pcs-growth .cy polygon{fill:var(--lime)}
 .pcs-growth .ps div{background:var(--dk2);border-color:var(--ln)}
 .pcs-growth .ps i,.pcs-growth .hs i{background:var(--lime);color:#10130a}
 .pcs-growth .ps b,.pcs-growth .hs b{color:#fff}
 .pcs-growth .ps span,.pcs-growth .hs span{color:var(--mu)}
 .pcs-growth .ph .im{background:linear-gradient(150deg,#161d33,#0f1424);border:1px solid var(--ln);color:var(--mu)}
 .pcs-growth .ph .ch{background:var(--lime);color:#10130a;box-shadow:0 0 24px rgba(200,255,61,.3)}
 .pcs-growth .ph .tk{background:var(--dk2);border:1px solid var(--ln);color:#fff;box-shadow:none}
 .pcs-growth .ph .tk div i{background:#1a2138}
 .pcs-growth .hs{border-left-color:var(--ln)}
 .pcs-growth .hs:first-child{border-left-color:var(--lime)}
 .pcs-growth .fb{background:linear-gradient(160deg,#1a1450,#0f1424);border:1px solid #2f2a84}
 .pcs-growth .fb .btn{background:var(--lime);color:#10130a}
 .pcs-growth details{background:var(--dk2);border:1px solid var(--ln);color:#fff}
 .pcs-growth details[open]{background:#0e1620;border-color:var(--lime)}
 .pcs-growth details p{color:var(--mu)}
 .pcs-growth .off{background:var(--dk2)}
 .pcs-growth .off .k{color:var(--lime)}
 .pcs-growth .cw{border-top:0}
 html{scroll-padding-top:90px}
 .pcs-growth .hd{position:sticky;top:env(safe-area-inset-top,0px);z-index:20;background:rgba(8,10,16,.88);backdrop-filter:blur(12px);border-bottom:1px solid var(--ln)}
 .pcs-growth .hd .w{display:flex;align-items:center;justify-content:space-between;height:72px}
 .pcs-growth .lg{display:flex;align-items:center;gap:12px;font:700 20px var(--sg);color:#fff;text-decoration:none}
 .pcs-growth .lg i{width:38px;height:38px;border-radius:11px;background:var(--lime);color:#10130a;display:grid;place-items:center;font-style:normal}
 .pcs-growth .hd nav{display:flex;gap:28px}
 .pcs-growth .hd nav a{color:var(--mu);text-decoration:none;font-size:15px;font-weight:500}
 .pcs-growth .hd nav a:hover{color:#fff}
 .pcs-growth .hd .btn{padding:12px 20px;font-size:15px;box-shadow:none}
 @media(max-width:900px){
 .pcs-growth .hd nav{display:none}
 }
 .pcs-growth .c4{background:var(--dk2);border:1px solid var(--ln);border-radius:36px;padding:56px;display:grid;grid-template-columns:1fr 1fr;gap:44px;align-items:center}
 @media(max-width:860px){
 .pcs-growth .c4{grid-template-columns:1fr;padding:30px 22px;border-radius:28px}
 }
 .pcs-growth .c4 h2{font:700 clamp(32px,4.4vw,54px)/1.06 var(--sg);letter-spacing:-.03em}
 .pcs-growth .c4 ul{list-style:none;padding:0;margin:26px 0 0}
 .pcs-growth .c4 li{display:flex;gap:14px;padding:12px 0;font-size:17px}
 .pcs-growth .c4 li::before{content:"✓";flex:none;width:28px;height:28px;border-radius:50%;background:var(--lime);color:#10130a;display:grid;place-items:center;font-size:14px;font-weight:700}
 .pcs-growth .fc4{background:var(--dk);border:1px solid var(--lime);border-radius:26px;padding:30px;box-shadow:0 0 50px rgba(200,255,61,.12)}
 .pcs-growth .fc4 h3{font:700 23px var(--sg)}
 .pcs-growth .fc4 .sl{color:var(--mu);margin:4px 0 0}
 .pcs-growth .fc4 .btn{width:100%;justify-content:center;margin-top:22px;border-radius:14px;padding:18px;font-size:17px}
 .pcs-growth .pg{display:flex;gap:8px;margin:14px 0 4px}
 .pcs-growth .pg i{flex:1;height:5px;border-radius:3px;background:#222a45}
 .pcs-growth .pg i.on{background:var(--lime)}
 .pcs-growth .sp{display:none}
 .pcs-growth .sp.on{display:block}
 .pcs-growth .nv{display:flex;gap:12px}
 .pcs-growth .fc4 .nv .btn.g{width:auto;padding:18px 24px}
 .pcs-growth .ft{background:#05070c;border-top:1px solid var(--ln);padding:64px 0 28px;text-align:left}
 .pcs-growth .fg4{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:40px}
 @media(max-width:860px){
 .pcs-growth .fg4{grid-template-columns:1fr 1fr}
 }
 @media(max-width:520px){
 .pcs-growth .fg4{grid-template-columns:1fr}
 }
 .pcs-growth .ft h5{font:600 15px var(--sg);margin:0 0 16px;color:#fff}
 .pcs-growth .ft a{display:block;color:var(--mu);text-decoration:none;margin-bottom:10px;font-size:15px}
 .pcs-growth .ft a:hover{color:var(--lime)}
 .pcs-growth .ft p{color:var(--mu);font-size:15px;max-width:300px;margin:16px 0 0}
 .pcs-growth .ft .bt{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;border-top:1px solid var(--ln);margin-top:44px;padding-top:24px;color:var(--mu);font-size:14px}
 .pcs-growth{--navy:#004168;--org:#ed8337;--orx:#b85a12;--tint:#f4f8fb;--lime:#ed8337;--dk:#fff;--dk2:#fff;--ln:#dbe5ec;--mu:#5b7385}
 .pcs-growth{color:#0b2a3f}
 .pcs-growth :is(a,button,summary,input,select,textarea):focus-visible{outline-color:var(--org)}
 .pcs-growth .btn,.pcs-growth .btn.v,.pcs-growth .hd .btn{color:var(--navy);box-shadow:0 8px 22px rgba(237,131,55,.3)}
 .pcs-growth .btn.g{background:transparent;color:var(--navy);border-color:#b9cfdd;box-shadow:none}
 .pcs-growth .hd{background:rgba(255,255,255,.93)}
 .pcs-growth .hd .btn{box-shadow:none}
 .pcs-growth .lg{color:var(--navy)}
 .pcs-growth .hd nav a:hover{color:var(--navy)}
 .pcs-growth .eb{color:var(--orx)}
 .pcs-growth .eb::before{background:var(--org)}
 .pcs-growth .pg-hero{background:var(--navy);color:#fff}
 .pcs-growth .pg-hero .eb{color:var(--org)}
 .pcs-growth .pg-hero p,.pcs-growth .pg-hero .dots{color:#c9dae6}
 .pcs-growth .pg-hero .btn.g{color:#fff;border-color:rgba(255,255,255,.35)}
 .pcs-growth .pg-hero .btn.g svg{color:#fff}
 .pcs-growth .dots span::before{background:var(--org)}
 .pcs-growth .glow{background:rgba(237,131,55,.35)!important}
 .pcs-growth .mc,.pcs-growth .bc,.pcs-growth .ck{background:#0a557f;border-color:rgba(255,255,255,.16)}
 .pcs-growth .mc small{color:#bcd2e1}
 .pcs-growth .bc{color:#d8e6ef}
 .pcs-growth .mc g{stroke:rgba(255,255,255,.14)}
 .pcs-growth #a stop{stop-color:#ed8337}
 .pcs-growth #l stop:first-child{stop-color:#fff}
 .pcs-growth #l stop:last-child{stop-color:#ed8337}
 .pcs-growth .mc circle{fill:#ed8337}
 .pcs-growth .bars i{background:#fff}
 .pcs-growth .bars i.l{background:var(--org)}
 .pcs-growth .ck .t i{background:var(--org);color:var(--navy)}
 .pcs-growth .ck .bar{background:rgba(255,255,255,.12)}
 .pcs-growth .ck .bar+.bar{background:var(--org)}
 .pcs-growth .ck .t s+s{background:rgba(255,255,255,.3)}
 .pcs-growth .mq{background:#003252}
 .pcs-growth .mq div{color:#fff}
 .pcs-growth .mq .s{color:var(--org)}
 .pcs-growth .pr,.pcs-growth .lt,.pcs-growth .fq{color:var(--navy)}
 .pcs-growth .sol{background:var(--tint);color:var(--navy)}
 .pcs-growth .pr h2,.pcs-growth .sol h2,.pcs-growth .lt h2,.pcs-growth .fq h2,.pcs-growth .prc h2{color:var(--navy)}
 .pcs-growth .pill{background:#fdf1e7;color:var(--orx);border-color:#f6d3b6}
 .pcs-growth .pcd.b{background:var(--tint)}
 .pcs-growth .pcd h3,.pcs-growth .sol h4,.pcs-growth .pk b,.pcs-growth .cy div b,.pcs-growth .ps b,.pcs-growth .hs b,.pcs-growth .bd{color:var(--navy)}
 .pcs-growth .pcd h3 i,.pcs-growth .pcd.b h3 i{background:#fdf1e7}
 .pcs-growth .pcd li,.pcs-growth .pk{color:#1e4258}
 .pcs-growth .pcd li::before{background:#fdf1e7;color:var(--orx)}
 .pcs-growth .pcd small,.pcs-growth .pcd.b small{background:#e6f0f6;color:var(--navy);border-color:#cfe0ea}
 .pcs-growth .pk b span,.pcs-growth .pk em{color:var(--orx)}
 .pcs-growth .pk i{color:var(--org)}
 .pcs-growth .cy path:nth-child(1){stroke:var(--navy)}
 .pcs-growth .cy path:nth-child(2){stroke:var(--org)}
 .pcs-growth .cy path:nth-child(3){stroke:var(--navy)}
 .pcs-growth .cy path:nth-child(4){stroke:#9ab8cb}
 .pcs-growth .cy polygon{fill:var(--navy)}
 .pcs-growth .cy div{box-shadow:0 10px 28px rgba(0,65,104,.08)}
 .pcs-growth .cy .c{box-shadow:none}
 .pcs-growth .off{background:var(--navy);color:#fff}
 .pcs-growth .off h2{color:#fff}
 .pcs-growth .off .k{color:var(--org)}
 .pcs-growth .tb{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.14);color:#fff}
 .pcs-growth .tb em{color:#9fbdd0}
 .pcs-growth .tb[aria-selected=true]{background:var(--org);border-color:var(--org);color:var(--navy)}
 .pcs-growth .tb[aria-selected=true] em{color:#7a3a0c}
 .pcs-growth .pn{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.14)}
 .pcs-growth .pn .big{background:var(--org)}
 .pcs-growth .pn h3,.pcs-growth .pf b{color:#fff}
 .pcs-growth .pn p,.pcs-growth .pf small{color:#c5d6e2}
 .pcs-growth .pn li::before{color:var(--org)}
 .pcs-growth .pf{border-top-color:rgba(255,255,255,.18)}
 .pcs-growth .cd{background:#fff;color:var(--navy);box-shadow:0 10px 30px rgba(0,65,104,.06)}
 .pcs-growth .cd.pp{background:#fff8f2;border-color:var(--org);box-shadow:0 14px 40px rgba(237,131,55,.2)}
 .pcs-growth .cd .m{background:var(--org);color:var(--navy)}
 .pcs-growth .cd h3,.pcs-growth .cd .p{color:var(--navy)}
 .pcs-growth .cd li{color:#1e4258}
 .pcs-growth .cd li i{color:var(--org)}
 .pcs-growth .cd li i.x{color:#9ab8cb}
 .pcs-growth .cd li i.t{color:var(--navy);font-weight:700}
 .pcs-growth .nt a{color:var(--orx);font-weight:600}
 .pcs-growth #how{background:var(--tint)}
 .pcs-growth .ps div{background:#fff}
 .pcs-growth .ps i,.pcs-growth .hs i{background:var(--org);color:var(--navy)}
 .pcs-growth .ph .im{background:linear-gradient(150deg,#e6f0f6,#d3e3ed);color:var(--mu)}
 .pcs-growth .ph .ch{background:var(--org);color:var(--navy);box-shadow:0 8px 22px rgba(237,131,55,.35)}
 .pcs-growth .ph .tk{background:#fff;color:var(--navy);box-shadow:0 14px 34px rgba(0,65,104,.12)}
 .pcs-growth .ph .tk div i{background:#e6f0f6}
 .pcs-growth .hs:first-child{border-left-color:var(--org)}
 .pcs-growth .fb{background:linear-gradient(160deg,#004168,#0a5a8a);border:0;color:#fff}
 .pcs-growth .fb .btn{background:var(--org);color:var(--navy)}
 .pcs-growth details{background:var(--tint);border-color:var(--ln);color:var(--navy)}
 .pcs-growth details[open]{background:#fff8f2;border-color:var(--org)}
 .pcs-growth .cw{background:var(--tint)}
 .pcs-growth .c4{background:var(--navy);border:0;color:#fff}
 .pcs-growth .c4 h2{color:#fff}
 .pcs-growth .c4 li{border-bottom-color:rgba(255,255,255,.18)}
 .pcs-growth .c4 li::before{background:var(--org);color:var(--navy)}
 .pcs-growth .c4 .btn.g{color:#fff;border-color:rgba(255,255,255,.35)}
 .pcs-growth .c4 .btn.g svg{color:#fff}
 .pcs-growth .fc4{background:#fff;color:var(--navy);border:0;box-shadow:0 20px 50px rgba(0,0,0,.25)}
 .pcs-growth .fc4 input,.pcs-growth .fc4 select,.pcs-growth .fc4 textarea{background:var(--tint);border-color:#cfe0ea;color:var(--navy)}
 .pcs-growth .fc4 label{color:var(--mu)}
 .pcs-growth .fc4 .pg i{background:#dbe5ec}
 .pcs-growth .fc4 .pg i.on{background:var(--org)}
 .pcs-growth .fc4 .nv .btn.g{color:var(--navy);border-color:#b9cfdd}
 .pcs-growth #ok{color:var(--navy)}
 .pcs-growth .ft{background:#00263d;color:#fff;border-top:0}
 .pcs-growth .ft .lg,.pcs-growth .ft h5{color:#fff}
 .pcs-growth .ft a{color:#a9c3d4}
 .pcs-growth .ft a:hover{color:var(--org)}
 .pcs-growth .ft p,.pcs-growth .ft .bt{color:#a9c3d4}
 .pcs-growth .ft .bt{border-top-color:rgba(255,255,255,.15)}
 .pcs-growth section{border-top:0}
 .pcs-growth .mqw{border-block:0}
 .pcs-growth .prx{text-align:center}
 .pcs-growth .prx .eb{justify-content:center}
 .pcs-growth .prx .eb::before{display:none}
 .pcs-growth .prx h2{max-width:780px;margin:0 auto 14px;font:700 clamp(32px,4.6vw,54px)/1.08 var(--sg);letter-spacing:-.03em;color:var(--navy)}
 .pcs-growth .sb2{color:var(--mu);font-size:19px;margin:0 auto 60px;max-width:560px}
 .pcs-growth .pk3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;align-items:center;text-align:left}
 @media(max-width:900px){
 .pcs-growth .pk3{grid-template-columns:1fr}
 }
 .pcs-growth .pc3{position:relative;background:#fff;border:1px solid var(--ln);border-radius:28px;padding:36px 32px;display:flex;flex-direction:column;color:var(--navy)}
 .pcs-growth .pc3.hot{background:var(--navy);color:#fff;border:0;padding:48px 34px;box-shadow:0 26px 60px rgba(0,65,104,.3)}
 .pcs-growth .pc3 h3{font:700 24px var(--sg);letter-spacing:-.01em}
 .pcs-growth .pc3 .bf{color:var(--mu);font-size:16px;margin:6px 0 20px;min-height:50px}
 .pcs-growth .pc3.hot .bf{color:#bcd2e1}
 .pcs-growth .pc3 .pr3{font:700 46px var(--sg);letter-spacing:-.03em}
 .pcs-growth .pc3 .pr3 small{font:400 16px Inter,sans-serif;color:var(--mu);letter-spacing:0}
 .pcs-growth .pc3.hot .pr3 small{color:#bcd2e1}
 .pcs-growth .pc3 ul{list-style:none;margin:24px 0 28px;padding:24px 0 0;border-top:1px solid var(--ln);flex:1}
 .pcs-growth .pc3.hot ul{border-top-color:rgba(255,255,255,.2)}
 .pcs-growth .pc3 li{display:flex;align-items:center;gap:12px;padding:8px 0;font-size:16px}
 .pcs-growth .pc3 li::before{content:"\2713";flex:none;width:22px;height:22px;border-radius:50%;background:#fdf1e7;color:var(--orx);display:grid;place-items:center;font-size:12px;font-weight:700}
 .pcs-growth .pc3 li.no{color:#8aa3b4}
 .pcs-growth .pc3 li.no::before{content:"\2715";background:#eef3f6;color:#9ab8cb}
 .pcs-growth .pc3 li em{margin-left:auto;font-style:normal;font-size:13px;font-weight:600;background:#e6f0f6;color:var(--navy);padding:2px 10px;border-radius:99px}
 .pcs-growth .pc3.hot li::before{background:var(--org);color:var(--navy)}
 .pcs-growth .pc3.hot li em{background:rgba(255,255,255,.15);color:#fff}
 .pcs-growth .pc3 .btn{width:100%;justify-content:center}
 .pcs-growth .pc3:not(.hot) .btn{background:transparent;border:1.5px solid var(--navy);box-shadow:none}
 .pcs-growth .mp{position:absolute;top:-15px;left:50%;transform:translateX(-50%);background:var(--org);color:var(--navy);font:700 13px var(--sg);letter-spacing:.04em;text-transform:uppercase;padding:6px 16px;border-radius:99px;white-space:nowrap}
 .pcs-growth .pcta{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;margin:46px auto 0;background:var(--tint);border-radius:99px;padding:12px 12px 12px 30px;width:fit-content;max-width:100%}
 .pcs-growth .pcta span{font-weight:500;color:var(--navy)}
 .pcs-growth .pcta .btn{padding:12px 22px;font-size:15px;box-shadow:none}
 .pcs-growth .hwg{display:grid;grid-template-columns:.9fr 1.1fr;gap:56px;text-align:left;align-items:start}
 @media(max-width:860px){
 .pcs-growth .hwg{grid-template-columns:1fr;gap:10px}
 }
 .pcs-growth .hwl{position:sticky;top:110px}
 @media(max-width:860px){
 .pcs-growth .hwl{top:84px;z-index:3}
 }
 .pcs-growth .hwc{background:var(--navy);color:#fff;border-radius:28px;padding:38px;min-height:360px;display:flex;flex-direction:column;justify-content:space-between;gap:20px}
 @media(max-width:860px){
 .pcs-growth .hwc{min-height:0;padding:20px 22px}
 }
 .pcs-growth .hwc small{color:#9fbdd0;font-size:14px;letter-spacing:.08em;text-transform:uppercase}
 .pcs-growth .hwc .bn{font:700 clamp(56px,8vw,104px)/1 var(--sg);color:var(--org);letter-spacing:-.04em}
 @media(max-width:860px){
 .pcs-growth .hwc .bn{font-size:48px}
 }
 .pcs-growth .hwc p{font-size:20px;color:#e3edf4;margin:0 0 16px}
 .pcs-growth .b4{display:flex;gap:8px}
 .pcs-growth .b4 i{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.2)}
 .pcs-growth .b4 i.on{background:var(--org)}
 .pcs-growth .hwr{list-style:none;margin:0;padding:0}
 .pcs-growth .hs2{display:flex;gap:20px;padding:48px 0 48px 28px;min-height:270px;border-left:3px solid var(--ln);opacity:.45;transition:opacity .25s,border-color .25s}
 @media(max-width:860px){
 .pcs-growth .hs2{min-height:190px;padding:26px 0 26px 20px}
 }
 .pcs-growth .hs2.on{opacity:1;border-left-color:var(--org)}
 .pcs-growth .hs2 .n{flex:none;width:44px;height:44px;border-radius:12px;background:#e6f0f6;color:var(--navy);display:grid;place-items:center;font:700 18px var(--sg)}
 .pcs-growth .hs2.on .n{background:var(--org)}
 .pcs-growth .hs2 h3{font:700 clamp(24px,3vw,32px) var(--sg);color:var(--navy);letter-spacing:-.02em;transition:color .25s}
 .pcs-growth .hs2.on h3{color:var(--org)}
 .pcs-growth .hs2 p{color:var(--mu);margin:8px 0 0;font-size:17px;max-width:460px}
 @media(prefers-reduced-motion:reduce){
 .pcs-growth .hs2,.pcs-growth .hs2 h3{transition:none}
 }
 .pcs-growth .chv{display:grid;grid-template-columns:repeat(4,1fr);text-align:left}
 .pcs-growth .chs{padding:34px 46px 36px 54px;color:#fff;background:var(--navy);clip-path:polygon(0 0,calc(100% - 30px) 0,100% 50%,calc(100% - 30px) 100%,0 100%,30px 50%);margin-left:-18px}
 .pcs-growth .chs:first-child{margin-left:0;clip-path:polygon(0 0,calc(100% - 30px) 0,100% 50%,calc(100% - 30px) 100%,0 100%);padding-left:32px}
 .pcs-growth .chs:nth-child(even){background:#0a5a8a}
 .pcs-growth .chs:last-child{background:var(--org);color:var(--navy)}
 .pcs-growth .chs .ico{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.14);margin-bottom:18px}
 .pcs-growth .chs:last-child .ico{background:rgba(0,65,104,.14)}
 .pcs-growth .chs .ico svg{width:26px;height:26px}
 .pcs-growth .chs em{display:block;font-style:normal;font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.75;margin-bottom:4px}
 .pcs-growth .chs b{display:block;font:700 22px var(--sg);margin-bottom:6px;color:inherit}
 .pcs-growth .chs .d{display:block;font-size:14px;line-height:1.5;opacity:.9}
 @media(max-width:900px){
 .pcs-growth .chv{grid-template-columns:1fr 1fr;gap:12px}
 .pcs-growth .chs,.pcs-growth .chs:first-child{clip-path:none;margin:0;padding:24px;border-radius:20px}
 }
 @media(max-width:520px){
 .pcs-growth .chv{grid-template-columns:1fr}
 }
 .pcs-growth #how{background:#fff}
 .pcs-growth .fq{background:var(--tint)}
 .pcs-growth .fq details{background:#fff}
 .pcs-growth .cw{background:#fff}
 .pcs-growth .hwi{position:relative;overflow:hidden;border-radius:28px;background:linear-gradient(160deg,var(--navy),#0a5a8a);aspect-ratio:1/1.05;min-height:380px;max-height:540px;width:100%}
 .pcs-growth .hwi::before{content:"";position:absolute;right:-60px;top:-60px;width:220px;height:220px;border-radius:50%;background:rgba(237,131,55,.4);filter:blur(50px)}
 .pcs-growth .hwi .chip{position:absolute;left:24px;top:22px;z-index:2;background:var(--org);color:var(--navy);font:700 13px var(--sg);padding:6px 14px;border-radius:99px}
 .pcs-growth .sc{position:absolute;inset:0;opacity:0;transform:translateY(14px) scale(.98);transition:opacity .45s,transform .45s}
 .pcs-growth .sc.on{opacity:1;transform:none}
 .pcs-growth .sc svg{width:100%;height:100%;padding:48px 16px 40px}
 .pcs-growth .hwi .b4{position:absolute;left:28px;right:28px;bottom:22px;z-index:2}
 @media(max-width:860px){
 .pcs-growth .hwi{aspect-ratio:auto;height:240px;min-height:0}
 .pcs-growth .sc svg{padding:44px 10px 28px}
 }
 .pcs-growth .hs2{transform:translateX(18px);transition:opacity .35s,transform .35s,border-color .25s}
 .pcs-growth .hs2.on{transform:none}
 .pcs-growth .hs2.on .n{animation:pop .45s}
 @keyframes pop{50%{transform:scale(1.18)}}
 @media(prefers-reduced-motion:reduce){
 .pcs-growth .hs2{transform:none;transition:none}
 .pcs-growth .hs2.on .n{animation:none}
 .pcs-growth .sc{transition:none;transform:none}
 }
 .pcs-growth .sol h2{font:800 clamp(28px,3.4vw,40px)/1.12 var(--pj);letter-spacing:-.02em}
 .pcs-growth .sol .l{font-size:18px;margin:14px 0 30px}
 .pcs-growth .sol .sg{align-items:center}
 .pcs-growth .cyw{width:100%;height:100%;display:flex;justify-content:center;align-items:center}
 .pcs-growth .cy{margin:0 auto}
 .pcs-growth .hiw{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;text-align:left;max-width:1000px;margin:0 auto}
 @media(max-width:860px){
 .pcs-growth .hiw{grid-template-columns:1fr;gap:36px}
 }
 .pcs-growth .hiw-v{position:relative;height:400px;max-width:460px;width:100%}
 .pcs-growth .hiw-v::before{content:"";position:absolute;right:-10px;top:30%;width:200px;height:200px;border-radius:50%;background:rgba(237,131,55,.35);filter:blur(60px)}
 .pcs-growth .hiw-img{position:absolute;inset:0;border-radius:24px;overflow:hidden;box-shadow:0 14px 40px rgba(0,65,104,.12)}
 .pcs-growth .hiw-img svg{width:100%;height:100%;display:block}
 .pcs-growth .hiw-l{list-style:none;margin:0;padding:0}
 .pcs-growth .hiw-i{position:relative;padding:0 0 0 28px;border-left:2px solid var(--ln);transition:border-color .3s}
 .pcs-growth .hiw-i.on{border-left-color:var(--org)}
 .pcs-growth .hiw-i button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;gap:18px;align-items:flex-start;padding:30px 0;width:100%}
 .pcs-growth .hiw-tx{opacity:.55;transition:opacity .3s}
 .pcs-growth .hiw-i.on .hiw-tx{opacity:1}
 .pcs-growth .hiw-i button:focus-visible{outline:2px solid var(--org);outline-offset:4px;border-radius:8px}
 .pcs-growth .hiw-ic{flex:none;width:46px;height:46px;border-radius:14px;background:#fdf1e7;color:var(--orx);display:grid;place-items:center;transition:background .3s,color .3s}
 .pcs-growth .hiw-i.on .hiw-ic{background:var(--org);color:#fff}
 .pcs-growth .hiw-ic svg{width:22px;height:22px}
 .pcs-growth .hiw-tx b{display:block;font:700 18px var(--pj);color:var(--navy);margin-bottom:6px}
 .pcs-growth .hiw-tx span{display:block;color:var(--mu);font-size:14.5px;line-height:1.55;max-width:380px}
 @media(prefers-reduced-motion:reduce){
 .pcs-growth .hiw-i,.pcs-growth .hiw-i button,.pcs-growth .hiw-ic,.pcs-growth .hiw-ic img,.pcs-growth .hiw-tx{transition:none}
 }
 .pcs-growth .c2{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;text-align:left}
 .pcs-growth .c2i{position:relative;background:#fff;border:1px solid var(--ln);border-radius:24px;padding:28px 24px 30px;overflow:hidden;transition:transform .25s,box-shadow .25s}
 .pcs-growth .c2i:hover{transform:translateY(-6px);box-shadow:0 18px 40px rgba(0,65,104,.12)}
 .pcs-growth .c2i em{position:absolute;right:16px;top:6px;font:700 76px/1 var(--sg);font-style:normal;color:#e6f0f6}
 .pcs-growth .c2i .c2ic{position:relative;display:grid;place-items:center;width:56px;height:56px;border-radius:14px;background:#fdf1e7;color:var(--orx);margin-bottom:46px}
 .pcs-growth .c2i .c2ic svg{width:28px;height:28px}
 .pcs-growth .c2i h3{position:relative;font:700 22px var(--sg);margin:0 0 6px;color:var(--navy)}
 .pcs-growth .c2i p{position:relative;margin:0;font-size:15px;line-height:1.55;color:var(--mu)}
 @media(max-width:900px){
 .pcs-growth .c2{grid-template-columns:1fr 1fr}
 }
 @media(max-width:480px){
 .pcs-growth .c2{grid-template-columns:1fr}
 }
 @media(prefers-reduced-motion:reduce){
 .pcs-growth .c2i{transition:none}
 }
 .pcs-growth .is{background:var(--tint);padding:80px 0}
 .pcs-growth .is-g{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
 .pcs-growth .is-v{overflow-x:auto}
 .pcs-growth .is-v svg{display:block;width:100%;height:auto}
 .pcs-growth .is h2{font:800 clamp(28px,3.6vw,42px)/1.12 var(--pj);letter-spacing:-.02em;color:var(--navy);margin:0}
 .pcs-growth .is-s{color:var(--mu);font-size:18px;margin:14px 0 28px;line-height:1.5}
 .pcs-growth .is h4{font:700 20px var(--pj);color:var(--navy);margin:0 0 16px}
 .pcs-growth .is-r{display:flex;gap:16px;align-items:center;background:#fff;border:1px solid var(--ln);border-radius:18px;padding:14px 18px;margin-bottom:12px;font-size:16px;line-height:1.4;color:var(--navy)}
 .pcs-growth .is-ic{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:#fdf1e7;color:var(--orx)}
 .pcs-growth .is-ic svg{width:23px;height:23px}
 .pcs-growth .is-r em{font-style:normal;color:var(--orx);font-weight:700}
 .pcs-growth .is-n{text-align:center;margin-top:24px;color:var(--navy);font-size:16px}
 @media(max-width:900px){
 .pcs-growth .is-g{grid-template-columns:1fr}
 .pcs-growth .is{padding:56px 0}
 }
 .pcs-growth .cmp{background:var(--tint);padding:28px 24px 0;text-align:center}
 .pcs-growth .cmp span{display:inline-block;background:var(--navy);color:#fff;font:600 13px var(--pj);padding:6px 16px;border-radius:99px}
 .pcs-growth .fq2{background:#fff;padding:70px 0;font-family:Poppins,"Segoe UI",sans-serif}
 .pcs-growth .fq2 h2{text-align:center;color:#002b45;font:600 clamp(28px,3.6vw,42px)/1.2 Poppins,"Segoe UI",sans-serif;margin:0 0 44px}
 .pcs-growth .fq2g{display:grid;grid-template-columns:1fr 1fr;gap:0 38px;align-items:start}
 .pcs-growth .fq2 details,.pcs-growth .fq2 details[open]{background:#f8f9fe;border:0;border-radius:12px;margin:0 0 38px;padding:0 24px;color:#002b45;text-align:left}
 .pcs-growth .fq2 summary{align-items:center;min-height:82px;padding:16px 0;font-size:16px;font-weight:500}
 .pcs-growth .fq2 summary::-webkit-details-marker{display:none}
 .pcs-growth .fq2 summary::after{color:#ed8337;font-size:32px;font-weight:300;flex:none}
 .pcs-growth .fq2 details p{color:#4a6070;font-size:15px;line-height:1.7;margin:0 0 22px}
 @media(max-width:800px){
 .pcs-growth .fq2g{grid-template-columns:1fr}
 .pcs-growth .fq2 details,.pcs-growth .fq2 details[open]{margin-bottom:16px}
 }
 .pcs-growth *,.pcs-growth *::before,.pcs-growth *::after{font-family:Poppins,"Segoe UI",sans-serif!important}
 .pcs-growth svg text{font-family:Poppins,sans-serif!important}
 .pcs-growth section .ot{display:flex;align-items:center;justify-content:center;gap:14px;width:100%;max-width:none;margin:0 0 18px;color:#ed8337;font-size:18px;font-weight:800;line-height:1.4;letter-spacing:.12em;text-transform:uppercase;text-align:center}
 .pcs-growth section .ot::before,.pcs-growth section .ot::after{content:"";display:block;flex:0 0 34px;height:1.5px;background:#ed8337}
 .pcs-growth #solution-b .ot,.pcs-growth #audit .ot{justify-content:flex-start;text-align:left}
 .pcs-growth section.fq2 .ot{margin-bottom:44px}
 @media(max-width:600px){
 .pcs-growth section .ot{font-size:14px;gap:10px}
 .pcs-growth section .ot::before,.pcs-growth section .ot::after{flex-basis:22px}
 }
 .pcs-growth section .ot{font-weight:900;font-size:19px;letter-spacing:.11em;gap:13px}
 .pcs-growth section .ot::before,.pcs-growth section .ot::after{flex-basis:36px;height:2px}
 .pcs-growth section .ot::before{background:linear-gradient(to left,#ed8337,rgba(237,131,55,0))}
 .pcs-growth section .ot::after{background:linear-gradient(to right,#ed8337,rgba(237,131,55,0))}
 @media(max-width:600px){
 .pcs-growth section .ot{font-size:14px;gap:10px}
 .pcs-growth section .ot::before,.pcs-growth section .ot::after{flex-basis:22px}
 }
 .pcs-growth .pg-hero .eb{display:inline-flex;align-items:center;gap:10px;width:auto;margin:0 0 22px;padding:10px 21px 10px 20px;border:1px solid rgba(237,131,55,.35);border-radius:99px;background:rgba(255,255,255,.08);color:#ed8337;font-size:14px;font-weight:600;line-height:1.4;letter-spacing:.07em;text-transform:uppercase}
 .pcs-growth .pg-hero .eb::before{content:"";display:block;flex:0 0 8px;width:8px;height:8px;border-radius:50%;background:#ed8337}
 .pcs-growth .pg-hero .eb::after{content:none}
 .pcs-growth .pg-hero .eb::before{animation:dotblink 1.6s ease-in-out infinite}
 @keyframes dotblink{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(237,131,55,.5)}50%{opacity:.35;box-shadow:0 0 0 5px rgba(237,131,55,0)}}
 @media(prefers-reduced-motion:reduce){
 .pcs-growth .pg-hero .eb::before{animation:none}
 }
 .pcs-growth p,.pcs-growth .hiw-tx>span{font-size:17px!important}
 .pcs-growth section .ot{font-size:19px}
 .pcs-growth .pg-hero .eb{font-size:17px}
 @media(max-width:600px){
 .pcs-growth section .ot{font-size:14px}
 .pcs-growth .pg-hero .eb{font-size:13px}
 }
 .pcs-growth .pg-hero .eb{font-size:15px}
 @media(max-width:600px){
 .pcs-growth .pg-hero .eb{font-size:13px}
 }
 .pcs-growth h1,.pcs-growth h2,.pcs-growth h3{font-weight:700!important;letter-spacing:normal!important}
 .pcs-growth #how{padding-top:40px!important;padding-bottom:40px}
 .pcs-growth #how .s{margin:8px 0 24px}
 .pcs-growth .hiw{gap:40px}
 .pcs-growth .hiw-v{height:340px}
 .pcs-growth .hiw-i button{padding:16px 0}
 .pcs-growth .hiw-tx>span{font-size:16px!important}
 .pcs-growth .pcd{padding:28px}
 .pcs-growth .pcd h3{margin-bottom:16px}
 .pcs-growth .pcd li{padding:6px 0}
 .pcs-growth section:not(.pg-hero) h2{font-size:clamp(26px,3.2vw,40px)!important;line-height:1.25!important}
 .pcs-growth section.fq2 .ot{margin-bottom:18px}
 .pcs-growth section.fq2 h2{margin:0 auto 36px;text-align:center}
 .pcs-growth .pcd li{font-size:16.6px}
 .pcs-growth .pg-hero .eb{font-size:14px}
 @media(max-width:600px){
 .pcs-growth .pg-hero .eb{font-size:13px}
 }
 .pcs-growth .pcd small{display:block;width:fit-content;margin:8px 0 0}
 .pcs-growth .pcd li{padding:9px 0}
 .pcs-growth a.btn:not(.g),.pcs-growth button.btn:not(.g),.pcs-growth #tabs .tb[aria-selected="true"],.pcs-growth #tabs .tb[aria-selected="true"] em{color:#fff!important}
 .pcs-growth .fq2 .fq2g{gap:0 24px}
 .pcs-growth .fq2 details,.pcs-growth .fq2 details[open]{margin:0 0 16px;padding:0 22px}
 .pcs-growth .fq2 summary{box-sizing:border-box;min-height:64px;padding:12px 0;font-size:15px;font-weight:600}
 .pcs-growth .fq2 summary::after{font-size:22px;font-weight:600}
 @media(min-width:1280px){
 .pcs-growth .fq2 .w{max-width:1320px}
 }
 @media(max-width:800px){
 .pcs-growth .fq2 details,.pcs-growth .fq2 details[open]{margin-bottom:12px}
 }
 .pcs-growth section h2.tt{color:#0b1c2c!important}
 .pcs-growth section h2.tt span{color:#ed8337}
 .pcs-growth .pg-hero h1{font-size:clamp(30px,3.5vw,46px)!important;line-height:1.2!important}
 .pcs-growth p,.pcs-growth section li,.pcs-growth section li>span,.pcs-growth .hiw-tx>span,.pcs-growth footer .bt span{font-size:16px!important}
 .pcs-growth .fq2 summary{font-size:16px}
 .pcs-growth .fq2 details p{line-height:1.6}
 .pcs-growth .opsw{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:0 0 28px}
 .pcs-growth .opsw button{font:600 15px Poppins,sans-serif;padding:10px 22px;border-radius:99px;border:2px solid #ed8337;background:transparent;color:#ed8337;cursor:pointer}
 .pcs-growth .opsw button[aria-pressed=true]{background:#ed8337;color:#fff}
 .pcs-growth .op[hidden]{display:none}
 .pcs-growth #offers.v2{background:#fff}
 .pcs-growth #offers.v3{background:#f4f8fb}
 .pcs-growth #offers.v2 h2,.pcs-growth #offers.v3 h2{color:#0b1c2c}
 .pcs-growth .ox2{display:flex;gap:15px;min-height:538px;font-family:Poppins,sans-serif}
 .pcs-growth .ox2-c{flex:1 1 0;min-width:0;background:#004168;color:#fff;border-radius:26px;padding:42px 34px;cursor:pointer;transition:flex-grow .45s,background-color .3s}
 .pcs-growth .ox2-c.on{flex-grow:2.45;background:#fff4ec;color:#0b1c2c;cursor:default}
 .pcs-growth .ox2-i{display:block;font-size:44px;line-height:1.3;margin-bottom:24px}
 .pcs-growth .ox2-h{display:block;font:700 25px/1.35 Poppins,sans-serif;color:inherit;background:none;border:0;padding:0;text-align:left;cursor:pointer}
 .pcs-growth .ox2-b{display:none}
 .pcs-growth .ox2-c.on .ox2-b{display:block}
 .pcs-growth .ox2-b p{font-size:19px;margin:4px 0 30px}
 .pcs-growth .ox2-b ul{list-style:none;margin:0 0 18px;padding:0}
 .pcs-growth .ox2-b li{font-size:19px;line-height:1.7}
 .pcs-growth .ox2-b li::before{content:"✓ ";color:#ed8337;font-weight:700}
 .pcs-growth .ox-pr{color:#ed8337;font:700 25px Poppins,sans-serif;margin-bottom:22px}
 .pcs-growth .ox-btn{display:inline-block;background:#ed8337;color:#fff;border-radius:12px;padding:15px 25px;font:600 17px Poppins,sans-serif;text-decoration:none}
 @media(max-width:900px){
 .pcs-growth .ox2{flex-direction:column;min-height:0}
 .pcs-growth .ox2-c,.pcs-growth .ox2-c.on{flex:none;padding:26px 22px}
 .pcs-growth .ox2-i{margin-bottom:10px}
 }
 .pcs-growth .ox3{font-family:Poppins,sans-serif;color:#0b1c2c}
 .pcs-growth .ox3-t{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:18px}
 .pcs-growth .ox3-t button{font:600 16px Poppins,sans-serif;padding:16px;border:0;border-bottom:4px solid transparent;border-radius:14px;background:#fff;color:#0b1c2c;cursor:pointer}
 .pcs-growth .ox3-t button[aria-selected=true]{background:#004168;color:#fff;border-bottom-color:#ed8337}
 .pcs-growth .ox3-p{display:grid;grid-template-columns:1fr 1fr;gap:36px;background:#fff;border-radius:26px;padding:36px}
 .pcs-growth .ox3-p h3{font:700 26px Poppins,sans-serif}
 .pcs-growth .ox3-p h4{font-size:26px;margin:0}
 .pcs-growth .ox3-p ul{list-style:none;margin:18px 0;padding:0}
 .pcs-growth .ox3-p li{padding:9px 0;border-bottom:1px solid #e4edf3}
 .pcs-growth .ox3-p li::before{content:"✓ ";color:#ed8337;font-weight:700}
 .pcs-growth .ox3-v{background:#004168;border-radius:20px;min-height:380px;padding:32px;display:flex;flex-direction:column;justify-content:center;gap:14px}
 .pcs-growth .ox3-m{background:#fff;color:#0b1c2c;border-radius:14px;padding:14px 18px;box-shadow:0 12px 28px rgba(0,0,0,.22);min-width:0;overflow-wrap:anywhere}
 .pcs-growth .ox3-bar{height:10px;border-radius:9px;background:#dbe5ec;margin:9px 0;width:70%}
 .pcs-growth .ox3-bar.o{background:#ed8337}
 .pcs-growth .ox3-row{display:flex;gap:14px}
 .pcs-growth .ox3-row>*{flex:1}
 @media(max-width:800px){
 .pcs-growth .ox3-t{grid-template-columns:1fr 1fr}
 .pcs-growth .ox3-p{grid-template-columns:1fr;padding:22px}
 .pcs-growth .ox3-v{padding:18px}
 .pcs-growth .ox3-row{gap:8px}
 .pcs-growth .ox3-m{padding:10px;font-size:13px}
 }
 .pcs-growth #offers{background:#f4f8fb}
 .pcs-growth #offers h2{color:#0b1c2c}
 .pcs-growth .ox4-v{position:relative;border-radius:20px;min-height:380px;overflow:hidden;background:linear-gradient(150deg,#004168,#0a6a9e)}
 .pcs-growth .ox4-v img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:opacity .35s}
 .pcs-growth .ox4-v.noimg img{display:none}
 .pcs-growth .ox4-v::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,65,104,0) 45%,rgba(0,40,66,.72) 100%);pointer-events:none}
 .pcs-growth .ox4-cap{position:absolute;left:18px;right:18px;bottom:18px;z-index:2;display:flex;flex-wrap:wrap;gap:8px}
 .pcs-growth .ox4-cap span{background:#fff;color:#0b1c2c;font:600 13px Poppins,sans-serif;padding:8px 14px;border-radius:99px;box-shadow:0 8px 20px rgba(0,0,0,.25)}
 .pcs-growth .ox4-cap span::before{content:"\2713 ";color:#ed8337;font-weight:700}
 @media(max-width:800px){
 .pcs-growth .ox4-v{min-height:240px}
 }
 .pcs-growth #problem .opsw{margin:0 0 34px}
 .pcs-growth .pv{font-family:Poppins,sans-serif;text-align:left;color:#0b1c2c;--ring:#fff}
 .pcs-growth .pv-vs{flex:none;width:62px;height:62px;border-radius:50%;background:#ed8337;color:#fff;font:800 19px Poppins,sans-serif;display:grid;place-items:center;box-shadow:0 0 0 7px var(--ring),0 12px 26px rgba(237,131,55,.4)}
 .pcs-growth .pv-tag{display:inline-block;border-radius:99px;font:600 13px Poppins,sans-serif;padding:3px 12px;white-space:nowrap;background:#fff3ea;color:#b85a12;border:1px solid #f8d9bf}
 .pcs-growth .pv ul{list-style:none;margin:0;padding:0}
 .pcs-growth .pv li.x{display:flex;gap:12px;align-items:flex-start;line-height:1.45}
 .pcs-growth .pv li.x::before{content:"\2715";flex:none;width:28px;height:28px;border-radius:50%;background:#fde4ea;color:#e11d48;display:grid;place-items:center;font-size:13px;margin-top:-2px}
 .pcs-growth .pv1{--ring:#f4f8fb;background:#f4f8fb;border-radius:26px;padding:22px;display:grid;grid-template-columns:1fr 150px 1fr;gap:12px;align-items:stretch}
 .pcs-growth .pv1>div{background:#fff;border-radius:16px;padding:18px 20px;font-size:17px;line-height:1.45;display:flex;align-items:center;gap:10px}
 .pcs-growth .pv1 .h{background:#004168;color:#fff;font:700 19px Poppins,sans-serif}
 .pcs-growth .pv1 .h.b{background:#ed8337}
 .pcs-growth .pv1 .v{background:transparent;justify-content:center;padding:0}
 .pcs-growth .pv1 .l{background:#e6f0f6;color:#004168;font:700 15px Poppins,sans-serif;justify-content:center;text-align:center;flex-direction:column;gap:2px}
 .pcs-growth .pv1 .l i{font-style:normal;font-size:22px}
 .pcs-growth .pv1 .c::before{content:"\2715";flex:none;width:28px;height:28px;border-radius:50%;background:#fde4ea;color:#e11d48;display:grid;place-items:center;font-size:13px}
 @media(max-width:860px){
 .pcs-growth .pv1{grid-template-columns:1fr}
 .pcs-growth .pv1 .l{flex-direction:row;justify-content:flex-start;background:#004168;color:#fff;border-radius:10px;padding:8px 14px}
 .pcs-growth .pv1 .v{padding:6px 0}
 .pcs-growth .pv1 .c{margin-top:-6px}
 }
 @media(max-width:860px){
 .pcs-growth .pv1 .h,.pcs-growth .pv1 .v{display:none}
 .pcs-growth .pv1 .c{flex-wrap:wrap}
 .pcs-growth .pv1 .c::after{content:attr(data-t);order:-2;flex-basis:100%;font:700 12px Poppins,sans-serif;text-transform:uppercase;letter-spacing:.05em;color:#5b7385}
 .pcs-growth .pv1 .c::before{display:none}
 .pcs-growth .pv1>div:nth-child(5){order:1}
 .pcs-growth .pv1>div:nth-child(4){order:2}
 .pcs-growth .pv1>div:nth-child(6){order:3}
 .pcs-growth .pv1>div:nth-child(8){order:11}
 .pcs-growth .pv1>div:nth-child(7){order:12}
 .pcs-growth .pv1>div:nth-child(9){order:13}
 .pcs-growth .pv1>div:nth-child(11){order:21}
 .pcs-growth .pv1>div:nth-child(10){order:22}
 .pcs-growth .pv1>div:nth-child(12){order:23}
 .pcs-growth .pv1{display:flex;flex-direction:column}
 }
 .pcs-growth section#offers{position:relative;overflow:hidden;background:radial-gradient(820px 420px at 88% -8%,rgba(237,131,55,.38),transparent 62%),radial-gradient(720px 420px at 4% 108%,rgba(52,168,224,.30),transparent 62%),linear-gradient(160deg,#00507f 0%,#004168 45%,#00263c 100%)}
 .pcs-growth section#offers::before{content:"";position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(rgba(255,255,255,.13) 1.5px,transparent 1.7px);background-size:28px 28px;-webkit-mask-image:linear-gradient(180deg,#000 0%,transparent 70%);mask-image:linear-gradient(180deg,#000 0%,transparent 70%)}
 .pcs-growth section#offers::after{content:"";position:absolute;width:420px;height:420px;right:-140px;bottom:-170px;border-radius:50%;border:60px solid rgba(237,131,55,.14);pointer-events:none}
 .pcs-growth section#offers .w{position:relative;z-index:1}
 .pcs-growth section#offers h2{color:#fff}
 .pcs-growth section#offers .ot{color:#ffb98a}
 .pcs-growth section#offers .ox3-t button{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.22);border-bottom:4px solid transparent;backdrop-filter:blur(4px)}
 .pcs-growth section#offers .ox3-t button:hover{background:rgba(255,255,255,.18)}
 .pcs-growth section#offers .ox3-t button[aria-selected=true]{background:#fff;color:#004168;border-color:#fff;border-bottom-color:#ed8337;box-shadow:0 10px 24px rgba(0,20,35,.3)}
 .pcs-growth section#offers .ox3-p{box-shadow:0 30px 60px rgba(0,20,35,.38)}
 .pcs-growth footer.ft{position:relative;background:radial-gradient(640px 300px at 95% 0%,rgba(237,131,55,.22),transparent 65%),linear-gradient(160deg,#004168 0%,#00263c 100%);border-top:0}
 .pcs-growth footer.ft .lg{display:inline-flex;align-items:center;gap:10px;color:#fff;font-weight:700}
 .pcs-growth footer.ft .lg i{background:#ed8337;color:#fff}
 .pcs-growth footer.ft h5{color:#fff;position:relative;padding-bottom:10px;margin-bottom:18px}
 .pcs-growth footer.ft h5::after{content:"";position:absolute;left:0;bottom:0;width:28px;height:3px;border-radius:3px;background:#ed8337}
 .pcs-growth footer.ft a{color:#c4d8e6}
 .pcs-growth footer.ft a:hover{color:#ffb98a}
 .pcs-growth footer.ft p,.pcs-growth footer.ft .bt,.pcs-growth footer.ft .bt span{color:#c4d8e6}
 .pcs-growth footer.ft .bt{border-top-color:rgba(255,255,255,.18)}
 .pcs-growth header.hd{background:#fff}
 .pcs-growth header.hd nav a,.pcs-growth header.hd nav a:hover{color:#000}
 .pcs-growth header.hd nav a:hover{color:#ed8337}
 .pcs-growth .lg img{display:block;height:46px;width:auto;max-width:220px;object-fit:contain}
 .pcs-growth .burger{display:none;background:none;border:0;color:#000;font-size:26px;width:44px;height:44px;cursor:pointer;flex:none}
 .pcs-growth .hg>*,.pcs-growth .is-g>*,.pcs-growth .hiw>*,.pcs-growth .c4>*,.pcs-growth .fq2g>*,.pcs-growth .ox3-p>*{min-width:0}
 .pcs-growth img{max-width:100%}
 @media(max-width:900px){
 .pcs-growth header.hd .w{gap:10px}
 .pcs-growth header.hd .lg{margin-right:auto;min-width:0}
 .pcs-growth header.hd .burger{display:block}
 .pcs-growth header.hd nav{display:none;position:absolute;left:0;right:0;top:100%;flex-direction:column;gap:0;background:#fff;padding:4px 24px 12px;box-shadow:0 14px 24px rgba(0,0,0,.12)}
 .pcs-growth header.hd nav.open{display:flex}
 .pcs-growth header.hd nav a{padding:12px 0}
 .pcs-growth .hg{grid-template-columns:minmax(0,1fr)}
 .pcs-growth .vw{width:560px;max-width:none;margin:0 auto;transform:none}
 .pcs-growth .is-g{grid-template-columns:minmax(0,1fr)}
 .pcs-growth section{padding-top:56px;padding-bottom:56px}
 }
 @media(max-width:600px){
 .pcs-growth .w{padding-left:16px;padding-right:16px}
 .pcs-growth .vw{zoom:.62;margin-bottom:0}
 .pcs-growth .is-v svg{min-width:0!important}
 .pcs-growth .lg img{height:36px;max-width:150px}
 .pcs-growth header.hd .btn{padding:10px 12px;font-size:13px}
 .pcs-growth .btn{max-width:100%}
 .pcs-growth a.btn.v,.pcs-growth .pg-row .btn{width:100%;justify-content:center;text-align:center;padding:16px 18px}
 .pcs-growth .c4{padding:28px 16px}
 .pcs-growth .fc4{padding:22px 16px}
 }
 @media(max-width:420px){.pcs-growth .vw{zoom:.54}}
 @media(max-width:359px){.pcs-growth .vw{zoom:.47}.pcs-growth header.hd .btn{display:none}.pcs-growth .ox3-t{grid-template-columns:1fr}}
 .pcs-growth .tm{padding:70px 0px 0px;}
 .pcs-growth .tm figure{margin:0}
 .pcs-growth .tm-st{color:#ed8337;letter-spacing:3px;font-size:18px;margin-top:12px}
 .pcs-growth .tm-who{display:flex;align-items:center;gap:12px;text-align:left}
 .pcs-growth .tm-who i{flex:none;width:46px;height:46px;border-radius:50%;background:#004168;color:#fff;display:grid;place-items:center;font-style:normal;font-weight:700}
 .pcs-growth .tm-who b{display:block;color:#004168;font-size:15px}
 .pcs-growth .tm-who span{color:#5b7385;font-size:13px}
 .pcs-growth .tm blockquote{margin:14px 0 22px;font-size:15px;line-height:1.7;color:#42586a;    border: none;}
 .pcs-growth .tm-c{background:#fff;border:1px solid #dbe5ec;border-radius:20px;padding:28px;text-align:left;display:flex;flex-direction:column}
 .pcs-growth .tm-c .tm-st{margin-top:0}
 .pcs-growth .tm-c .tm-who{margin-top:auto}
 .pcs-growth .tm-mq{overflow:hidden;margin-bottom:56px}
 .pcs-growth .tm-tr{display:flex;width:max-content;animation:tmx 30s linear infinite}
 .pcs-growth .tm-tr .tm-c{width:425px;margin:0 22px 0 0;flex:none}
 .pcs-growth .tm-dup{display:flex}
 .pcs-growth .tm-mq:hover .tm-tr{animation-play-state:paused}
 @keyframes tmx{to{transform:translateX(-50%)}}
 @media(prefers-reduced-motion:reduce){
 .pcs-growth .tm-tr{animation:none}
 .pcs-growth .tm-mq{overflow-x:auto}
 .pcs-growth .tm-dup{display:none}
 }
 .pcs-growth .pfo{padding:70px 0;background:#fff}
 .pcs-growth .pfo .w{display:block;height:auto;min-width:0;max-width:1240px;width:100%;margin:0 auto;padding:0 24px}
 .pcs-growth .pfx{max-width:100%;overflow-x:clip}
 .pcs-growth .pf-tabs{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-bottom:34px}
 .pcs-growth .pf-tabs button{border:2px solid #dbe5ec;background:#fff;color:#004168;border-radius:99px;padding:12px 22px;font-weight:700;font-size:15px;cursor:pointer;transition:.2s}
 .pcs-growth .pf-tabs button.on{background:#ed8337;border-color:#ed8337;color:#fff}
 .pcs-growth .pf-tabs button:hover:not(.on){border-color:#ed8337}
 .pcs-growth .pi{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:18px;overflow:hidden;color:#004168;text-align:center;padding:14px;animation:pfin .45s both}
 @keyframes pfin{from{opacity:0;transform:translateY(10px)}}
 .pcs-growth .pimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1}
 .pcs-growth .pf-car{display:flex;gap:18px;max-width:100%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
 .pcs-growth .pf-car::-webkit-scrollbar{display:none}
 .pcs-growth .pf-car .pi{flex:0 0 700px;height:400px;scroll-snap-align:start}
 .pcs-growth .pf-nav{display:flex;justify-content:center;gap:12px;margin-top:26px}
 .pcs-growth .pf-nav button{width:48px;height:48px;border-radius:50%;border:2px solid #ed8337;background:#fff;color:#b85a12;font-size:20px;cursor:pointer}
 .pcs-growth .pf-nav button:hover{background:#ed8337;color:#fff}
 @media(max-width:860px){
 .pcs-growth .pf-car .pi{flex-basis:85%;height:420px}
 }
 @media(max-width:520px){
 .pcs-growth .pf-car .pi{flex-basis:80%}
 }
 @media(prefers-reduced-motion:reduce){
 .pcs-growth .pi{animation:none}
 }
 .pcs-growth section#how.hw2{position:relative;overflow:hidden;background:linear-gradient(180deg,#f4f8fb 0%,#e8f1f7 100%)}
 .pcs-growth section#how.hw2::before{content:"";position:absolute;left:-120px;top:-120px;width:340px;height:340px;border-radius:50%;background:rgba(237,131,55,.10);filter:blur(70px);pointer-events:none}
 .pcs-growth section#how.hw2 .w{position:relative;z-index:1}
 .pcs-growth section#how.hw2 .hiw-i{border-left-color:#cfdde8}
 .pcs-growth section#how.hw2 .hiw-i.on{border-left-color:#ed8337}
 .pcs-growth .pv1 .l .pic{width:35px;height:35px;object-fit:contain;display:block}
 .pcs-growth .pv1 .h .hic{width:30px;height:30px;object-fit:contain;display:block;flex:none}
 .pcs-growth .hiw-ic img{width:26px;height:26px;object-fit:contain;display:block;transition:filter .3s}
 .pcs-growth .hiw-i.on .hiw-ic img{filter:brightness(0) invert(1)}
 .pcs-growth .is-ic img{width:26px;height:26px;object-fit:contain;display:block}
 /* ── HERO BANNER (left text, right image) ── */
 .pcs-growth .pg-hero{padding:70px 0;background:var(--navy);min-height:0}
 .pcs-growth .pg-hero .hg{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:48px;align-items:center}
 .pcs-growth .hero-img{display:block;width:100%;height:auto;max-height:480px;object-fit:cover;border-radius:24px;}
 @media(max-width:900px){
 .pcs-growth .pg-hero{padding:48px 0}
 .pcs-growth .pg-hero .hg{grid-template-columns:minmax(0,1fr);gap:32px}
 .pcs-growth .hero-img{max-width:560px;margin:0 auto}
 }
 .pcs-growth .hiw-vp{--ih:128px;position:relative;height:calc(var(--ih)*3);overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 16%,#000 84%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 16%,#000 84%,transparent 100%)}
 .pcs-growth .hiw-vp .hiw-l{transition:transform .6s cubic-bezier(.22,.61,.36,1);will-change:transform}
 .pcs-growth .hiw-vp .hiw-l.jump{transition:none}
 .pcs-growth .hiw-vp .hiw-i{height:var(--ih);display:flex;align-items:center;overflow:hidden}
 .pcs-growth .hiw-vp .hiw-i button{padding:0}
 @media(max-width:600px){
 .pcs-growth .hiw-vp{--ih:146px}
 }
 @media(prefers-reduced-motion:reduce){
 .pcs-growth .hiw-vp .hiw-l{transition:none}
 }
 .pcs-growth .pf-vp{overflow:hidden;max-width:100%;touch-action:pan-y;user-select:none}
 .pcs-growth .pf-trk{display:flex;gap:18px;will-change:transform}
 .pcs-growth .pf-trk .pi{flex:0 0 700px;height:400px;animation:none}
 @media(max-width:860px){
 .pcs-growth .pf-trk .pi{flex-basis:85%;height:420px}
 }
 @media(max-width:520px){
 .pcs-growth .pf-trk .pi{flex-basis:80%}
 }
 @media(prefers-reduced-motion:reduce){
 .pcs-growth .pf-trk{transition:none!important}
 }

  /* ── Client logos ── */
 .pcs-growth .cl{background:#f4f8fb;text-align:center}
 .pcs-growth .cl .s{margin:20px auto 50px;color:var(--mu)}
 .pcs-growth .cl-grid{max-width:1200px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:center;gap:16px}
 .pcs-growth .cl-cell{box-sizing:border-box;width:calc((100% - 80px) / 5);background:#fff;border:2px solid #e9edf4;border-radius:14px;height:92px;display:flex;align-items:center;justify-content:center;padding:14px 18px;transition:border-color .3s,box-shadow .3s,transform .3s}
 .pcs-growth .cl-cell:hover{border-color:rgba(237,131,55,.3);box-shadow:0 10px 26px rgba(237,131,55,.15);transform:translateY(-3px)}
 .pcs-growth .cl-cell img{max-width:100%;max-height:100%;object-fit:contain;transition:transform .35s,filter .35s}
 .pcs-growth .cl-cell:hover img{transform:scale(1.12);filter:grayscale(0)}
 @media(max-width:1000px){.pcs-growth .cl-cell{width:calc((100% - 48px) / 4)}}
 @media(max-width:640px){
 .pcs-growth .cl-grid{gap:10px}
 .pcs-growth .cl-cell{width:calc((100% - 20px) / 3);height:70px;padding:8px 10px;border-radius:10px}
 }
 @media(prefers-reduced-motion:reduce){
 .pcs-growth .cl-cell,.pcs-growth .cl-cell img{transition:none}
 }
 .pcs-growth .tm-who{display:flex;align-items:center;text-align:left;border-top:1px solid #e6eef3;padding-top:16px}
 .pcs-growth .tm-who>div{min-width:0}
 .pcs-growth .tm-who b{display:block;color:#004168;font-size:16px}
 .pcs-growth .tm-who span{display:block;color:#5b7385;font-size:13px}
 .pcs-growth .tm-logo{flex:none;height:32px;max-width:90px;object-fit:contain;display:block}
 .package-para {text-align: center; font-size: 16px; line-height: 1.6; margin: 24px 70px 30px; color: #fff;}
 @media(max-width:700px){
 .package-para{margin:16px 0 32px}
 }

 /* ── PORTFOLIO: full image visible (no crop) ── */
 .pcs-growth .pimg{object-fit:contain}
 .pcs-growth .pf-trk .pi{background:transparent!important}
 /* ── TABLET + MOBILE FIXES ── */
 @media(max-width:860px){
 /* portfolio: exactly one slide at a time (change aspect-ratio if your images are wider/taller) */
 .pcs-growth .pf-trk{align-items:flex-start}
 .pcs-growth .pf-trk .pi{flex:0 0 100%;height:auto;padding:0;border-radius:14px;overflow:hidden;display:block}
 .pcs-growth .pf-trk .pimg{position:static;display:block;width:100%;height:auto;border-radius:14px;box-shadow:0 8px 24px rgba(0,65,104,.14)}
 /* how it works: static list, nothing is clipped; active step still highlights */
 .pcs-growth .hiw-v{height:240px;max-width:100%}
 .pcs-growth .hiw-vp{height:auto;overflow:visible;-webkit-mask-image:none;mask-image:none}
 .pcs-growth .hiw-vp .hiw-l{transform:none!important;transition:none}
 .pcs-growth .hiw-vp .hiw-i[aria-hidden="true"]{display:none}
 .pcs-growth .hiw-vp .hiw-i{height:auto;display:block;overflow:visible}
 .pcs-growth .hiw-vp .hiw-i button{padding:14px 0}
 .pcs-growth .hiw-tx span{max-width:none}
 }
 @media(max-width:600px){
 /* smaller buttons */
 .pcs-growth .btn,.pcs-growth a.btn,.pcs-growth a.btn.v,.pcs-growth .pg-row .btn,.pcs-growth .fc4 .btn,.pcs-growth .cta form .btn{padding:11px 16px!important;font-size:14px!important;gap:8px;border-radius:10px}
 .pcs-growth .fc4 .nv .btn.g{padding:11px 16px!important}
 .pcs-growth .hd .btn,.pcs-growth header.hd .btn{padding:8px 12px!important;font-size:13px!important}
 .pcs-growth .ox-btn{display:block;text-align:center;padding:10px 16px;font-size:14px;border-radius:10px}
 /* offers section: smaller content */
 .pcs-growth section#offers h2{font-size:22px!important}
 .pcs-growth .package-para{font-size:14px!important;margin:12px 0 24px;line-height:1.55}
 .pcs-growth .ox3-p{padding:16px;gap:20px;border-radius:18px}
 .pcs-growth .ox3-p h3{font-size:19px}
 .pcs-growth .ox3-p p{font-size:14px!important;margin:6px 0 10px}
 .pcs-growth .ox3-p ul{margin:10px 0}
 .pcs-growth .ox3-p li{font-size:13.5px!important;padding:7px 0}
 .pcs-growth .ox-pr{font-size:18px;margin-bottom:14px}
 .pcs-growth .ox3-v,.pcs-growth .ox4-v{min-height:200px}
 .pcs-growth .ox3-t button{padding:11px 8px;font-size:13px}
 .pcs-growth .pf-tabs{gap:8px;margin-bottom:22px}
 .pcs-growth .pf-tabs button{padding:8px 14px;font-size:13px}
 .pcs-growth .pf-nav button{width:40px;height:40px;font-size:16px}
 /* orange small headings ("Pick the right package" etc.) */
 .pcs-growth section .ot{font-size:12px;letter-spacing:.07em;gap:8px}
 .pcs-growth section .ot::before,.pcs-growth section .ot::after{flex-basis:18px}
 /* how it works */
 .pcs-growth .hiw-i{padding-left:16px}
 .pcs-growth .hiw-ic{width:40px;height:40px;border-radius:12px}
 .pcs-growth .hiw-ic img{width:22px;height:22px}
 .pcs-growth .hiw-tx b{font-size:16px}
 .pcs-growth .hiw-tx>span{font-size:14px!important}
 }

 /* ── HERO POINTS: 2 x 2 on every screen size (final override) ── */
 .pcs-growth .pg-hero .dots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 28px;margin-top:28px;max-width:640px}
 .pcs-growth .pg-hero .dots span{display:flex;align-items:flex-start;gap:10px;min-width:0;font-size:16px;line-height:1.4;overflow-wrap:anywhere}
 .pcs-growth .pg-hero .dots span::before{content:"";flex:none;width:8px;height:8px;margin:.5em 0 0;border-radius:50%;background:var(--org)}
 @media(max-width:900px){
 .pcs-growth .pg-hero .dots{max-width:none}
 }
 @media(max-width:600px){
 .pcs-growth .pg-hero .dots{grid-template-columns:1fr;gap:10px;margin-top:22px}
 .pcs-growth .pg-hero .dots span{font-size:14px;gap:8px}
 .pcs-growth .pg-hero .dots span::before{width:7px;height:7px}
 }
 @media(max-width:359px){
 .pcs-growth .pg-hero .dots{gap:10px 10px}
 .pcs-growth .pg-hero .dots span{font-size:13px}
 }
 /* ── Christmas offer bar ── */
 .pcs-growth .xo{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 20px;padding:20px 16px;background:linear-gradient(90deg,#b42a2e,#c63b36 50%,#a9333b);color:#fff;font-size:18px;line-height:1.4;text-align:center}
 .pcs-growth .xo b{font-weight:700}
 .pcs-growth .xo a.xo-link{color:#ffd54a;font-weight:700;text-decoration:none;border-bottom:2px dashed #ffd54a}
 .pcs-growth .xo a.xo-link:hover{color:#fff;border-bottom-color:#fff}
 @media(max-width:600px){
 .pcs-growth .xo{font-size:13px;gap:6px 12px;padding:10px 12px}
 .pcs-growth .xo-snow{display:none}
 }
 /* ── Christmas pill with Santa ── */
 .pcs-growth .xs{position:relative;max-width:890px;margin:0 auto 65px;padding:0 0 0 24px}
 .pcs-growth .xs>span{display:flex;align-items:center;justify-content:center;min-height:62px;padding:12px 28px 12px 76px;background:#e00006;border:2px solid #d9d9d9;border-radius:99px;color:#fff;font-size:16px;font-weight:600;line-height:1.4;text-align:center;box-shadow:0 8px 20px rgba(0,0,0,.25)}
 .pcs-growth .xs .xs-santa{position:absolute;left:0;top:50%;width:90px;height:100px;object-fit:contain;transform:translateY(-50%);filter:drop-shadow(0 3px 4px rgba(0,0,0,.3))}
 @media(max-width:600px){
 .pcs-growth .xs{margin-bottom:28px;padding-left:14px}
 .pcs-growth .xs>span{font-size:13px;padding:10px 16px 10px 56px;min-height:56px}
 .pcs-growth .xs .xs-santa{width:64px;height:72px}
 }
 /* ── Santa on active package tab ── */
 .pcs-growth section#offers .ox3-t button{position:relative}
 .pcs-growth .ox3-t .tab-santa{position:absolute;top:-26px;right:-14px;width:52px;height:56px;object-fit:contain;transform:rotate(10deg);pointer-events:none;z-index:2}
 @media(max-width:600px){
 .pcs-growth .ox3-t .tab-santa{top:-18px;right:-8px;width:36px;height:40px}
 }
 /* ── Verified badge at end of testimonial card ── */
 .pcs-growth .tm-who .tm-badge{flex:none;width:30px;height:30px;margin-left:auto;object-fit:contain;display:block}
 /* ── Christmas snow ── */
 .pcs-growth .xo{position:relative;overflow:hidden}
 .pcs-growth .snow{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:3}
 .pcs-growth .snow i{position:absolute;top:0;width:0;height:100%;font-style:normal;animation:snowfall linear infinite}
 .pcs-growth .snow b{position:absolute;top:-20px;font-weight:400;line-height:1;color:#fff}
 @keyframes snowfall{from{transform:translate(0,0)}50%{transform:translate(18px,calc(50% + 10px))}to{transform:translate(0,calc(100% + 20px))}}
 @media(prefers-reduced-motion:reduce){
 .pcs-growth .snow{display:none}
 }
 /* ── Christmas: tablet + mobile ── */
 @media(max-width:600px){
 .pcs-growth .xo{gap:4px 10px;padding:8px 12px;font-size:12.5px}
 .pcs-growth .xo>span[aria-hidden="true"]{display:none}
 .pcs-growth .snow i:nth-child(even){display:none}
 .pcs-growth .snow b{zoom:.75}
 .pcs-growth .xs{margin:0 auto 26px;padding-left:12px}
 .pcs-growth .xs>span{padding:10px 14px 10px 56px;border-radius:22px;font-size:12.5px}
 .pcs-growth .ox3-t{gap:16px 12px}
 }
 /* ── New content styles ── */
 .pcs-growth .ox3-p .ox-for{margin:6px 0;color:#b85a12;font-weight:600}
 .pcs-growth .ox-pr s{color:#8aa3b4;font-weight:500;margin-right:4px}
 .pcs-growth .pk-help{margin-top:28px;text-align:center;color:#fff}
 .pcs-growth .pk-help p{margin:0 0 16px}
 .pcs-growth .au-h{font-size:19px;font-weight:700;margin:24px 0 0;color:#fff}
 .pcs-growth .au-h+ul{margin-top:8px}
 /* ── round snow balls ── */
 .pcs-growth .snow b.dot{display:block;border-radius:50%;background:#fff;box-shadow:0 0 6px rgba(255,255,255,.8)}
`}</style>
);

// ── Four Offers ──
// [icon, title, description, points, price, button]
const OFFERS = [
    ["🚀", "Business Launch Kit", "Website and branding essentials to establish your business online.",
        ["Logo, business card design & brochure", "Custom website development (Upto 7 Pages)", "Mobile-friendly, SEO-ready website", "Local SEO & Google Business Profile setup"],
        "₹15,000 onwards", "Launch My Business"],
    ["🎯", "Lead Generation System", "Performance-focused digital marketing to attract potential customers and generate qualified enquiries.",
        ["Google & Meta Ads management", "SEO, AEO & GEO optimisation", "Local SEO & Google Business Profile optimisation", "Campaign tracking & monthly performance reports"],
        "Starts from ₹5,000", "Get My Lead Generation Plan"],
    ["🛒", "Sell Online Launch", "End-to-end e-commerce solutions to help product sellers establish and grow their online sales.",
        ["E-commerce website development", "Marketplace onboarding & product listing", "Product page optimisation & advertising setup", "Amazon Ads setup and monitoring", "Marketplace management support"],
        "Starts from ₹15,000 onwards", "Start Selling Online"],
    ["✎", "Brand Upgrade", "Refresh your brand identity and create a professional digital presence that builds customer confidence.",
        ["Logo refinement & graphic design", "Brand colours, typography & brand guidelines", "Website redesign & modernisation", "Landing page design", "Social media profile & creative design"],
        "Custom Quote After Audit", "Upgrade My Brand"],
];

// "Best for" line for each package (same order as OFFERS)
const BEST_FOR = [
    "For startups and businesses building their online presence.",
    "For businesses looking to attract customers and generate enquiries.",
    "For product sellers, retailers and D2C brands.",
    "For established businesses looking to refresh their brand identity.",
];

// Four Offers images (path inga maathalam)
const OFFER_IMAGES = [
    { src: "/img/landing-page/package/four-offer-1.webp", alt: "Owner opening a new business with laptop and visiting cards", tags: ["Logo & brand", "Website", "Google profile"] },
    { src: "/img/landing-page/package/four-offer-2.webp", alt: "Customer enquiring on phone about a business", tags: ["Google & Meta Ads", "Lead Generation", "Monthly Reports"] },
    { src: "/img/landing-page/package/four-offer-3.webp", alt: "Seller packing products for online orders", tags: ["Amazon", "Flipkart", "Meesho"] },
    { src: "/img/landing-page/package/four-offers-4.webp", alt: "Designer refreshing a brand with colour swatches", tags: ["New logo", "Colours & fonts", "Social profiles"] },
];

function OfferImage({ index }) {
    const m = OFFER_IMAGES[index];
    const [failed, setFailed] = useState(false);
    return (
        <div className={"ox4-v" + (failed ? " noimg" : "")}>
            {!failed && <img src={m.src} alt={m.alt} decoding="async" onError={() => setFailed(true)} />}
            <div className="ox4-cap">{m.tags.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
    );
}

function FourOffers() {
    const [active, setActive] = useState(1);
    const [, title, desc, points, price, button] = OFFERS[active];
    return (
        <div className="op">
            <div className="ox3 ox4">
                <div className="ox3-t" role="tablist">
                    {OFFERS.map((o, i) => (
                        <button key={o[1]} type="button" role="tab" aria-selected={i === active} onClick={() => setActive(i)}>{o[1]}{i === active && Date.now() <= OFFER_END.getTime() && <img className="tab-santa" src={SANTA_IMG} alt="" onError={(e) => { e.currentTarget.style.display = "none"; }} />}</button>
                    ))}
                </div>
                <div className="ox3-p" role="tabpanel">
                    <div>
                        <h3>{title}</h3>
                        <p className="ox-for">{BEST_FOR[active]}</p>
                        <p>{desc}</p>
                        <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
                        <div className="ox-pr">
                            {active === 0 && Date.now() <= OFFER_END.getTime()
                                ? <>Price: <s>₹15,000</s> ₹7,500 onwards</>
                                : <>Price: {price}</>}
                        </div>
                        <a className="ox-btn" href="#audit">{button}</a>
                    </div>
                    <OfferImage key={active} index={active} />
                </div>
            </div>
        </div>
    );
}

// ── Portfolio (swipe / drag + auto slide, infinite loop) ──
// Business Launch Kit images are from your page. The other three packages follow the same naming
// (lead-generation-system-1.webp ...). Change names/paths here if your files are named differently.
const IMG_BASE = "/img/landing-page/package/";
const PORTFOLIO = [
    { n: "Business Launch Kit", hue: 210, slug: "business-launch-kit", c: ["Logo design", "Website", "Google profile", "Basic SEO report", "Brand identity"] },
    { n: "Lead Generation System", hue: 24, slug: "lead-generation-system", c: ["Google ads", "Meta ads", "WhatsApp leads", "Landing page", "Monthly report"] },
    { n: "Sell Online Launch", hue: 155, slug: "sell-online-launch", c: ["Amazon listing", "Flipkart listing", "Meesho store", "Product photos", "A+ content"] },
    { n: "Brand Upgrade", hue: 18, slug: "brand-upgrade", c: ["New logo", "Colours and fonts", "Social posts", "Packaging", "Signboard"] },
];
const SLIDE_MS = 3000; // auto slide gap (milliseconds)
const SETS = 4;        // the slides are repeated 4 times so the loop never runs out

function PortfolioPhoto({ p, i }) {
    const [failed, setFailed] = useState(false);
    if (failed) return null; // gradient background dhaan theriyum
    return <img className="pimg" src={`${IMG_BASE}${PORTFOLIO[p].slug}-${i + 1}.webp`} alt={PORTFOLIO[p].c[i]} decoding="async" draggable={false} onError={() => setFailed(true)} />;
}

function PortfolioCarousel() {
    const [cur, setCur] = useState(0);
    const [slides, setSlides] = useState(null); // indexes of images that really exist
    const [idx, setIdx] = useState(0);
    const [anim, setAnim] = useState(false);
    const [drag, setDrag] = useState(0);
    const [step, setStep] = useState(0);
    const trkRef = useRef(null);
    const pausedRef = useRef(false);
    const startX = useRef(null);
    const dragRef = useRef(0);

    // check which images exist for the selected package
    useEffect(() => {
        let alive = true;
        setSlides(null);
        Promise.all(
            PORTFOLIO[cur].c.map((_, i) => new Promise((res) => {
                const im = new Image();
                im.onload = () => res(i);
                im.onerror = () => res(-1);
                im.src = `${IMG_BASE}${PORTFOLIO[cur].slug}-${i + 1}.webp`;
            }))
        ).then((r) => { if (alive) setSlides(r.filter((x) => x >= 0)); });
        return () => { alive = false; };
    }, [cur]);

    const list = slides || [];
    const count = list.length;

    // measure one slide step, start on the 2nd set
    useEffect(() => {
        if (!count) return;
        const measure = () => {
            const t = trkRef.current;
            if (t && t.children.length > 1) setStep(t.children[1].offsetLeft - t.children[0].offsetLeft);
        };
        measure();
        setAnim(false);
        setIdx(count);
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, [cur, count]);

    // auto slide
    useEffect(() => {
        if (!count || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const t = setInterval(() => {
            if (!pausedRef.current) { setAnim(true); setIdx((i) => i + 1); }
        }, SLIDE_MS);
        return () => clearInterval(t);
    }, [cur, count]);

    // infinite loop
    useEffect(() => {
        if (!count) return;
        if (idx >= count && idx < 2 * count) return;
        const t = setTimeout(() => {
            setAnim(false);
            setIdx((i) => (i >= 2 * count ? i - count : i < count ? i + count : i));
        }, anim ? 520 : 0);
        return () => clearTimeout(t);
    }, [idx, count, anim]);

    const go = (d) => { setAnim(true); setIdx((i) => i + d); };

    const down = (e) => {
        startX.current = e.clientX;
        dragRef.current = 0;
        pausedRef.current = true;
        setAnim(false);
        if (e.currentTarget.setPointerCapture) { try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } }
    };
    const move = (e) => {
        if (startX.current === null) return;
        dragRef.current = e.clientX - startX.current;
        setDrag(dragRef.current);
    };
    const up = () => {
        if (startX.current === null) return;
        const dx = dragRef.current;
        startX.current = null;
        dragRef.current = 0;
        setDrag(0);
        setAnim(true);
        if (step && Math.abs(dx) > step * 0.2) setIdx((i) => i + (dx < 0 ? 1 : -1));
        pausedRef.current = false;
    };

    return (
        <div className="pfx" onMouseEnter={() => { pausedRef.current = true; }} onMouseLeave={() => { if (startX.current === null) pausedRef.current = false; }} onFocus={() => { pausedRef.current = true; }} onBlur={() => { pausedRef.current = false; }}>
            <div className="pf-tabs" role="tablist">
                {PORTFOLIO.map((k, i) => (
                    <button key={k.n} type="button" role="tab" aria-selected={i === cur} className={i === cur ? "on" : ""} onClick={() => setCur(i)}>{k.n}</button>
                ))}
            </div>
            <div>
                <div className="pf-vp" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
                    <div className="pf-trk" ref={trkRef} key={cur}
                        style={{ transform: `translateX(${-idx * step + drag}px)`, transition: anim && !drag ? "transform .5s ease" : "none" }}>
                        {Array.from({ length: SETS }).map((_, set) => list.map((i) => {
                            const h = (PORTFOLIO[cur].hue + i * 37) % 360;
                            return (
                                <div className="pi" key={set + "-" + i} aria-hidden={set === 1 ? undefined : "true"}
                                    style={{ background: `linear-gradient(135deg,hsl(${h},55%,88%),hsl(${(h + 40) % 360},60%,78%))` }}>
                                    <PortfolioPhoto p={cur} i={i} />
                                </div>
                            );
                        }))}
                    </div>
                </div>
                {count > 1 && (
                    <div className="pf-nav">
                        <button type="button" aria-label="Previous" onClick={() => go(-1)}>←</button>
                        <button type="button" aria-label="Next" onClick={() => go(1)}>→</button>
                    </div>
                )}
            </div>
        </div>
    );
}

// ── How it works (steps scroll in a loop) ──
const STEPS = [
    ["01. Share Your Details", "Fill out our short enquiry form or connect with us on WhatsApp. Tell us about your business and requirements.", "/img/landing-page/package/icon/icon-step-1.webp"],
    ["02. Get Your Free Digital Marketing Audit", "We review your website, SEO, advertising and Google Business Profile to identify opportunities for improvement.", "/img/landing-page/package/icon/icon-step-2.webp"],
    ["03. Pick Your Growth Package", "Based on your business needs, choose the right solution: Business Launch Kit, Lead Generation System, Sell Online Launch or Brand Upgrade.", "/img/landing-page/package/icon/icon-step-3.webp"],
    ["04. Launch and Grow", "We promote your business through websites, SEO, paid ads and marketplace marketing, with regular performance reports.", "/img/landing-page/package/icon/icon-step-4.webp"],
];

function HowSteps() {
    const n = STEPS.length;
    const [cur, setCur] = useState(n);       // we always live in the middle copy of 3 repeated sets
    const [jump, setJump] = useState(false); // true = move without animation (silent reset)
    const [hold, setHold] = useState(false); // true while the mouse is over the list

    // auto scroll one step up every 3s
    useEffect(() => {
        if (hold || window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
        const t = setInterval(() => setCur((c) => c + 1), 3000);
        return () => clearInterval(t);
    }, [hold]);

    // infinite loop: after reaching the 3rd set, silently jump back by one set
    useEffect(() => {
        if (cur < 2 * n) return;
        const t = setTimeout(() => { setJump(true); setCur((c) => c - n); }, 650);
        return () => clearTimeout(t);
    }, [cur, n]);

    useEffect(() => {
        if (!jump) return;
        const r = requestAnimationFrame(() => requestAnimationFrame(() => setJump(false)));
        return () => cancelAnimationFrame(r);
    }, [jump]);

    return (
        <div className="hiw-vp" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
            <ol className={"hiw-l" + (jump ? " jump" : "")} style={{ transform: `translateY(calc(var(--ih) * ${1 - cur}))` }}>
                {[0, 1, 2].map((set) => STEPS.map(([title, text, iconSrc], i) => {
                    const k = set * n + i;
                    const primary = set === 1;
                    return (
                        <li className={"hiw-i" + (k === cur ? " on" : "")} key={k} aria-hidden={primary ? undefined : "true"}>
                            <button type="button" tabIndex={primary ? 0 : -1} aria-label={`Step ${i + 1}: ${title}`} onClick={() => { setJump(false); setCur(n + i); }}>
                                <span className="hiw-ic"><img src={iconSrc} alt="" /></span>
                                <span className="hiw-tx"><b>{title}</b><span>{text}</span></span>
                            </button>
                        </li>
                    );
                }))}
            </ol>
        </div>
    );
}

// ── Testimonials (auto-scrolling marquee) ──
const VERIFIED_ICON = "/img/landing-page/package/icon/verified_badge_icon.svg";

function TestimonialCard({ t }) {
    return (
        <figure className="tm-c">
            <div className="tm-st" aria-label="Star rating">★★★★★</div>
            <blockquote>{t.text}</blockquote>
            <div className="tm-who"><img className="tm-logo" src={t.logo} alt={t.name + " company logo"} loading="lazy" decoding="async" /><div><b>{t.name}</b><span>{t.role}</span></div><img className="tm-badge" src={VERIFIED_ICON} alt="Verified client" loading="lazy" decoding="async" /></div>
        </figure>
    );
}

function Testimonials() {
    return (
        <div className="tm-mq">
            <div className="tm-tr">
                {TESTIMONIALS.map((t) => <TestimonialCard key={t.name} t={t} />)}
                <div className="tm-dup" aria-hidden="true">
                    {TESTIMONIALS.map((t) => <TestimonialCard key={t.name} t={t} />)}
                </div>
            </div>
        </div>
    );
}

// ── Christmas snow ──
function Snow({ count, slow = 1, dots = false }) {
    const [show, setShow] = useState(false);
    useEffect(() => { setShow(Date.now() <= new Date("2026-12-31T23:59:59+05:30").getTime()); }, []);
    if (!show) return null;
    return (
        <div className="snow" aria-hidden="true">
            {Array.from({ length: count }, (_, i) => (
                <i key={i} style={{ left: `${(i * 37 + 3) % 100}%`, animationDuration: `${(5 + (i % 6)) * slow}s`, animationDelay: `-${((i * 1.3) % 11) * slow}s` }}>
                    {dots && i % 4 < 2
                        ? <b className="dot" style={{ width: `${5 + (i % 5) * 2}px`, height: `${5 + (i % 5) * 2}px`, opacity: 0.45 + (i % 3) * 0.2 }} />
                        : <b style={{ fontSize: `${10 + (i % 4) * 4}px`, opacity: 0.45 + (i % 3) * 0.2 }}>❄</b>}
                </i>
            ))}
        </div>
    );
}

// ── Christmas offer bar (header-ku mela) ──
const OFFER_END = new Date("2026-12-31T23:59:59+05:30");

function OfferBar() {
    const [show, setShow] = useState(true);
    useEffect(() => { setShow(Date.now() <= OFFER_END.getTime()); }, []);
    if (!show) return null;
    return (
        <div className="xo">
            <Snow count={24} />
            <span aria-hidden="true">🎄</span>
            <span><b>CHRISTMAS OFFER: Business Launch Kit at 50% OFF!</b> Limited-time offer, ends 31st December.</span>
            <a className="xo-link" href="#audit">Claim Your Offer →</a>
            <span className="xo-snow" aria-hidden="true">❄️</span>
        </div>
    );
}

// ── Christmas pill with Santa (offers section) ──
const SANTA_IMG = "/img/landing-page/package/santa.webp"; // unga Santa image path
function SantaOffer() {
    const [show, setShow] = useState(true);
    useEffect(() => { setShow(Date.now() <= OFFER_END.getTime()); }, []);
    if (!show) return null;
    return (
        <div className="xs">
            <img className="xs-santa" src={SANTA_IMG} alt="" onError={(e) => { e.currentTarget.style.display = "none"; }} />
            <span>CHRISTMAS OFFER: Business Launch Kit at 50% OFF! Limited-time offer, ends 31st December.</span>
        </div>
    );
}

// ── Header menu (mobile-la burger) ──
const MENU = [["Problem", "#problem"], ["Solution", "#solution-b"], ["Offers", "#offers"], ["Portfolio", "#portfolio"], ["How it works", "#how"], ["Testimonials", "#testimonials"], ["FAQ", "#faq"]];

function SiteMenu() {
    const [open, setOpen] = useState(false);
    return (
        <>
            <nav aria-label="Main" className={open ? "open" : ""}>
                {MENU.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
            </nav>
            <a className="btn" href="#audit" onClick={() => setOpen(false)}>Free Audit</a>
            <button type="button" className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
        </>
    );
}

// ── Free audit form (2 steps + EmailJS) ──
const EMPTY = { name: "", phone: "", business: "", offer: OFFERS[0][1], message: "" };

function AuditForm() {
    const [step, setStep] = useState(1);
    const [data, setData] = useState(EMPTY);
    const [status, setStatus] = useState(""); // "", "sending", "ok", "error"
    const field = (key) => ({ value: data[key], onChange: (e) => setData({ ...data, [key]: e.target.value }) });

    const next = (form) => {
        if (form.elements.d1.reportValidity() && form.elements.d2.reportValidity()) setStep(2);
    };

    const submit = async (e) => {
        e.preventDefault();
        if (step === 1) { next(e.currentTarget); return; } // Enter key in step 1
        setStatus("sending");
        try {
            const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    service_id: EMAILJS.serviceId,
                    template_id: EMAILJS.templateId,
                    user_id: EMAILJS.publicKey,
                    template_params: {
                        from_name: data.name,
                        company: data.business || "-",
                        phone: data.phone,
                        offer: data.offer,
                        note: data.message || "-",
                        page_url: window.location.href,
                        submitted_at: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
                    },
                }),
            });
            if (!res.ok) throw new Error(await res.text());
            setData(EMPTY);
            setStep(1);
            setStatus("ok");
        } catch (err) {
            console.error("EmailJS error:", err);
            setStatus("error");
        }
    };

    return (
        <form className="fc4" onSubmit={submit}>
            <h3>Get My Free Audit</h3>
            <p className="sl">{step === 1 ? "Step 1 of 2: how can we reach you?" : "Step 2 of 2: tell us about your business"}</p>
            <div className="pg"><i className="on"></i><i className={step === 2 ? "on" : ""}></i></div>
            <div className={"sp" + (step === 1 ? " on" : "")}>
                <label htmlFor="d1">Name</label><input id="d1" required {...field("name")} />
                <label htmlFor="d2">Phone / WhatsApp number</label><input id="d2" type="tel" required {...field("phone")} />
                <button key="next" className="btn" type="button" onClick={(e) => next(e.currentTarget.form)}>Next</button>
            </div>
            <div className={"sp" + (step === 2 ? " on" : "")}>
                <label htmlFor="d3">Business name</label><input id="d3" {...field("business")} />
                <label htmlFor="d4">Which offer are you interested in?</label>
                <select id="d4" {...field("offer")}>{OFFERS.map((o) => <option key={o[1]}>{o[1]}</option>)}</select>
                <label htmlFor="d5">Message (optional)</label><textarea id="d5" {...field("message")}></textarea>
                <div className="nv">
                    <button className="btn g" type="button" onClick={() => setStep(1)}>Back</button>
                    <button className="btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Get My Free Audit"}</button>
                </div>
            </div>
            {status === "ok" && <div id="ok" role="status" style={{ display: "block" }}>Thanks! We will reply within 24 hours.</div>}
            {status === "error" && <div id="err" role="alert">Sorry, something went wrong. Please try again or message us on WhatsApp.</div>}
        </form>
    );
}

export default function GrowthPackageLandingPage() {
    const marquee = [...MARQUEE, ...MARQUEE];
    return (
        <Layout title={SEO_TITLE} description={SEO_DESC}>
            <SEOHead />
            <PageStyles />
            <div className="pcs-growth" id="top">
            <svg width="0" height="0" style={{ position: "absolute" }}><symbol id="wa" viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></symbol><symbol id="ar" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol></svg>
            <OfferBar />
            <header className="hd"><div className="w"><a className="lg" href="#top"><img src={HEADER_LOGO} alt="Priyam Consultancy Services" /></a>
            <SiteMenu /></div></header>
            {/* 1 BANNER */}
            <section className="pg-hero"><div className="w hg">
                <div>
                  <div className="eb">Priyam Consultancy Services</div>
                  <h1>Digital Marketing Company in Coimbatore – <em>Grow Your Business with PCS</em></h1>
                  <p>Grow your business with result-driven SEO, Google Ads, Meta Ads and social media marketing. Attract the right audience, generate quality enquiries and improve your online visibility, with websites, e-commerce and marketplace support when you need them.</p>
                  <div className="pg-row">
                    <a className="btn" href="#audit">Get My Free Digital Marketing Audit <svg className="i"><use href="#ar" /></svg></a>
                    <a className="btn g" href={WHATSAPP_URL}><svg className="i"><use href="#wa" /></svg>Talk to Our Experts</a>
                  </div>
                  <div className="dots">
                    {HERO_POINTS.map((p) => <span key={p}>{p}</span>)}
                  </div>
                </div>
                <div><img className="hero-img" src="/img/landing-page/package/e-commerce-banner.webp" alt="Business growth with website and online ads" decoding="async" /></div>
              </div></section>
            {/* 2 SCROLL */}
            <div className="mqw" aria-hidden="true"><div className="mq"><div>
                {marquee.map((w, i) => <Fragment key={i}><span>{w}</span><span className="s">✦</span></Fragment>)}
            </div></div></div>
            {/* 3 PROBLEM */}
            <section className="pr" id="problem"><div className="w">
                <div className="ot">The problem</div>
                <h2 className="tt">Customers Must Find and <span>Trust You Online.</span></h2>
                <p className="sub">Today's customers research businesses online before making decisions. If they can't find you or trust what they see, they may choose your competitors.</p>
                <div className="pv pv1">
                  <div className="h"><img className="hic" src="/img/landing-page/package/icon/icon-online.webp" alt="" />Online, But Not Delivering Results</div>
                  <div className="v"><div className="pv-vs">VS</div></div>
                  <div className="h b"><img className="hic" src="/img/landing-page/package/icon/icon-offline.webp" alt="" />Still Relying on Offline Business</div>
                  <div className="c" data-t="Online, but not working">Outdated website with little search visibility</div>
                  <div className="l"><img className="pic" src="/img/landing-page/package/icon/icon-no-visibility.webp" alt="" />No Visibility</div>
                  <div className="c" data-t="Mostly offline">No website to showcase your business</div>
                  <div className="c" data-t="Online, but not working">Ads running without generating quality enquiries</div>
                  <div className="l"><img className="pic" src="/img/landing-page/package/icon/icon-no-leads.webp" alt="" />Fewer Enquiries</div>
                  <div className="c" data-t="Mostly offline">Customers depend on word-of-mouth referrals</div>
                  <div className="c" data-t="Online, but not working">Low visibility on Google, Maps and AI search</div>
                  <div className="l"><img className="pic" src="/img/landing-page/package/icon/icon-not-scalable.webp" alt="" />Limited Growth</div>
                  <div className="c" data-t="Mostly offline">Business growth depends heavily on your personal efforts</div>
                </div>
                <p className="bd">Whether online or offline, PCS helps build visibility, generate enquiries and grow your business.</p>
                <a className="btn v" href="#audit">Get My Free Digital Marketing Audit <svg className="i"><use href="#ar" /></svg></a>
              </div></section>
            {/* 4 SOLUTION */}
            <section className="is" id="solution-b"><div className="w"><div className="is-g">
                  <div className="is-v"><svg viewBox="0 0 660 540" style={{ minWidth: "500px" }} role="img" aria-label="Three isometric layers: build, promote, grow">
                      <defs><filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#004168" floodOpacity=".18" /></filter></defs>
                      <ellipse cx="190" cy="496" rx="170" ry="26" fill="#004168" opacity=".08" />
                      <polygon points="60,410 190,475 190,499 60,434" fill="#003250" />
                      <polygon points="320,410 190,475 190,499 320,434" fill="#00263d" />
                      <polygon points="190,345 320,410 190,475 60,410" fill="#004168" />
                      <polygon points="190,357 296,410 190,463 84,410" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeDasharray="3 7" />
                      <svg x="168" y="388" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" /></svg>
                      <polygon points="60,262 190,327 190,351 60,286" fill="#c96d27" />
                      <polygon points="320,262 190,327 190,351 320,286" fill="#a85a1f" />
                      <polygon points="190,197 320,262 190,327 60,262" fill="#ed8337" />
                      <polygon points="190,209 296,262 190,315 84,262" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeDasharray="3 7" />
                      <svg x="168" y="240" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#004168" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" />
                        <path d="M15 9a4 4 0 0 1 0 6" />
                        <path d="M18 6a8 8 0 0 1 0 12" />
                      </svg>
                      <polygon points="60,114 190,179 190,203 60,138" fill="#cfe0ec" />
                      <polygon points="320,114 190,179 190,203 320,138" fill="#b9d1e0" />
                      <polygon points="190,49 320,114 190,179 60,114" fill="#ffffff" />
                      <polygon points="190,61 296,114 190,167 84,114" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeDasharray="3 7" />
                      <svg x="168" y="92" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#004168" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 17l6-6 4 4 8-8" />
                        <path d="M15 7h6v6" />
                      </svg>
                      <path d="M360 500V70" stroke="#ed8337" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" />
                      <path d="M344 84l16-28 16 28z" fill="#ed8337" />
                      <path d="M322 410H392M322 262H392M322 114H392" stroke="#004168" strokeOpacity=".3" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
                      <text x="404" y="114" fontFamily="Space Grotesk,sans-serif" fontWeight="700" fontSize="24" fill="#004168">Grow</text>
                      <text x="404" y="138" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="16" fill="#5b7385">Lead generation, conversion </text>
                      <text x="404" y="161" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="16" fill="#5b7385">optimisation, online visibility </text>
                      <text x="404" y="184" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="16" fill="#5b7385">and performance reporting.</text>
                      <text x="404" y="262" fontFamily="Space Grotesk,sans-serif" fontWeight="700" fontSize="24" fill="#004168">Promote</text>
                      <text x="404" y="286" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="16" fill="#5b7385">SEO, Google Ads, Meta Ads, </text>
                      <text x="404" y="309" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="16" fill="#5b7385">social media marketing and </text>
                      <text x="404" y="332" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="16" fill="#5b7385">marketplace advertising.</text>
                      <text x="404" y="410" fontFamily="Space Grotesk,sans-serif" fontWeight="700" fontSize="24" fill="#004168">Build</text>
                      <text x="404" y="434" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="16" fill="#5b7385">Branding, graphic design</text>
                      <text x="404" y="457" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="16" fill="#5b7385"> website development and </text>
                      <text x="404" y="480" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="16" fill="#5b7385"> e-commerce websites </text>
                    </svg></div>
                  <div>
                    <div className="ot">Our solution</div>
                    <h2 className="tt">From Zero to Online. <span>From Online to Leads.</span></h2>
                    <p className="is-s">As a digital marketing company in Coimbatore, PCS gives you one team and one growth partner for building, promoting and growing your business, whether you’re starting from scratch or ready to scale.</p>
                    <h4>Pick Your Starting Point</h4>
                    <div className="is-r">
                      <span className="is-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                        </svg></span>
                      <span><b>Have a website?</b> Let's improve your online visibility and turn more visitors into enquiries.  <em>→ Lead Generation System</em></span>
                    </div>
                    <div className="is-r">
                      <span className="is-ic"><img src="/img/landing-page/package/icon/icon-no-website.webp" alt="" /></span>
                      <span><b>No website?</b> We build your website, establish your digital presence and help you attract customers <em>→ Business Launch Kit + Lead Generation System</em></span>
                    </div>
                    <div className="is-r">
                      <span className="is-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="9" cy="20" r="1.5" />
                          <circle cx="18" cy="20" r="1.5" />
                          <path d="M3 4h3l2.5 11h10L21 7H7" />
                        </svg></span>
                      <span><b>Selling products?</b> Take your products to customers through e-commerce websites and online marketplaces.  <em>→ Sell Online Launch</em></span>
                    </div>
                    <div className="is-r">
                      <span className="is-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 20l1-4L16 5l3 3L8 19z" />
                          <path d="M14 7l3 3" />
                        </svg></span>
                      <span><b>Does the brand look old?</b> Refresh your brand identity and digital presence. <em>→ Brand Upgrade</em></span>
                    </div>
                    <p className="is-n"><b>Not sure where to start? </b> Get a free digital marketing audit. We'll help identify the right starting point for your business.</p>
                  </div>
                </div></div></section>
            {/* 5 FOUR OFFERS */}
            <section className="off" id="offers"><Snow count={60} slow={2.5} dots /><div className="w">
            <div className="ot">Pick your growth package</div>
            <h2>One Business. Four Ways to Grow.</h2>
            <p className="package-para">Choose the right solution for where your business is today. Whether you're launching, generating leads, selling online or refreshing your brand, PCS has a solution to help you move forward.</p>
            <SantaOffer />
            <FourOffers />
            <div className="pk-help">
                <p><b>Not sure which package is right for you?</b> Get a free digital marketing audit. We'll help identify the right starting point for your business.</p>
                <a className="ox-btn" href="#audit">Get My Free Digital Marketing Audit →</a>
            </div>
            </div></section>
            {/* 6 CLIENTS */}
            <section className="lt cl" id="clients"><div className="w">
            <div className="ot">Our Clients</div>
            <h2 className="tt">Trusted by Businesses. <span>Built on Long-Term Partnerships.</span></h2>
            <p className="s">From startups to enterprises, we help businesses strengthen digital presence, improve operations and achieve goals.</p>
            <div className="cl-grid">
                {CLIENTS.map(([src, name]) => <div className="cl-cell" key={src}><img src={src} alt={name} loading="lazy" decoding="async" /></div>)}
            </div>
            </div></section>
            {/* 7 PORTFOLIO */}
            <section className="lt pfo" id="portfolio"><div className="w">
            <div className="ot">OUR WORK</div>
            <h2 className="tt">Ideas Into Impact.  <span>Explore Our Work.</span></h2>
            <p className="s">A look at how we help businesses build stronger brands, establish their digital presence and achieve their business goals.</p>
            <PortfolioCarousel />
            </div></section>
            {/* 8 HOW IT WORKS */}
            <section className="lt hw2" id="how" style={{ paddingTop: "0" }}><div className="w">
            <div className="ot">Simple steps</div>
            <h2 className="tt">How <span>it works</span></h2>
            <p className="s">Getting started is simple. Share your requirements, receive expert recommendations and choose the right solution to grow your business.</p>
            <div className="hiw">
            <div className="hiw-v" aria-hidden="true"><div className="hiw-img"><img src={"/img/landing-page/package/how-it-work.webp"} alt="How it works" decoding="async" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div></div>
            <HowSteps />
            </div></div></section>
            {/* 9 TESTIMONIALS */}
            <section className="lt tm" id="testimonials"><div className="w">
            <div className="ot">CLIENT TESTIMONIALS</div>
            <h2 className="tt">What our <span>clients say</span></h2>
            <p className="s">Hear from the businesses we've worked with and the experiences they've had working with PCS.</p>
            <Testimonials />
            </div></section>
            {/* 10 FAQ */}
            <section className="fq2" id="faq"><div className="w">
            <div className="ot">Frequently Asked Questions</div>
            <h2 className="tt">Got Questions? <span>We Have Answers</span></h2>
            <div className="fq2g">
                {[FAQS.slice(0, 5), FAQS.slice(5)].map((col, c) => (
                    <div key={c}>
                        {col.map(([q, a]) => <details name="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
                    </div>
                ))}
            </div></div></section>
            {/* 11 CTA */}
            <section className="cw" id="audit"><div className="w"><div className="c4">
                <div>
                  <div className="ot">FREE MARKETING AUDIT</div>
                  <h2>Discover What's Holding Your Business Back.</h2>
                  <p>Get a clear picture of your digital presence, identify missed growth opportunities and find out what it takes to attract more customers.</p>
                  <h4 className="au-h">What You’ll Get in Your Free Audit</h4>
                  <ul>
                    <li>Website performance, SEO and mobile experience review</li>
                    <li>Google Business Profile visibility check</li>
                    <li>Google & Meta Ads performance and tracking review</li>
                    <li>Competitor and digital visibility insights</li>
                    <li>Actionable growth recommendations with pricing</li>
                  </ul>
                  <div className="pg-row" style={{ marginTop: "28px" }}><a className="btn g" href={WHATSAPP_URL}><svg className="i"><use href="#wa" /></svg>Chat With Us on WhatsApp</a></div>
                </div>
            <AuditForm />
            </div></div></section>
            <footer className="ft"><div className="w">
                <div className="fg4">
                  <div>
                    <a className="lg" href="#top"><img src={FOOTER_LOGO} alt="Priyam Consultancy Services" /></a>
                    <p>We are one of the fastest-growing full-service business solutions companies, delivering cutting-edge, result-driven strategies across digital marketing, technology, branding, and consulting to create the perfect blend of innovation and impact.</p>
                  </div>
                  <div>
                    <h5>Offers</h5>
                    <a href="#offers">Business Launch Kit</a>
                    <a href="#offers">Lead Generation System</a>
                    <a href="#offers">Sell Online Launch</a>
                    <a href="#offers">Brand Upgrade</a>
                  </div>
                  <div>
                    <h5>Company</h5>
                    <a href="#portfolio">Portfolio</a>
                    <a href="#how">How it works</a>
                    <a href="#testimonials">Testimonials</a>
                    <a href="#faq">FAQ</a>
                  </div>
                  <div>
                    <h5>Contact</h5>
                    <a href={WHATSAPP_URL}>WhatsApp: {PHONE}</a>
                    <a href={"mailto:" + EMAIL}>{EMAIL}</a>
                    <a href="#audit">Free digital marketing audit</a>
                  </div>
                </div>
                <div className="bt">
                  <span>© Priyam Consultancy Services. All rights reserved.</span>
                  <span>Reply within 24 hours</span>
                </div>
              </div></footer>
            </div>
        </Layout>
    );
}