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
const PHONE_LINK = "tel:" + PHONE.replace(/\s/g, "");
const WHATSAPP_URL = "https://wa.me/919677444048";
const EMAIL = "sales@priyamconsultancy.com";

// ── EmailJS (enquiry form) ──
const EMAILJS = {
    serviceId: "service_l9qcie5",
    templateId: "template_gmyroaf", // TODO: Growth Package-ku pudhu Template ID podunga
    publicKey: "JBLDwc6KbnSq-fB-G",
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
 /* ── Hide default Docusaurus header / footer ── */
 header[class*="headerWrapper"],.navbar,.footer,[class*="footerTop"],[class*="footerBottom"]{display:none}

 /* ── Resets (zero specificity, so they never beat the page styles) ── */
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

 /* ── Base ── */
 html{scroll-behavior:smooth;scroll-padding-top:90px}
 .pcs-growth{--navy:#004168;--org:#ed8337;--orx:#b85a12;--tint:#f4f8fb;--ln:#dbe5ec;--mu:#5b7385;box-sizing:border-box;margin:0;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);overflow-x:clip;font-size:16px;line-height:1.6;background:#fff;color:#0b2a3f}
 .pcs-growth,.pcs-growth *,.pcs-growth *::before,.pcs-growth *::after{font-family:Poppins,"Segoe UI",sans-serif!important}
 .pcs-growth *,.pcs-growth *::before,.pcs-growth *::after{box-sizing:inherit}
 .pcs-growth img{max-width:100%}
 .pcs-growth h1,.pcs-growth h2,.pcs-growth h3{margin:0;line-height:1.08;font-weight:700!important;letter-spacing:normal!important}
 .pcs-growth section h2{font-size:clamp(26px,3.2vw,45px);line-height:1.25}
 .pcs-growth section h2.tt{color:#0b1c2c!important}
 .pcs-growth section h2.tt span{color:var(--org)}
 .pcs-growth .w{max-width:1300px;margin:0 auto;padding:0 24px}
 .pcs-growth section{padding:90px 0}
 .pcs-growth section.pg-hero{display:block;visibility:visible;opacity:1;height:auto}
 .pcs-growth svg.i{width:1.1em;height:1.1em;vertical-align:-.15em}
 .pcs-growth :is(a,button,summary,input,select,textarea):focus-visible{outline:3px solid var(--org);outline-offset:2px}
 .pcs-growth .hg>*,.pcs-growth .hiw>*,.pcs-growth .c4>*,.pcs-growth .fq2g>*{min-width:0}

 /* small orange section label with side lines */
 .pcs-growth section .ot{display:flex;align-items:center;justify-content:center;gap:13px;width:100%;margin:0 0 18px;color:var(--org);font-size:19px;font-weight:900;line-height:1.4;letter-spacing:.11em;text-transform:uppercase;text-align:center}
 .pcs-growth section .ot::before,.pcs-growth section .ot::after{content:"";display:block;flex:0 0 36px;height:2px}
 .pcs-growth section .ot::before{background:linear-gradient(to left,var(--org),rgba(237,131,55,0))}
 .pcs-growth section .ot::after{background:linear-gradient(to right,var(--org),rgba(237,131,55,0))}
 .pcs-growth #audit .ot{justify-content:flex-start;text-align:left}

 /* ── Buttons ── */
 .pcs-growth .btn{display:inline-flex;align-items:center;gap:10px;background:var(--org);color:#fff!important;font-size:15px;font-weight:600;padding:19px 23px;border-radius:12px;text-decoration:none;border:0;cursor:pointer;box-shadow:0 8px 22px rgba(237,131,55,.3)}
 .pcs-growth .btn.g{background:transparent;color:var(--navy)!important;border:1px solid #b9cfdd;box-shadow:none}
 .pcs-growth .pg-hero .btn.g,.pcs-growth .c4 .btn.g{color:#fff!important;border-color:rgba(255,255,255,.35)}
 .pcs-growth .fc4 .nv .btn.g{color:var(--navy)!important;border-color:#b9cfdd}

 /* ── Header: call + Get Started ── */
 .pcs-growth .hd{position:sticky;top:env(safe-area-inset-top,0px);z-index:20;background:#fff;border-bottom:1px solid var(--ln)}
 .pcs-growth .hd .w{display:flex;align-items:center;justify-content:space-between;gap:12px;height:72px}
 .pcs-growth .lg{display:flex;align-items:center;gap:12px;color:var(--navy);font-size:20px;font-weight:700;text-decoration:none}
 .pcs-growth .lg img{display:block;height:46px;width:auto;max-width:220px;object-fit:contain}
 .pcs-growth .hd-cta{display:flex;align-items:center;gap:12px}
 .pcs-growth .hd-call,.pcs-growth .hd-start{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:48px;padding:0 22px;border-radius:12px;font-size:16px;font-weight:600;line-height:1;text-decoration:none;white-space:nowrap;transition:background .25s,color .25s,border-color .25s,box-shadow .25s}
 .pcs-growth .hd-call svg,.pcs-growth .hd-start svg{flex:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
 .pcs-growth .hd-call{border:1.5px solid var(--navy);border-radius:99px;background:transparent;color:var(--navy)!important}
 .pcs-growth .hd-call:hover{background:var(--navy);color:#fff!important}
 .pcs-growth .hd-start{border:1.5px solid var(--org);background:var(--org);color:#fff!important;box-shadow:0 6px 16px rgba(237,131,55,.3)}
 .pcs-growth .hd-start:hover{background:#d9741f;border-color:#d9741f}
 .pcs-growth .hd-start svg{transition:transform .25s}
 .pcs-growth .hd-start:hover svg{transform:translateX(3px)}
 @media(max-width:900px){
 .pcs-growth .hd-call,.pcs-growth .hd-start{height:44px;padding:0 16px;font-size:15px}
 }

 /* ── Christmas offer bar + snow ── */
 .pcs-growth .xo{position:relative;overflow:hidden;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 20px;padding:20px 16px;background:linear-gradient(90deg,#b42a2e,#c63b36 50%,#a9333b);color:#fff;font-size:18px;line-height:1.4;text-align:center}
 .pcs-growth .xo b{font-weight:700}
 .pcs-growth .xo a.xo-link{color:#ffd54a;font-weight:700;text-decoration:none;border-bottom:2px dashed #ffd54a}
 .pcs-growth .xo a.xo-link:hover{color:#fff;border-bottom-color:#fff}
 .pcs-growth .snow{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:3}
 .pcs-growth .snow i{position:absolute;top:0;width:0;height:100%;font-style:normal;animation:snowfall linear infinite}
 .pcs-growth .snow b{position:absolute;top:-20px;font-weight:400;line-height:1;color:#fff}
 .pcs-growth .snow b.dot{display:block;border-radius:50%;background:#fff;box-shadow:0 0 6px rgba(255,255,255,.8)}
 @keyframes snowfall{from{transform:translate(0,0)}50%{transform:translate(18px,calc(50% + 10px))}to{transform:translate(0,calc(100% + 20px))}}

 /* Christmas pill with Santa (packages section) */
 .pcs-growth .xs{position:relative;max-width:890px;margin:0 auto 65px;padding:0 0 0 24px}
 .pcs-growth .xs>span{display:flex;align-items:center;justify-content:center;min-height:62px;padding:12px 28px 12px 76px;background:#e00006;border:2px solid #d9d9d9;border-radius:99px;color:#fff;font-size:16px;font-weight:600;line-height:1.4;text-align:center;box-shadow:0 8px 20px rgba(0,0,0,.25)}
 .pcs-growth .xs .xs-santa{position:absolute;left:0;top:50%;width:90px;height:100px;object-fit:contain;transform:translateY(-50%);filter:drop-shadow(0 3px 4px rgba(0,0,0,.3))}

 /* ── 1 Hero banner ── */
 .pcs-growth .pg-hero{padding:70px 0;overflow:hidden;background:var(--navy);color:#fff}
 .pcs-growth .pg-hero .hg{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:48px;align-items:center}
 .pcs-growth .pg-hero .eb{display:inline-flex;align-items:center;gap:10px;margin:0 0 22px;padding:10px 21px 10px 20px;border:1px solid rgba(237,131,55,.35);border-radius:99px;background:rgba(255,255,255,.08);color:var(--org);font-size:14px;font-weight:600;line-height:1.4;letter-spacing:.07em;text-transform:uppercase}
 .pcs-growth .pg-hero .eb::before{content:"";flex:0 0 8px;width:8px;height:8px;border-radius:50%;background:var(--org);animation:dotblink 1.6s ease-in-out infinite}
 @keyframes dotblink{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(237,131,55,.5)}50%{opacity:.35;box-shadow:0 0 0 5px rgba(237,131,55,0)}}
 .pcs-growth .pg-hero h1{font-size:clamp(30px,3.5vw,46px);line-height:1.2}
 .pcs-growth .pg-hero h1 em{font-style:normal;color:var(--org)}
 .pcs-growth .pg-hero p{max-width:760px;margin:22px 0 38px;color:#c9dae6;line-height:1.55}
 .pcs-growth .pg-row{display:flex;flex-wrap:wrap;gap:14px}
 .pcs-growth .pg-hero .btn.g svg,.pcs-growth .c4 .btn.g svg{color:#fff}
 .pcs-growth .pg-hero .dots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 28px;max-width:640px;margin-top:28px;color:#c9dae6}
 .pcs-growth .pg-hero .dots span{display:flex;align-items:flex-start;gap:10px;min-width:0;font-size:16px;line-height:1.4;overflow-wrap:anywhere}
 .pcs-growth .pg-hero .dots span::before{content:"";flex:none;width:8px;height:8px;margin:.5em 0 0;border-radius:50%;background:var(--org)}
 .pcs-growth .hero-img{display:block;width:100%;height:auto;max-height:480px;object-fit:cover;border-radius:24px}

 /* ── 2 Marquee ── */
 .pcs-growth .mqw{overflow:hidden;background:#fff}
 .pcs-growth .mq{padding:22px 0;background:#003252;white-space:nowrap;overflow:hidden}
 .pcs-growth .mq div{display:inline-block;animation:mq 30s linear infinite;font-size:24px;font-weight:700;line-height:1;color:#fff}
 .pcs-growth .mq span{margin:0 34px}
 .pcs-growth .mq .s{margin:0 10px;color:var(--org)}
 @keyframes mq{to{transform:translateX(-50%)}}

 /* ── 3 Problem: "Stuck online?" ── */
 .pcs-growth section.stk{position:relative;overflow:hidden;padding:80px 0 90px;text-align:center;color:#0b1c2c;background:#fff}
 .pcs-growth .stk-w{max-width:1100px;margin:0 auto;padding:0 24px}
 .pcs-growth .stk .stk-lead{    max-width: 850px;margin:26px auto 52px;font-size:clamp(1rem,1.8vw,1rem);line-height:1.7;color:var(--mu)}
 .pcs-growth .stk-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;text-align:left}
 .pcs-growth .stk-card{border:1.5px solid var(--ln);border-radius:30px;padding:28px 26px 30px;background:#fff;box-shadow:0 10px 30px rgba(0,65,104,.06);transition:border-color .25s,box-shadow .25s,transform .25s}
 .pcs-growth .stk-card:hover{border-color:var(--org);box-shadow:0 16px 36px rgba(237,131,55,.16);transform:translateY(-4px)}
 .pcs-growth .stk-ic{display:block;width:30px;height:30px;margin-bottom:22px;stroke:var(--org);fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
 .pcs-growth .stk .stk-card h3{margin:0 0 6px;font-size:1.05rem;font-weight:600!important;color:var(--navy)}
 .pcs-growth .stk .stk-card p{margin:0;font-size:.95rem;line-height:1.55;color:var(--mu)}

 /* ── 3b Services: navy hub (animated centre + 4 equal-height cards) ── */
 .pcs-growth section.sv{padding:80px 0;background:var(--navy);color:#fff;text-align:center}
 .pcs-growth section.sv .ot{color:#ed8337}
 .pcs-growth section.sv h2.sv-h2{max-width:860px;margin:0 auto 22px;color:#fff!important}
 .pcs-growth section.sv h2.sv-h2 span{color:var(--org)}
 .pcs-growth .sv p.sv-p1{max-width:1100px;margin:0 auto;color:#e3edf4;font-weight:500;line-height:1.65}
 .pcs-growth .sv p.sv-p2{max-width:860px;margin:14px auto 48px;color:#c5d6e2;line-height:1.65}
 .pcs-growth .hb{margin-top:50px;display:grid;grid-template-columns:minmax(0,1fr) 280px minmax(0,1fr);grid-template-rows:1fr 1fr;gap:20px;align-items:stretch;text-align:left}
 .pcs-growth .hb-c1{grid-column:1;grid-row:1}
 .pcs-growth .hb-c2{grid-column:1;grid-row:2}
 .pcs-growth .hb-c3{grid-column:3;grid-row:1}
 .pcs-growth .hb-c4{grid-column:3;grid-row:2}
 .pcs-growth .hb-centre{grid-column:2;grid-row:1/span 2;align-self:center}
 .pcs-growth .hb-centre svg{display:block;width:100%;height:auto}
 .pcs-growth .hb-centre svg *{transform-box:fill-box;transform-origin:center}
 .pcs-growth .hb-card{display:flex;flex-direction:column;min-width:0;padding:22px;background:#134f77;border:1px solid #2d6a90;border-radius:18px;transition:transform .3s ease,border-color .3s,box-shadow .3s}
 .pcs-growth .hb-card:hover{transform:translateY(-6px);border-color:var(--org);box-shadow:0 14px 30px rgba(0,0,0,.28),0 0 0 1px var(--org)}
 .pcs-growth .hb-t{display:flex;align-items:center;gap:12px}
 .pcs-growth .hb-card h3{margin:0;font-size:18px;line-height:1.3;color:#fff}
 .pcs-growth .hb-num{position:relative;flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--org);color:#0b2233;font-size:14px;font-weight:700}
 .pcs-growth .hb-num::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--org);animation:hb-rg 2.6s ease-out infinite}
 .pcs-growth .hb-card p.hb-s{margin:12px 0;color:#ffb98a;font-size:13px;font-weight:600;line-height:1.5}
 .pcs-growth .hb-card ul{flex:1;list-style:none;margin:0 0 16px;padding:0}
 .pcs-growth .hb-card li{position:relative;margin:0;padding:3px 0 3px 16px;font-size:14px;color:#eaf1f6}
 .pcs-growth .hb-card li::before{content:"";position:absolute;left:0;top:10px;width:6px;height:6px;border-radius:50%;background:var(--org)}
 .pcs-growth .hb-card:hover li::before{animation:hb-pu2 .8s ease-in-out infinite}
 .pcs-growth .hb-btn{position:relative;overflow:hidden;align-self:flex-start;display:inline-block;padding:10px 16px;border-radius:8px;background:var(--org);color:#fff;font-size:13px;font-weight:700;text-decoration:none}
 .pcs-growth .hb-btn:hover{background:#fff;color:#ed8337;}
 .pcs-growth .hb-btn::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);animation:hb-sh 4s ease-in-out infinite}
 .pcs-growth .hb-btn i{display:inline-block;font-style:normal;animation:hb-nd 1.6s ease-in-out infinite}
 .pcs-growth .hb-card:hover .hb-btn i{animation-duration:.6s}
 /* entrance animation starts when the section scrolls into view */
 .pcs-growth .hb.hb-js:not(.hb-in) .hb-card{opacity:0}
 .pcs-growth .hb.hb-in .hb-c1,.pcs-growth .hb.hb-in .hb-c2{animation:hb-inL .7s ease-out backwards}
 .pcs-growth .hb.hb-in .hb-c3,.pcs-growth .hb.hb-in .hb-c4{animation:hb-inR .7s ease-out backwards}
 .pcs-growth .hb.hb-in .hb-c1{animation-delay:.1s}
 .pcs-growth .hb.hb-in .hb-c3{animation-delay:.2s}
 .pcs-growth .hb.hb-in .hb-c2{animation-delay:.3s}
 .pcs-growth .hb.hb-in .hb-c4{animation-delay:.4s}
 .pcs-growth .hb.hb-in .hb-card li{animation:hb-li .5s ease-out backwards}
 .pcs-growth .hb.hb-in .hb-card li:nth-child(1){animation-delay:.5s}
 .pcs-growth .hb.hb-in .hb-card li:nth-child(2){animation-delay:.6s}
 .pcs-growth .hb.hb-in .hb-card li:nth-child(3){animation-delay:.7s}
 .pcs-growth .hb.hb-in .hb-card li:nth-child(4){animation-delay:.8s}
 .pcs-growth .hb.hb-in .hb-card li:nth-child(5){animation-delay:.9s}
 .pcs-growth .hb.hb-in .hb-card li:nth-child(6){animation-delay:1s}
 /* centre circle animation */
 .pcs-growth .hb-spin{animation:hb-sp 24s linear infinite}
 .pcs-growth .hb-rev{animation:hb-sp 16s linear infinite reverse}
 .pcs-growth .hb-pulse{animation:hb-pu 2.6s ease-in-out infinite}
 .pcs-growth .hb-bob{animation:hb-bo 2.4s ease-in-out infinite}
 .pcs-growth .hb-grow{transform-origin:50% 100%!important;animation:hb-gr 2.4s ease-in-out infinite}
 @keyframes hb-sp{to{transform:rotate(360deg)}}
 @keyframes hb-pu{50%{transform:scale(1.07)}}
 @keyframes hb-bo{50%{transform:translateY(-6px)}}
 @keyframes hb-gr{0%,100%{transform:scaleY(.45)}50%{transform:scaleY(1)}}
 @keyframes hb-inL{from{opacity:0;transform:translateX(-50px)}}
 @keyframes hb-inR{from{opacity:0;transform:translateX(50px)}}
 @keyframes hb-li{from{opacity:0;transform:translateX(-10px)}}
 @keyframes hb-rg{from{transform:scale(1);opacity:.7}to{transform:scale(1.7);opacity:0}}
 @keyframes hb-sh{0%,60%{left:-60%}100%{left:130%}}
 @keyframes hb-nd{50%{transform:translateX(5px)}}
 @keyframes hb-pu2{50%{transform:scale(1.8)}}

 /* ── 4 Packages: stacking cards ── */
 .pcs-growth section.pkg{padding:80px 0;overflow-x:clip;background:var(--tint);color:var(--navy);text-align:center}
 .pcs-growth .pkg-w{max-width:1100px;margin:0 auto;padding:0 24px}
 .pcs-growth .pkg .pkg-h2{margin:0;color:#0b1c2c}
 .pcs-growth .pkg .pkg-h2 span{color:var(--org)}
 .pcs-growth .pkg .pkg-lead{max-width:680px;margin:16px auto 50px;color:var(--mu);line-height:1.65}
 .pcs-growth .pkg-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:14px 24px;border:0;border-radius:12px;background:var(--org);color:#fff!important;font-size:15px;font-weight:600;text-align:center;text-decoration:none!important;cursor:pointer;box-shadow:0 8px 22px rgba(237,131,55,.3)}
 .pcs-growth .pkg-btn:hover{background:#d9741f}
 .pcs-growth .pkg-btn .btn-santa{position:absolute;top:-26px;right:-14px;width:52px;height:56px;object-fit:contain;transform:rotate(10deg);pointer-events:none;z-index:2}
 .pcs-growth .pkg-sw{height:88vh;min-height:620px}
 .pcs-growth .pkg-sw.last{height:auto;min-height:0}
 .pcs-growth .pkg-card{position:sticky;top:100px;display:flex;flex-direction:column;gap:18px;min-height:520px;padding:34px;background:#fff;border:2px solid #ed83372e;border-radius:44px;text-align:left;transform-origin:top center;box-shadow:0 18px 44px rgba(0,65,104,.10)}
 .pcs-growth .pkg-pt{display:flex;flex-wrap:wrap;gap:14px 24px;align-items:center;justify-content:space-between}
 .pcs-growth .pkg-pn{font-size:clamp(3rem,8vw,96px);font-weight:900;line-height:.9;color:var(--org)}
 .pcs-growth .pkg-pt h3{flex:1 1 280px;margin:0;font-size:clamp(1.3rem,2.4vw,2rem);line-height:1.25;color:var(--navy)}
 .pcs-growth .pkg-pt small{display:block;margin-top:4px;color:var(--mu);font-size:.9rem;font-weight:400;line-height:1.5}
 .pcs-growth .pkg-pb{display:grid;grid-template-columns:1.1fr 1fr;gap:24px;flex:1;align-items:stretch}
 .pcs-growth .pkg-pb>*{min-width:0}
 .pcs-growth .pkg-pb>div:first-child{display:flex;flex-direction:column;justify-content:center}
 .pcs-growth .pkg-pb ul{list-style:none;display:grid;gap:10px;justify-items:start;width:fit-content;max-width:100%;padding:0}
 .pcs-growth .pkg-pb li{display:flex;align-items:flex-start;gap:12px;color:#1e4258;line-height:1.45;text-align:left}
 .pcs-growth .pkg-pb li::before{content:"";flex:none;width:9px;height:9px;margin-top:.55em;border-radius:50%;background:var(--org)}
 .pcs-growth .pkg .pkg-pr{margin:18px 0 4px;font-size:1.45rem;font-weight:700;color:var(--navy)}
 .pcs-growth .pkg-pr s{margin-right:4px;color:#8aa3b4;font-weight:500}
 .pcs-growth .pkg .pkg-nt{margin:0;color:var(--mu);font-size:14px;line-height:1.5}
 .pcs-growth .pkg-badge{display:inline-block;max-width:75%;margin-top:10px;padding:6px 16px;border-radius:99px;background:#e00006;color:#fff;font-size:13px;font-weight:600}
 .pcs-growth .pkg-vis{position:relative;min-height:340px;overflow:hidden;border-radius:22px;background:linear-gradient(150deg,#004168,#0a6a9e)}
 .pcs-growth .pkg-vis img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
 .pcs-growth .pkg-vis::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,65,104,0) 45%,rgba(0,40,66,.72) 100%);pointer-events:none}
 .pcs-growth .pkg-cap{position:absolute;left:16px;right:16px;bottom:16px;z-index:2;display:flex;flex-wrap:wrap;gap:8px}
 .pcs-growth .pkg-cap span{padding:8px 14px;border-radius:99px;background:#fff;color:#0b1c2c;font-size:13px;font-weight:600;box-shadow:0 8px 20px rgba(0,0,0,.25)}
 .pcs-growth .pkg-cap span::before{content:"\2713  ";color:var(--org);font-weight:700}
 .pcs-growth .pkg-audit{margin-top:44px;padding:44px 24px;border-radius:32px;text-align:center;color:#fff;position:relative;overflow:hidden;background:linear-gradient(135deg,#004168 0%,#0a5a8a 60%,#c96d27 140%)}
 .pcs-growth .pkg-audit h3{max-width:700px;margin:0 auto 10px;font-size:clamp(1.3rem,3vw,2rem);line-height:1.25;color:#fff}
 .pcs-growth .pkg .pkg-audit p{max-width:560px;margin:0 auto 24px;color:#e3edf4;line-height:1.6}

 /* ── Light sections (clients, portfolio, how it works, testimonials) ── */
 .pcs-growth .lt{background:#fff;color:var(--navy);text-align:center}
 .pcs-growth .lt .s{margin:12px 0 54px;color:var(--mu)}

 /* 6 Clients */
 .pcs-growth .cl .s{margin:20px auto 50px}
 .pcs-growth .cl-grid{max-width:1200px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:center;gap:16px}
 .pcs-growth .cl-cell{width:calc((100% - 80px) / 5);height:92px;display:flex;align-items:center;justify-content:center;padding:14px 18px;background:#fff;border:2px solid #e9edf4;border-radius:14px;transition:border-color .3s,box-shadow .3s,transform .3s}
 .pcs-growth .cl-cell:hover{border-color:rgba(237,131,55,.3);box-shadow:0 10px 26px rgba(237,131,55,.15);transform:translateY(-3px)}
 .pcs-growth .cl-cell img{max-width:100%;max-height:100%;object-fit:contain;transition:transform .35s,filter .35s}
 .pcs-growth .cl-cell:hover img{transform:scale(1.12);filter:grayscale(0)}

 /* 7 Portfolio */
 .pcs-growth .pfo{padding:30px 0}
 .pcs-growth .pfo .w{display:block;width:100%;max-width:1240px;height:auto;margin:0 auto;padding:0 24px}
 .pcs-growth .pfx{max-width:100%;overflow-x:clip}
 .pcs-growth .pf-tabs{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-bottom:34px}
 .pcs-growth .pf-tabs button{padding:12px 22px;border:2px solid var(--ln);border-radius:99px;background:#fff;color:var(--navy);font-size:15px;font-weight:700;cursor:pointer;transition:.2s}
 .pcs-growth .pf-tabs button:hover:not(.on){border-color:var(--org)}
 .pcs-growth .pf-tabs button.on{background:var(--org);border-color:var(--org);color:#fff}
 .pcs-growth .pf-vp{overflow:hidden;max-width:100%;touch-action:pan-y;user-select:none}
 .pcs-growth .pf-trk{display:flex;gap:18px;will-change:transform}
 .pcs-growth .pi{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;flex:0 0 700px;height:400px;padding:14px;border-radius:18px;overflow:hidden;color:var(--navy);text-align:center}
 .pcs-growth .pimg{position:absolute;inset:0;z-index:1;width:100%;height:100%;object-fit:contain}
 .pcs-growth .pf-nav{display:flex;justify-content:center;gap:12px;margin-top:26px}
 .pcs-growth .pf-nav button{width:48px;height:48px;border:2px solid var(--org);border-radius:50%;background:#fff;color:var(--orx);font-size:20px;cursor:pointer}
 .pcs-growth .pf-nav button:hover{background:var(--org);color:#fff}

 /* 8 How it works */
 .pcs-growth section#how.hw2{position:relative;overflow:hidden;padding:40px 0;background:linear-gradient(180deg,#f4f8fb 0%,#e8f1f7 100%)}
 .pcs-growth section#how.hw2::before{content:"";position:absolute;left:-120px;top:-120px;width:340px;height:340px;border-radius:50%;background:rgba(237,131,55,.10);filter:blur(70px);pointer-events:none}
 .pcs-growth section#how.hw2 .w{position:relative;z-index:1}
 .pcs-growth #how .s{margin:8px 0 24px}
 .pcs-growth .hiw{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;max-width:1000px;margin:0 auto;text-align:left}
 .pcs-growth .hiw-v{position:relative;width:100%;max-width:460px;height:340px}
 .pcs-growth .hiw-v::before{content:"";position:absolute;right:-10px;top:30%;width:200px;height:200px;border-radius:50%;background:rgba(237,131,55,.35);filter:blur(60px)}
 .pcs-growth .hiw-img{position:absolute;inset:0;overflow:hidden;border-radius:24px;box-shadow:0 14px 40px rgba(0,65,104,.12)}
 .pcs-growth .hiw-vp{--ih:128px;position:relative;height:calc(var(--ih) * 3);overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 16%,#000 84%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 16%,#000 84%,transparent 100%)}
 .pcs-growth .hiw-l{list-style:none;margin:0;padding:0}
 .pcs-growth .hiw-vp .hiw-l{transition:transform .6s cubic-bezier(.22,.61,.36,1);will-change:transform}
 .pcs-growth .hiw-vp .hiw-l.jump{transition:none}
 .pcs-growth .hiw-i{padding:0 0 0 28px;border-left:2px solid #cfdde8;transition:border-color .3s}
 .pcs-growth .hiw-i.on{border-left-color:var(--org)}
 .pcs-growth .hiw-vp .hiw-i{height:var(--ih);display:flex;align-items:center;overflow:hidden}
 .pcs-growth .hiw-i button{all:unset;box-sizing:border-box;display:flex;gap:18px;align-items:flex-start;width:100%;padding:30px 0;cursor:pointer}
 .pcs-growth .hiw-vp .hiw-i button{padding:0}
 .pcs-growth .hiw-i button:focus-visible{outline:2px solid var(--org);outline-offset:4px;border-radius:8px}
 .pcs-growth .hiw-ic{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:#fdf1e7;color:var(--orx);transition:background .3s,color .3s}
 .pcs-growth .hiw-i.on .hiw-ic{background:var(--org);color:#fff}
 .pcs-growth .hiw-ic img{display:block;width:26px;height:26px;object-fit:contain;transition:filter .3s}
 .pcs-growth .hiw-i.on .hiw-ic img{filter:brightness(0) invert(1)}
 .pcs-growth .hiw-tx{opacity:.55;transition:opacity .3s}
 .pcs-growth .hiw-i.on .hiw-tx{opacity:1}
 .pcs-growth .hiw-tx b{display:block;margin-bottom:6px;font-size:18px;font-weight:700;color:var(--navy)}
 .pcs-growth .hiw-tx>span{display:block;max-width:380px;font-size:16px;line-height:1.55;color:var(--mu)}

 /* 9 Testimonials */
 .pcs-growth .tm{padding:70px 0 0}
 .pcs-growth .tm-mq{overflow:hidden;margin-bottom:56px}
 .pcs-growth .tm-tr{display:flex;width:max-content;animation:tmx 30s linear infinite}
 .pcs-growth .tm-mq:hover .tm-tr{animation-play-state:paused}
 .pcs-growth .tm-dup{display:flex}
 @keyframes tmx{to{transform:translateX(-50%)}}
 .pcs-growth .tm figure{margin:0}
 .pcs-growth .tm-c{display:flex;flex-direction:column;flex:none;width:425px;margin:0 22px 0 0;padding:28px;background:#fff;border:1px solid var(--ln);border-radius:20px;text-align:left}
 .pcs-growth .tm-st{margin-top:0;color:var(--org);font-size:18px;letter-spacing:3px}
 .pcs-growth .tm blockquote{margin:14px 0 22px;border:none;font-size:15px;line-height:1.7;color:#42586a}
 .pcs-growth .tm-who{display:flex;align-items:center;gap:12px;margin-top:auto;padding-top:16px;border-top:1px solid #e6eef3;text-align:left}
 .pcs-growth .tm-who>div{min-width:0}
 .pcs-growth .tm-who b{display:block;font-size:16px;color:var(--navy)}
 .pcs-growth .tm-who span{display:block;font-size:13px;color:var(--mu)}
 .pcs-growth .tm-logo{flex:none;display:block;height:32px;max-width:90px;object-fit:contain}
 .pcs-growth .tm-badge{flex:none;display:block;width:30px;height:30px;margin-left:auto;object-fit:contain}

 /* 10 FAQ */
 .pcs-growth .fq2{padding:70px 0;background:#fff}
 .pcs-growth .fq2 .ot{margin-bottom:18px}
 .pcs-growth section.fq2 h2{margin:0 auto 36px;text-align:center}
 .pcs-growth .fq2g{display:grid;grid-template-columns:1fr 1fr;gap:0 24px;align-items:start}
 .pcs-growth .fq2 details{margin:0 0 16px;padding:0 22px;background:#f8f9fe;border:0;border-radius:12px;color:#002b45;text-align:left}
 .pcs-growth .fq2 summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px;padding:12px 0;font-size:16px;font-weight:600;list-style:none;cursor:pointer}
 .pcs-growth .fq2 summary::-webkit-details-marker{display:none}
 .pcs-growth .fq2 summary::after{content:"+";flex:none;font-size:22px;font-weight:600;line-height:1;color:var(--org)}
 .pcs-growth .fq2 details[open] summary::after{content:"–"}
 .pcs-growth .fq2 details p{margin:0 0 22px;line-height:1.6;color:#4a6070}

 /* 11 Audit CTA + form */
 .pcs-growth .cw{padding:40px 0 90px;background:#fff}
 .pcs-growth .c4{position:relative;overflow:hidden;display:grid;grid-template-columns:1fr 1fr;gap:44px;align-items:center;padding:56px;background:var(--navy);border-radius:36px;color:#fff}
 .pcs-growth .c4>div:not(.snow){position:relative;z-index:4}
  .pcs-growth .c4 h2{color:#fff}
 .pcs-growth .c4 ul{list-style:none;margin:26px 0 0;padding:0}
 .pcs-growth .c4 li{display:flex;gap:14px;padding:12px 0}
 .pcs-growth .c4 li::before{content:"✓";flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--org);color:var(--navy);font-size:14px;font-weight:700}
 .pcs-growth .au-h{margin:24px 0 0;font-size:19px;font-weight:700;color:#fff}
 .pcs-growth .au-h+ul{margin-top:8px}
 .pcs-growth .fc4{padding:30px;background:#fff;border-radius:26px;color:var(--navy);box-shadow:0 20px 50px rgba(0,0,0,.25)}
 .pcs-growth .fc4 h3{font-size:23px}
 .pcs-growth .fc4 .sl{margin:4px 0 0;color:var(--mu)}
 .pcs-growth .fc4 .pg{display:flex;gap:8px;margin:14px 0 4px}
 .pcs-growth .fc4 .pg i{flex:1;height:5px;border-radius:3px;background:var(--ln)}
 .pcs-growth .fc4 .pg i.on{background:var(--org)}
 .pcs-growth .fc4 .sp{display:none}
 .pcs-growth .fc4 .sp.on{display:block}
 .pcs-growth .fc4 label{display:block;margin:18px 0 8px;font-size:14px;letter-spacing:.07em;text-transform:uppercase;color:var(--mu)}
 .pcs-growth .fc4 input,.pcs-growth .fc4 select,.pcs-growth .fc4 textarea{width:100%;height:56px;padding:18px;background:var(--tint);border:1px solid #cfe0ea;border-radius:14px;color:var(--navy);font-size:15px}
 .pcs-growth .fc4 textarea{height:80px;resize:vertical}
 .pcs-growth .fc4 .btn{width:100%;justify-content:center;margin-top:22px;padding:18px;border-radius:14px;font-size:17px}
 .pcs-growth .fc4 .nv{display:flex;gap:12px}
 .pcs-growth .fc4 .nv .btn.g{width:auto;padding:18px 24px}
 .pcs-growth #ok{display:none;margin-top:14px;color:var(--navy);font-weight:600;text-align:center}
 .pcs-growth #err{margin-top:14px;color:#b42318;font-weight:600;text-align:center}

 /* ── Footer ── */
 .pcs-growth footer.ft{position:relative;padding:64px 0 28px;text-align:left;background:radial-gradient(640px 300px at 95% 0%,rgba(237,131,55,.22),transparent 65%),linear-gradient(160deg,#004168 0%,#00263c 100%)}
 .pcs-growth .fg4{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:40px}
 .pcs-growth footer.ft .lg{display:inline-flex;align-items:center;gap:10px;color:#fff;font-weight:700}
 .pcs-growth footer.ft h5{position:relative;margin:0 0 18px;padding-bottom:10px;font-size:15px;font-weight:600;color:#fff}
 .pcs-growth footer.ft h5::after{content:"";position:absolute;left:0;bottom:0;width:28px;height:3px;border-radius:3px;background:var(--org)}
 .pcs-growth footer.ft a{display:block;margin-bottom:10px;color:#c4d8e6;font-size:15px;text-decoration:none}
 .pcs-growth footer.ft a:hover{color:#ffb98a}
 .pcs-growth footer.ft p{max-width:300px;margin:16px 0 0;color:#c4d8e6}
 .pcs-growth footer.ft .bt{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:44px;padding-top:24px;border-top:1px solid rgba(255,255,255,.18);color:#c4d8e6;font-size:14px}
 .pcs-growth footer.ft .bt span{font-size:16px;color:#c4d8e6}

 /* ══════════ Tablet ══════════ */
 @media(max-width:1000px){
 .pcs-growth .cl-cell{width:calc((100% - 48px) / 4)}
 }
 @media(max-width:900px){
 .pcs-growth section{padding-top:56px;padding-bottom:56px}
 .pcs-growth .pg-hero{padding:48px 0}
 .pcs-growth .pg-hero .hg{grid-template-columns:minmax(0,1fr);gap:32px}
 .pcs-growth .pg-hero .dots{max-width:none}
 .pcs-growth .hero-img{max-width:560px;margin:0 auto}
 .pcs-growth .stk-grid{grid-template-columns:1fr 1fr}
 .pcs-growth .hb{grid-template-columns:minmax(0,1fr);grid-template-rows:none}
 .pcs-growth .hb-card,.pcs-growth .hb-centre{grid-column:auto!important;grid-row:auto!important}
 .pcs-growth .hb-centre{max-width:260px;margin:0 auto;order:-1}
 }
 @media(max-width:860px){
 .pcs-growth .hiw{grid-template-columns:1fr;gap:36px}
 .pcs-growth .hiw-v{max-width:100%;height:240px}
 .pcs-growth .hiw-vp{height:auto;overflow:visible;-webkit-mask-image:none;mask-image:none}
 .pcs-growth .hiw-vp .hiw-l{transform:none!important;transition:none}
 .pcs-growth .hiw-vp .hiw-i[aria-hidden="true"]{display:none}
 .pcs-growth .hiw-vp .hiw-i{height:auto;display:block;overflow:visible}
 .pcs-growth .hiw-vp .hiw-i button{padding:14px 0}
 .pcs-growth .hiw-tx>span{max-width:none}
 .pcs-growth .pf-trk{align-items:flex-start}
 .pcs-growth .pi{flex:0 0 100%;height:auto;padding:0;display:block;border-radius:14px}
 .pcs-growth .pimg{position:static;display:block;width:100%;height:auto;border-radius:14px;box-shadow:0 8px 24px rgba(0,65,104,.14)}
 .pcs-growth .c4{grid-template-columns:1fr;padding:30px 22px;border-radius:28px}
 .pcs-growth .fg4{grid-template-columns:1fr 1fr}
 }
 @media(max-width:800px){
 .pcs-growth .fq2g{grid-template-columns:1fr}
 .pcs-growth .fq2 details{margin-bottom:12px}
 }
 @media(max-width:799px){
 .pcs-growth section.pkg{padding:56px 0}
 .pcs-growth .pkg-w{padding:0 16px}
 .pcs-growth .pkg-sw{height:auto;min-height:0;margin-bottom:18px}
 .pcs-growth .pkg-card{position:relative;top:auto!important;min-height:0;padding:20px;border-radius:26px;transform:none!important}
 .pcs-growth .pkg-pb{grid-template-columns:1fr}
 .pcs-growth .pkg-vis{min-height:220px;order:-1}
 .pcs-growth .pkg-btn{width:100%;padding:12px 16px;font-size:14px}
 .pcs-growth .pkg-btn .btn-santa{top:-20px;right:-6px;width:40px;height:44px}
 }
 @media(min-width:1280px){
 .pcs-growth .fq2 .w{max-width:1320px}
 }

 /* ══════════ Mobile ══════════ */
 @media(max-width:600px){
 .pcs-growth .w{padding-left:16px;padding-right:16px}
 .pcs-growth section .ot{gap:8px;font-size:12px;letter-spacing:.07em}
 .pcs-growth section .ot::before,.pcs-growth section .ot::after{flex-basis:18px}
 .pcs-growth .btn{max-width:100%;gap:8px;padding:11px 16px!important;border-radius:10px;font-size:13px!important}
 .pcs-growth .pg-row .btn{width:100%;justify-content:center;text-align:center}
 .pcs-growth .lg img{height:34px;max-width:130px}
 /* header buttons */
 .pcs-growth .hd .w{height:64px}
 .pcs-growth .hd-cta{gap:8px}
 .pcs-growth .hd-call{width:42px;height:42px;padding:0;border-radius:50%}
 .pcs-growth .hd-call span{display:none}
 .pcs-growth .hd-start{height:42px;padding:0 14px;font-size:14px;gap:6px}
 .pcs-growth .hd-start svg{width:16px;height:16px}
 .pcs-growth .xo{gap:4px 10px;padding:8px 12px;font-size:12.5px}
 .pcs-growth .xo>span[aria-hidden="true"],.pcs-growth .xo-snow{display:none}
 .pcs-growth .snow i:nth-child(even){display:none}
 .pcs-growth .snow b{zoom:.75}
 .pcs-growth .xs{margin:0 auto 26px;padding-left:12px}
 .pcs-growth .xs>span{min-height:56px;padding:10px 14px 10px 56px;border-radius:22px;font-size:12.5px}
 .pcs-growth .xs .xs-santa{width:64px;height:72px}
 .pcs-growth .pg-hero .eb{font-size:12px}
 .pcs-growth .pg-hero .dots{grid-template-columns:1fr;gap:10px;margin-top:22px}
 .pcs-growth .pg-hero .dots span{gap:8px;font-size:14px}
 .pcs-growth .pg-hero .dots span::before{width:7px;height:7px}
 .pcs-growth section.stk{padding:56px 0 60px}
 .pcs-growth .stk-w{padding:0 16px}
 .pcs-growth .stk-grid{grid-template-columns:1fr;gap:12px}
 .pcs-growth .stk-card{padding:22px 20px;border-radius:22px}
 .pcs-growth .stk .stk-lead{margin:18px auto 32px}
 .pcs-growth section.sv{padding:56px 0}
 .pcs-growth .sv p.sv-p2{margin-bottom:32px}
 .pcs-growth .hb-card{padding:20px 18px}
 .pcs-growth .cl-grid{gap:10px}
 .pcs-growth .cl-cell{width:calc((100% - 20px) / 3);height:70px;padding:8px 10px;border-radius:10px}
 .pcs-growth .pfo .w{padding:0 16px}
 .pcs-growth .pf-tabs{gap:8px;margin-bottom:22px}
 .pcs-growth .pf-tabs button{padding:8px 14px;font-size:13px}
 .pcs-growth .pf-nav button{width:40px;height:40px;font-size:16px}
 .pcs-growth .hiw-vp{--ih:146px}
 .pcs-growth .hiw-i{padding-left:16px}
 .pcs-growth .hiw-ic{width:40px;height:40px;border-radius:12px}
 .pcs-growth .hiw-ic img{width:22px;height:22px}
 .pcs-growth .hiw-tx b{font-size:16px}
 .pcs-growth .hiw-tx>span{font-size:14px}
 .pcs-growth .c4{padding:28px 25px}
 .pcs-growth .fc4{padding:22px 16px}
 .pcs-growth .fc4 .btn{padding:11px 16px!important;font-size:14px!important}
 .pcs-growth .fc4 .nv .btn.g{padding:11px 16px!important}
 }
 @media(max-width:520px){
 .pcs-growth .fg4{grid-template-columns:1fr}
 }
 @media(max-width:359px){
 .pcs-growth .hd-start svg{display:none}
 .pcs-growth .pg-hero .dots{gap:10px}
 .pcs-growth .pg-hero .dots span{font-size:13px}
 }

 /* ── Reduced motion ── */
 @media(prefers-reduced-motion:reduce){
 html{scroll-behavior:auto}
 .pcs-growth .mq div,.pcs-growth .tm-tr,.pcs-growth .pg-hero .eb::before{animation:none}
 .pcs-growth .tm-mq{overflow-x:auto}
 .pcs-growth .tm-dup{display:none}
 .pcs-growth .snow{display:none}
 .pcs-growth .stk-card,.pcs-growth .cl-cell,.pcs-growth .cl-cell img{transition:none}
 .pcs-growth .stk-card:hover{transform:none}
 .pcs-growth .pkg-card{transform:none!important}
 .pcs-growth .pf-trk{transition:none!important}
 .pcs-growth .hiw-vp .hiw-l,.pcs-growth .hiw-i,.pcs-growth .hiw-ic,.pcs-growth .hiw-ic img,.pcs-growth .hiw-tx{transition:none}
 .pcs-growth .hb *,.pcs-growth .hb *::before,.pcs-growth .hb *::after{animation:none!important;transition:none!important}
 .pcs-growth .hb.hb-js:not(.hb-in) .hb-card{opacity:1}
 }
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

// Package card images (path inga maathalam)
const OFFER_IMAGES = [
    { src: "/img/landing-page/package/four-offer-1.webp", alt: "Owner opening a new business with laptop and visiting cards", tags: ["Logo & brand", "Website", "Google profile"] },
    { src: "/img/landing-page/package/four-offer-2.webp", alt: "Customer enquiring on phone about a business", tags: ["Google & Meta Ads", "Lead Generation", "Monthly Reports"] },
    { src: "/img/landing-page/package/four-offer-3.webp", alt: "Seller packing products for online orders", tags: ["Amazon", "Flipkart", "Meesho"] },
    { src: "/img/landing-page/package/four-offers-4.webp", alt: "Designer refreshing a brand with colour swatches", tags: ["New logo", "Colours & fonts", "Social profiles"] },
];

// ── Problem section: "Stuck online?" cards [title, text, svg icon] ──
const STUCK = [
    ["No professional website", "Customers can’t find or trust you online.",
        <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>],
    ["Not enough enquiries", "Your site gets visits but few leads.",
        <path d="M4 5h16v11H9l-5 4z" />],
    ["Invisible on Google", "Competitors show up before you do.",
        <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>],
    ["Ads without quality leads", "Campaigns run, but enquiries don’t convert.",
        <path d="M3 12h4l3-8 4 16 3-8h4" />],
    ["Want to sell online", "You’re not sure where to start.",
        <><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M3 4h3l2.5 11h10L21 7H7" /></>],
    ["Brand needs a refresh", "Your identity doesn’t match your quality.",
        <><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></>],
];

// ── Services section: "Everything your business needs to grow online" ──
// [number, title, tagline, description (not shown in hub design), bullets, button]
const SERVICES = [
    ["01", "Build your online presence", "Create a strong digital foundation for your business.",
        "Establish your brand online with professionally designed websites and essential digital branding solutions that help customers discover, understand and connect with your business.",
        ["Business Website Development", "Custom & E-commerce Website Design", "Mobile-Friendly Website Development", "Logo & Graphic Design", "Local SEO & Google Business Profile Setup"],
        "Build My Online Presence"],
    ["02", "Generate quality leads", "Turn your digital presence into business opportunities.",
        "Reach the right audience, improve your online visibility and attract potential customers through strategic digital marketing campaigns designed around your business objectives.",
        ["Google Ads & Meta Ads Management", "Search Engine Optimisation (SEO)", "Answer Engine Optimisation (AEO)", "Generative Engine Optimisation (GEO)", "Social Media Marketing", "Campaign Tracking & Performance Reporting"],
        "Generate More Leads"],
    ["03", "Start selling online", "Take your products to customers across digital platforms.",
        "Build your e-commerce presence and expand your product reach with online store development, marketplace onboarding, product listing optimisation and advertising support.",
        ["E-commerce Website Development", "Amazon, Flipkart & Meesho Marketplace Onboarding", "Product Listing & Page Optimisation", "Amazon Advertising Setup & Management", "Marketplace Management Support"],
        "Start Selling Online"],
    ["04", "Strengthen your brand", "Build a professional brand that customers recognise and trust.",
        "Create a consistent and memorable brand identity with creative design solutions, website improvements and digital branding that reflect your business values and positioning.",
        ["Logo Design & Brand Identity", "Brand Colours & Typography", "Business Cards & Brochure Design", "Website Redesign & Modernisation", "Landing Page Design", "Social Media Profile & Creative Design"],
        "Upgrade My Brand"],
];

// ── Packages: stacking cards ──
const PKG_TRACK = ["pkg_launch", "pkg_leads", "pkg_sell", "pkg_brand"];

// optional GTM click tracking
const track = (cta) => {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "cta_click", cta });
};

// true only till the Christmas offer ends (checked after mount so SSR and browser match)
function useOfferLive() {
    const [live, setLive] = useState(false);
    useEffect(() => { setLive(Date.now() <= OFFER_END.getTime()); }, []);
    return live;
}

// ── Services hub: animated centre + 4 equal-height cards ──
function ServicesHub() {
    const ref = useRef(null);
    const [js, setJs] = useState(false);
    const [seen, setSeen] = useState(false);

    // cards animate only when the section scrolls into view
    useEffect(() => {
        setJs(true);
        const el = ref.current;
        if (!el || !("IntersectionObserver" in window)) { setSeen(true); return; }
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setSeen(true); io.disconnect(); }
        }, { threshold: 0.15 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const card = (i, cls) => {
        const [n, title, tag, , bullets, cta] = SERVICES[i];
        return (
            <div className={"hb-card " + cls}>
                <div className="hb-t"><span className="hb-num">{n}</span><h3>{title}</h3></div>
                <p className="hb-s">{tag}</p>
                <ul>{bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                <a className="hb-btn" href="#audit" onClick={() => track("sv_" + n)}>{cta} <i>→</i></a>
            </div>
        );
    };

    return (
        <div ref={ref} className={"hb" + (js ? " hb-js" : "") + (seen ? " hb-in" : "")}>
            {card(0, "hb-c1")}
            {card(1, "hb-c2")}
            <div className="hb-centre">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Your business grows online">
                    <circle className="hb-spin" cx="100" cy="100" r="96" fill="none" stroke="#5f8eab" strokeDasharray="4 5" />
                    <circle className="hb-rev" cx="100" cy="100" r="76" fill="#134f77" stroke="#ed8337" strokeDasharray="30 20 8 20" />
                    <circle className="hb-pulse" cx="100" cy="100" r="58" fill="#ed8337" />
                    <g fill="#fff">
                        <rect className="hb-grow" x="72" y="86" width="10" height="16" rx="2" />
                        <rect className="hb-grow" style={{ animationDelay: ".3s" }} x="88" y="76" width="10" height="26" rx="2" />
                        <rect className="hb-grow" style={{ animationDelay: ".6s" }} x="104" y="66" width="10" height="36" rx="2" />
                    </g>
                    <path className="hb-bob" d="M118 70l10-8 4 12" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <text x="100" y="122" textAnchor="middle" fontWeight="700" fontSize="13" fill="#fff">Your business</text>
                    <text x="100" y="138" textAnchor="middle" fontWeight="600" fontSize="11" fill="#fff">grows online</text>
                </svg>
            </div>
            {card(2, "hb-c3")}
            {card(3, "hb-c4")}
        </div>
    );
}

function PkgVisual({ index }) {
    const m = OFFER_IMAGES[index];
    const [failed, setFailed] = useState(false);
    return (
        <div className="pkg-vis">
            {!failed && <img src={m.src} alt={m.alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />}
            <div className="pkg-cap">{m.tags.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
    );
}

function PackageStack() {
    const live = useOfferLive();
    const wrapRef = useRef(null);

    // earlier cards shrink slightly as the next card slides over (desktop only)
    useEffect(() => {
        const wrap = wrapRef.current;
        if (!wrap) return;
        const cards = Array.from(wrap.querySelectorAll(".pkg-card"));
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let raf = 0;
        const update = () => {
            raf = 0;
            if (reduce || window.innerWidth < 800) { cards.forEach((c) => { c.style.transform = ""; }); return; }
            cards.forEach((c, i) => {
                const r = c.parentNode.getBoundingClientRect();
                const t = Math.min(1, Math.max(0, ((110 - r.top) / r.height) * 1.4));
                c.style.transform = "scale(" + (1 - t * (cards.length - 1 - i) * 0.03) + ")";
            });
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        update();
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <div className="pkg-stack" ref={wrapRef}>
            {OFFERS.map(([, title, , points, price, button], i) => (
                <div className={"pkg-sw" + (i === OFFERS.length - 1 ? " last" : "")} key={title}>
                    <article className="pkg-card" style={{ top: 100 + i * 26 }}>
                        <div className="pkg-pt">
                            <span className="pkg-pn">{String(i + 1).padStart(2, "0")}</span>
                            <h3>{title}<small>{BEST_FOR[i]}</small></h3>
                            <a className="pkg-btn" href="#audit" onClick={() => track(PKG_TRACK[i])}>{button} →{live && <img className="btn-santa" src={SANTA_IMG} alt="" onError={(e) => { e.currentTarget.style.display = "none"; }} />}</a>
                        </div>
                        <div className="pkg-pb">
                            <div>
                                <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
                                <p className="pkg-pr">
                                    {i === 0 && live ? <><s>₹15,000</s> ₹7,500 onwards</> : price}
                                </p>
                                {i === 0 && live && <span className="pkg-badge">Christmas offer:  <span style={{color: "gold"}}>50% OFF</span>!, ends 31st December</span>}
                                {i === 1 && <p className="pkg-nt">Ad spend is paid separately to the advertising platforms.</p>}
                            </div>
                            <PkgVisual index={i} />
                        </div>
                    </article>
                </div>
            ))}
        </div>
    );
}

// ── Portfolio (swipe / drag + auto slide, infinite loop) ──
// Business Launch Kit images are from your page. The other three packages follow the same naming
// (lead-generation-system-1.webp ...). Change names/paths here if your files are named differently.
const IMG_BASE = "/img/landing-page/package/";
const PORTFOLIO = [
    { n: "Business Launch Kit", slug: "business-launch-kit", c: ["Logo design", "Website", "Google profile", "Basic SEO report", "Brand identity"] },
    { n: "Lead Generation System", slug: "lead-generation-system", c: ["Google ads", "Meta ads", "WhatsApp leads", "Landing page", "Monthly report"] },
    { n: "Sell Online Launch", slug: "sell-online-launch", c: ["Amazon listing", "Flipkart listing", "Meesho store", "Product photos", "A+ content"] },
    { n: "Brand Upgrade", slug: "brand-upgrade", c: ["New logo", "Colours and fonts", "Social posts", "Packaging", "Signboard"] },
];
const SLIDE_MS = 3000; // auto slide gap (milliseconds)
const SETS = 4;        // the slides are repeated 4 times so the loop never runs out

function PortfolioPhoto({ p, i }) {
    const [failed, setFailed] = useState(false);
    if (failed) return null;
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
                        {Array.from({ length: SETS }).map((_, set) => list.map((i) => (
                            <div className="pi" key={set + "-" + i} aria-hidden={set === 1 ? undefined : "true"}>
                                <PortfolioPhoto p={cur} i={i} />
                            </div>
                        )))}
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
            <span><b>CHRISTMAS OFFER: Business Launch Kit at  <span style={{color: "gold", padding:'0 2px'}}>50% OFF</span>!</b> Limited-time offer, ends 31st December.</span>
            <a className="xo-link" href="#audit">Claim Your Offer →</a>
            <span className="xo-snow" aria-hidden="true">❄️</span>
        </div>
    );
}

// ── Christmas pill with Santa (packages section) ──
const SANTA_IMG = "/img/landing-page/package/santa.webp"; // unga Santa image path
function SantaOffer() {
    const [show, setShow] = useState(true);
    useEffect(() => { setShow(Date.now() <= OFFER_END.getTime()); }, []);
    if (!show) return null;
    return (
        <div className="xs">
            <img className="xs-santa" src={SANTA_IMG} alt="" onError={(e) => { e.currentTarget.style.display = "none"; }} />
            <span>CHRISTMAS OFFER: Business Launch Kit at <span style={{color: "gold", padding:'0 10px'}}>50% OFF</span>! Limited-time offer, ends 31st December.</span>
        </div>
    );
}

// ── Header buttons (call + Get Started, no menu) ──
function SiteMenu() {
    return (
        <div className="hd-cta">
            <a className="hd-call" href={PHONE_LINK} onClick={() => track("header_call")} aria-label={"Call " + PHONE}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
                <span>{PHONE}</span>
            </a>
            <a className="hd-start" href="#audit" onClick={() => track("header_get_started")}>
                <span>Free Audit</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
        </div>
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
                  <h1>Build Your Brand. Grow Your Business.  <em>Expand Your Reach.</em></h1>
                  <p>From business launch and branding to digital marketing, lead generation and e-commerce solutions, we help businesses establish a strong online presence, attract the right customers and achieve sustainable growth.</p>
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
            {/* 3 PROBLEM: Stuck online? */}
            <section className="stk" id="problem"><div className="stk-w">
                <div className="ot">Common challenges</div>
                <h2 className="tt">Stuck <span>online?</span></h2>
                <p className="stk-lead">Many businesses struggle to build a strong digital presence, reach the right audience and turn website visitors into customers.</p>
                <div className="stk-grid">
                    {STUCK.map(([title, text, icon]) => (
                        <div className="stk-card" key={title}>
                            <svg className="stk-ic" viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>
                    ))}
                </div>
            </div></section>
            {/* 3b SERVICES: navy hub (animated centre + 4 equal cards) */}
            <section className="sv" id="services"><div className="w">
                <div className="ot">Our solutions</div>
                <h2 className="sv-h2">Everything your business needs <span>to grow online</span></h2>
                <p className="sv-p1">From building a strong digital presence to attracting potential customers and increasing online sales, Priyam Consultancy Services brings together the digital solutions your business needs to grow and compete in today's digital landscape.</p>
                <ServicesHub />
            </div></section>
            {/* 4 PACKAGES: stacking cards */}
            <section className="pkg" id="packages"><div className="pkg-w">
                <div className="ot">Pick your growth package</div>
                <h2 className="pkg-h2">One Business. <span>Four Ways to Grow.</span></h2>
                <p className="pkg-lead">Choose the right solution for where your business is today. Whether you're launching, generating leads, selling online or refreshing your brand, PCS has a solution to help you move forward.</p>
                <SantaOffer />
                <PackageStack />
                <div className="pkg-audit">
                    <Snow count={22} slow={1.2} />
                    <h3>Not sure which package is right for you?</h3>
                    <p>Get a free digital marketing audit. We'll help identify the right starting point for your business.</p>
                    <a className="pkg-btn" href="#audit" onClick={() => track("offers_audit")}>Get My Free Digital Marketing Audit →</a>
                </div>
            </div></section>
            {/* 5 CLIENTS */}
            <section className="lt cl" id="clients"><div className="w">
            <div className="ot">Our Clients</div>
            <h2 className="tt">Trusted by Businesses. <span>Built on Long-Term Partnerships.</span></h2>
            <p className="s">From startups to enterprises, we help businesses strengthen digital presence, improve operations and achieve goals.</p>
            <div className="cl-grid">
                {CLIENTS.map(([src, name]) => <div className="cl-cell" key={src}><img src={src} alt={name} loading="lazy" decoding="async" /></div>)}
            </div>
            </div></section>
            {/* 6 PORTFOLIO */}
            <section className="lt pfo" id="portfolio"><div className="w">
            <div className="ot">OUR WORK</div>
            <h2 className="tt">Ideas Into Impact.  <span>Explore Our Work.</span></h2>
            <p className="s">A look at how we help businesses build stronger brands, establish their digital presence and achieve their business goals.</p>
            <PortfolioCarousel />
            </div></section>
            {/* 7 HOW IT WORKS */}
            <section className="lt hw2" id="how"><div className="w">
            <div className="ot">Simple steps</div>
            <h2 className="tt">How <span>it works</span></h2>
            <p className="s">Getting started is simple. Share your requirements, receive expert recommendations and choose the right solution to grow your business.</p>
            <div className="hiw">
            <div className="hiw-v" aria-hidden="true"><div className="hiw-img"><img src={"/img/landing-page/package/how-it-work.webp"} alt="How it works" decoding="async" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div></div>
            <HowSteps />
            </div></div></section>
            {/* 8 TESTIMONIALS */}
            <section className="lt tm" id="testimonials"><div className="w">
            <div className="ot">CLIENT TESTIMONIALS</div>
            <h2 className="tt">What our <span>clients say</span></h2>
            <p className="s">Hear from the businesses we've worked with and the experiences they've had working with PCS.</p>
            <Testimonials />
            </div></section>
            {/* 9 FAQ */}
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
            {/* 10 CTA */}
            <section className="cw" id="audit"><div className="w"><div className="c4">
                <Snow count={30} slow={1.2} />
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
                    <a href="#packages">Business Launch Kit</a>
                    <a href="#packages">Lead Generation System</a>
                    <a href="#packages">Sell Online Launch</a>
                    <a href="#packages">Brand Upgrade</a>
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