import '../css/pages-common.css';
import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import BlogSection from "../components/BlogSection";
import CTASection from "../components/HomePage/CTA";
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
const banner = "/img/seo.webp";

const PAGE_URL = "https://www.priyamconsultancy.com/search-engine-optimization/";
const META_TITLE = "Best SEO Company in Coimbatore | SEO Experts – PCS";
const META_DESC = "Grow your business with expert SEO services in Coimbatore. PCS offers technical SEO, local SEO, AEO, GEO and data-driven strategies to boost rankings and leads.";
const META_KEYWORDS = "seo company in coimbatore, search engine optimisation consultants, SEO Agency in coimbatore, local search engine optimization, best seo companies in coimbatore, seo optimization agency, seo company, search engine optimization in coimbatore, seo companies for small business";

// ─── Intersection observer hook ──────────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ─── Data ────────────────────────────────────────────────────────────────────
const SERVICES = [
  { num: "01", icon: <img src="/img/icon/svc-seo-audit-strategy.webp" alt="SEO Audit and Strategy" width="33" height="33" />, subtitle: "Fix What's Holding You Back", title: "SEO Audit & Strategy", desc: "We begin with a comprehensive SEO audit and strategic roadmap tailored to your business. Our team identifies technical gaps, keyword opportunities, competitor strategies, and areas affecting organic performance. As a growth-focused SEO company, we create an actionable roadmap to strengthen your website SEO optimization and long-term search visibility." },
  { num: "02", icon: <img src="/img/icon/svc-technical-seo-audit-fixes.webp" alt="Technical SEO" width="33" height="33" />, subtitle: "Fix What's Holding You Back", title: "Technical SEO Audit & Fixes", desc: "We conduct in-depth technical audits to resolve issues affecting website performance, including crawl errors, indexing problems, site speed, broken links, and mobile usability. Our technical approach ensures your website follows essential search engine optimization practices, making it easier for search engines to crawl, understand, and index your pages." },
  { num: "03", icon: <img src="/img/icon/svc-seo-optimization.webp" alt="On-Page SEO" width="33" height="33" />, subtitle: "Optimize What You Already Have", title: "On-Page SEO Optimization", desc: "Our on-page SEO services improve individual website pages through strategic keyword placement, metadata optimization, internal linking, heading structures, content improvements, and user experience enhancements. As a reliable SEO optimization agency, we ensure your website content aligns with search intent and encourages meaningful user engagement." },
  { num: "04", icon: <img src="/img/icon/svc-content-keyword-Strategy.webp" alt="Content and Keyword Strategy" width="33" height="33" />, subtitle: "Content That Attracts and Converts", title: "Content & Keyword Strategy", desc: "We develop data-driven content strategies aligned with your search engine optimization goals. From keyword research and search intent analysis to content planning and optimization, we help businesses create relevant content that attracts qualified traffic, builds topical authority, and supports long-term organic growth." },
  { num: "05", icon: <img src="/img/icon/svc-seo-building.webp" alt="Link Building" width="33" height="33" />, subtitle: "Earn Authority, Not Just Backlinks", title: "Off-Page SEO & Authority Building", desc: "We strengthen your website's authority through ethical link-building strategies, relevant backlinks, brand mentions, and digital outreach. As an experienced SEO company, we focus on improving your website's credibility and authority to help it compete effectively within your industry." },
  { num: "06", icon: <img src="/img/icon/svc-seo-map-ranking.webp" alt="Local SEO" width="33" height="33" />, subtitle: "Win Local Searches, Win Local Customers", title: "Local SEO & Google Maps Ranking", desc: "Our local search engine optimization strategies improve your visibility in location-based searches and Google Maps results. We optimize your Google Business Profile, business information, local citations, and customer reviews to strengthen local presence and encourage calls, enquiries, and store visits." },
  { num: "07", icon: <img src="/img/icon/svc-seo-roi-tracking.webp" alt="SEO Analytics and ROI Tracking" width="33" height="33" />, subtitle: "Know What's Working. And What's Next.", title: "SEO Analytics & ROI Tracking", desc: "We monitor keyword rankings, organic traffic, user behaviour, engagement, and conversion performance through advanced analytics tools. Our transparent reporting helps businesses understand the impact of their search engine optimization efforts, identify improvement opportunities, and make informed marketing decisions." },
  { num: "08", icon: <img src="/img/icon/svc-answer-engine-optimization.webp" alt="Answer Engine Optimization" width="33" height="33" />, subtitle: "Be The Answer, Not Just A Result", title: "Answer Engine Optimization (AEO)", desc: "Our Answer Engine Optimization (AEO) strategies help structure your website content to improve its chances of appearing in featured snippets, voice search results, and AI-generated direct answers. We focus on clear information architecture, question-based content, structured data, and authoritative answers to improve your brand's discoverability." },
  { num: "09", icon: <img src="/img/icon/svc-generative-engine-optimization.webp" alt="Generative Engine Optimization" width="33" height="33" />, subtitle: "Get Found In AI-Powered Search", title: "Generative Engine Optimization (GEO)", desc: "Our Generative Engine Optimization (GEO) strategies strengthen your brand's visibility across AI-powered search experiences. We work on AI-friendly content structuring, brand mentions, entity optimization, and ChatGPT Business Profile updates, including updating relevant business information and brand details, similar to how businesses maintain their Google Business Profile." },
];

const PROCESS_STEPS = [
  { step: "01", title: "Understand", phase: "Discovery Phase", desc: "Before we optimize anything, we dive deep into your business operations and market positioning. We connect with your core team to understand your industry, target customers, revenue goals, and long-term growth vision. This phase helps us identify key performance indicators (KPIs), customer intent, market challenges, and scalable growth opportunities unique to your business.", bullets: [] },
  { step: "02", title: "Diagnose", phase: "Technical Audit", desc: "Our team conducts a detailed audit covering technical SEO, competitor benchmarking, keyword gaps, analytics review, website structure, and overall content health. We identify everything that’s helping or hurting your visibility and search performance. Think of this as your complete SEO health check before we create the right optimization roadmap and growth strategy.", bullets: [] },
  { step: "03", title: "Strategize", phase: "Blueprint Creation", desc: "Based on our findings, we create a tailored SEO blueprint aligned with your business objectives and audience behavior. This includes your most critical fixes, highest-opportunity keywords, content themes, competitor insights, and channel mix. Every action is carefully mapped to achieve measurable business outcomes like traffic growth, better rankings, stronger engagement, and higher conversions.", bullets: [] },
  { step: "04", title: "Deploy", phase: "Full Execution", desc: "Once the strategy is finalized, our execution phase begins with structured implementation across every important SEO layer. From technical fixes and keyword-rich content updates to on-page optimization and website performance improvements, we optimize everything strategically. We also focus on local listings, mobile responsiveness, user experience, and conversion-focused journey.", bullets: [] },
  { step: "05", title: "Track", phase: "Live Monitoring", desc: "We don’t wait for monthly reviews alone to understand what’s working and what needs improvement. Our team continuously tracks real-time metrics including organic traffic, ranking shifts, user behavior, engagement patterns, and conversion signals using advanced analytics dashboards set up from day one. Every insight collected helps us refine strategies, make smarter SEO decisions consistently.", bullets: [] },
];

const HOW_WE_WORK = [
  { icon: <img src="/img/icon/hww-seo-strategy-planning.webp" alt="SEO Strategy and Planning" width="30" height="30" />, title: "SEO Strategy & Planning", desc: "We design custom search engine optimization strategies that align closely with your business objectives, industry landscape, and growth targets. As a trusted SEO optimization agency, we go beyond basic keyword planning by integrating search engine marketing insights, competitor analysis, and user intent mapping.", label: "A", arrowIcon: "✅" },
  { icon: <img src="/img/icon/hww-expert-accountability.webp" alt="Expert Roles and Clear Accountability" width="30" height="30" />, title: "Expert Roles & Clear Accountability", desc: "Our team is built with specialized professionals including technical SEO experts, content strategists, link-building specialists, and analytics professionals. This structured approach allows us to deliver end-to-end search engine optimization digital marketing solutions with precision. As a full-scale SEO company, every aspect of your project is handled with clear ownership.", label: "B", arrowIcon: "🔧" },
  { icon: <img src="/img/icon/hww-review-refine-deliver.webp" alt="Review Refine and Deliver" width="30" height="30" />, title: "Review, Refine & Deliver", desc: "Before any implementation goes live, we conduct rigorous quality checks to ensure alignment with SEO best practices, search engine guidelines, and your brand voice. Our process includes continuous testing, performance tracking, and refinement based on real-time data. Whether it’s on page SEO service, technical fixes, or e-commerce SEO services.", label: "C", arrowIcon: "🎯" },
];

// ─── FAQ data (used for both the UI and the FAQ schema) ──────────────────────
const faqData = [
  { q: "Why Should I Hire PCS for SEO Service in Coimbatore?", a: "Priyam Consultancy Services is an SEO service provider in Coimbatore, which helps businesses increase their online presence and get targeted traffic and leads. At our SEO agency, we have expert search engine optimisation consultants who create customised strategies including technical SEO, keyword analysis, content optimisation, local SEO and build authority." },
  { q: "What Is Included in SEO Marketing Services Provided by You?", a: "SEO marketing services we provide include SEO audit, technical SEO fixes, on-page optimisation, keyword and content strategies, off-page SEO, local search engine optimisation, ranking in Google Maps, SEO metrics tracking, Answer Engine Optimisation (AEO), and Generative Engine Optimisation (GEO)." },
  { q: "What Is Included in E-commerce SEO Services?", a: "E-commerce SEO services include improving online store visibility and rankings through product page optimization, category structure improvement, keyword strategy, technical SEO, product schema optimisation and images optimization. We are one of the best ecommerce SEO companies that help online businesses increase organic traffic and attract potential buyers." },
  { q: "What is Website SEO Optimization and why is it important?", a: "Website SEO optimization consists of improving your website technical structure, content, speed of loading, mobile usability and experience to increase search engine visibility. With a properly optimized website you will be able to make search engines understand your content, increase keyword rankings and attract relevant organic traffic for sustainable growth." },
  { q: "Do you provide Shopify SEO Optimization services?", a: "Yes. Our Shopify SEO optimization strategy includes improving product pages, collection pages, website structure, metadata, internal links, and technical aspects. These optimizations will help Shopify stores increase organic search visibility, attract relevant shoppers and create more conversion opportunities." },
  { q: "What is AI Search Optimization, AEO, and GEO SEO?", a: "AI Search Optimization service will help businesses to enhance their visibility within AI search experience. Answer Engine Optimization (AEO) service includes structuring content for appearing in direct answers, featured snippets and conversational searches. Generative Engine Optimization (GEO) service will help to enhance discoverability of your brand within generative AI platforms. Our GEO activities include ChatGPT business profile optimization, business information optimization and AI-friendly content marketing." },
];

// ─── Schema ──────────────────────────────────────────────────────────────────
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "item": { "@id": "https://www.priyamconsultancy.com/", "name": "Home" } },
    { "@type": "ListItem", "position": 2, "item": { "@id": PAGE_URL, "name": "Search Engine Optimization" } },
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Priyam Consultancy Services",
  "url": "https://www.priyamconsultancy.com/",
  "logo": "https://www.priyamconsultancy.com/img/priyam-consultancy-logo.png",
  "contactPoint": [
    { "@type": "ContactPoint", "telephone": "+91 96774 44048", "contactType": "customer support" },
  ],
  "sameAs": [
    "https://www.facebook.com/profile.php?id=61577125709962",
    "https://www.linkedin.com/company/priyam-consultancy-services/",
    "https://www.instagram.com/priyam_consultancy_services/",
    "https://x.com/services91032",
    "https://g.co/kgs/rdTYdi6",
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  "name": "Search Engine Optimization",
  "serviceType": "SEO Services",
  "url": PAGE_URL,
  "description": "PCS is an award-winning SEO company in India. Search engine visibility for your website is improved with our expert Search Engine Optimization services.",
  "provider": {
    "@type": "Organization",
    "name": "Priyam Consultancy Services",
    "url": "https://www.priyamconsultancy.com/",
    "logo": { "@type": "ImageObject", "url": "https://www.priyamconsultancy.com/img/priyam-consultancy-logo.png" },
  },
  "areaServed": { "@type": "Country", "name": "India" },
};

const productSchema = {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Search Engine Optimization",
  "image": ["https://www.priyamconsultancy.com/img/seo.png"],
  "description": "Best SEO services in Coimbatore offering keyword research, technical SEO, on-page optimization, content strategy, link building, local SEO, ecommerce SEO and search engine ranking improvement solutions.",
  "brand": { "@type": "Brand", "name": "Priyam Consultancy Services" },
  "review": {
    "@type": "Review",
    "reviewRating": { "@type": "Rating", "ratingValue": "4.9", "bestRating": "5", "worstRating": "1" },
    "author": { "@type": "Person", "name": "Admin" },
  },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "4587" },
  "offers": {
    "@type": "Offer",
    "url": PAGE_URL,
    "priceCurrency": "USD",
    "price": "0.00",
    "priceValidUntil": "2027-12-31",
    "itemCondition": "https://schema.org/NewCondition",
    "availability": "https://schema.org/InStock",
    "seller": { "@type": "Organization", "name": "Priyam Consultancy Services" },
  },
};

// FAQ schema is generated from faqData so the page and schema never drift apart
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqData.map(({ q, a }) => ({
    "@type": "Question",
    "name": q,
    "acceptedAnswer": { "@type": "Answer", "text": a },
  })),
};

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero" id="hero">

      {/* LEFT CONTENT */}
      <div className="hero-left">
        <div className="h-badge"><div className="badge-dot" /> SEO Growth</div>
        <h1 className="hero-heading" style={{ fontWeight: '600' }}>
          Expert Search Engine Optimization Consultants for <span className="hl lined" style={{margin: '0'}}>Business Growth</span>
        </h1>
        <p className="hero-sub">
          Whether your website struggles with stagnant traffic, low rankings, or declining enquiries, our search engine optimization services help improve organic visibility and attract the right audience. As a performance-driven SEO company, we combine technical expertise, content strategy, and data-backed execution to turn search visibility into measurable business results.
        </p>
        <div className="hero-actions">
          <a className="btn-fill" href="/contact-us">Explore More <span className="btn-arrow">›</span></a>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="hero-right">
        <img
          src={banner}
          alt="SEO Illustration"
          className="hero-img"
        />
      </div>
    </section>
  );
}

function ServicePanel({ svc, index }) {
  const [ref, visible] = useInView(0.1);
  return (
    <div ref={ref} className={`pcs-svc-panel${visible ? " vis" : ""}`} style={{ transitionDelay: `${0.05 + index * 0.07}s` }}>
      <div className="pcs-sp-ghost">{svc.num}</div>
      <div className="pcs-sp-bottom-line" />
      <div className="pcs-sp-icon-row">
        <span className="pcs-sp-icon-dash" />
        <span className="pcs-sp-icon">{svc.icon}</span>
      </div>
      <div className="pcs-sp-content">
        <div className="pcs-sp-subtitle">{svc.subtitle}</div>
        <h4 className="pcs-sp-title">{svc.title}</h4>
        <div className="pcs-sp-desc">{svc.desc}</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SECTION 2 — ABOUT PCS + FORM
═══════════════════════════════════════════ */

function ApproachSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    msg: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ EMAIL SEND FUNCTION
  const sendEmail = (e) => {
    e.preventDefault();

    const templateParams = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: form.company,
      message: form.msg,
      url: window.location.href,
    };

    emailjs
      .send(
        "service_8xw6k3r",
        "template_jarui36",
        templateParams,
        "XWRnXi4hK2SvmRG3q"
      )
      .then(() => {
        alert("Message Sent Successfully ✅");
        setForm({ name: "", email: "", phone: "", company: "", msg: "" });
      })
      .catch((error) => {
        console.log(error);
        alert("Failed to send ❌");
      });
  };

  return (
    <section className="approach" id="approach">

      <div className="ap2-inner">

        {/* LEFT CONTENT */}
        <div className="ap-left">
          <div className="partners-header1">
            <div className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'start' }}>About PCS</div>
          </div>
          <h2 className="ap2-heading">Strategic SEO Solutions That <span>Turn Visibility Into Growth</span></h2>
          <p className="ap-intro">
            We create customized website SEO optimization strategies tailored to each business instead of following generic SEO methods. Every strategy aligns with your business objectives, audience intent, and competitive market landscape.
          </p>
          <p className="ap-intro">
            As a trusted search engine optimization company, PCS evaluates your complete digital ecosystem, including website performance, customer behaviour, sales funnels, and competitor positioning to identify meaningful growth opportunities.
          </p>
          <p className="ap-intro">
            Our team of search engine optimisation consultants works with startups, SMEs, and established businesses to build scalable SEO strategies. Whether you're looking for an experienced SEO agency in Coimbatore or reliable SEO companies for small business, we focus on improving search visibility, strengthening brand positioning, and generating sustainable organic growth.
          </p>
        </div>

        {/* RIGHT FORM */}
        <div className="ap2-form-wrap">
          <div className="ap2-form-card">
            <div className="ap2-form-eyebrow">
              <span className="ap2-form-eyebrow-line" />Your Growth, Our Mission<span className="ap2-form-eyebrow-line" />
            </div>
            <div className="ap2-form-title">Get Your <span>Free</span> SEO Audit</div>
            <form onSubmit={sendEmail}>
              <div className="ap2-fl-row">
                <div className="ap2-fl-group">
                  <label className="ap2-fl-label">Your Name</label>
                  <div style={{ position: "relative" }}>
                    <span className="ap2-fl-icon">👤</span>
                    <input className="ap2-fl-input" type="text" name="name" placeholder="Full name" value={form.name} onChange={handleChange} required />
                  </div>
                </div>
                <div className="ap2-fl-group">
                  <label className="ap2-fl-label">Company</label>
                  <div style={{ position: "relative" }}>
                    <span className="ap2-fl-icon">🏢</span>
                    <input className="ap2-fl-input" type="text" name="company" placeholder="Company name" value={form.company} onChange={handleChange} />
                  </div>
                </div>
              </div>
              <div className="ap2-fl-group">
                <label className="ap2-fl-label">Email Address</label>
                <div style={{ position: "relative" }}>
                  <span className="ap2-fl-icon">✉️</span>
                  <input className="ap2-fl-input" type="email" name="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="ap2-fl-group">
                <label className="ap2-fl-label">Mobile Number</label>
                <div className="ap2-phone-row">
                  <div className="ap2-phone-flag"><span>📞</span></div>
                  <input className="ap2-fl-input" type="tel" name="phone" placeholder="Mobile number" value={form.phone} onChange={handleChange} maxLength="10" pattern="[0-9]{10}" required />
                </div>
              </div>
              <div className="ap2-fl-group">
                <label className="ap2-fl-label">Message</label>
                <div style={{ position: "relative" }}>
                  <span className="ap2-fl-icon" style={{ top: "0.9rem", transform: "none" }}>💬</span>
                  <textarea className="ap2-fl-textarea" name="msg" placeholder="Tell us about your SEO goals..." value={form.msg} onChange={handleChange} />
                </div>
              </div>
              <button type="submit" className="ap2-submit">
                Get Free SEO Audit <span className="ap2-submit-arrow">›</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="pcs-svc">
      <div className="pcs-svc-dots" />
      <div className="pcs-svc-glow pcs-ssvg1" />
      <div className="pcs-svc-glow pcs-ssvg2" />
      <div className="pcs-svc-hdr">
        <div className="partners-header1" style={{ textAlign: 'center' }}>
          <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>Our Specialized SEO Marketing Services</h2>
        </div>
        <h3 className="pcs-svc-h2">Turn Search Visibility Into <span>Traffic, Leads &amp; Conversions</span></h3>
        <p className="pcs-svc-sub">As a results-driven SEO optimization service provider, PCS crafts tailored strategies that align with your brand’s growth stage and market dynamics.</p>
      </div>
      <div className="pcs-svc-panels">
        {SERVICES.map((svc, i) => <ServicePanel key={svc.num} svc={svc} index={i} />)}
      </div>
    </section>
  );
}

function ProcessStep({ step, index }) {
  const [ref, visible] = useInView(0.1);
  const isEven = index % 2 === 1;
  return (
    <div ref={ref} className={`pcs-tp-step${visible ? " tp-vis" : ""}`}>
      {isEven ? (
        <>
          <div className="pcs-tp-text-side">
            <p className="pcs-tp-desc">{step.desc}</p>
            <div className="pcs-tp-bullets">{step.bullets.map(b => <span key={b} className="pcs-tp-bullet">{b}</span>)}</div>
          </div>
          <div className="pcs-tp-num-side">
            <div className="pcs-tp-bg-num">{step.step}</div>
            <div className="pcs-tp-step-index">Step — {step.step}</div>
            <h4 className="pcs-tp-step-title">{step.title}</h4>
            <div className="pcs-tp-phase">{step.phase}</div>
          </div>
        </>
      ) : (
        <>
          <div className="pcs-tp-num-side">
            <div className="pcs-tp-bg-num">{step.step}</div>
            <div className="pcs-tp-step-index">Step — {step.step}</div>
            <h4 className="pcs-tp-step-title">{step.title}</h4>
            <div className="pcs-tp-phase">{step.phase}</div>
          </div>
          <div className="pcs-tp-text-side">
            <p className="pcs-tp-desc">{step.desc}</p>
            <div className="pcs-tp-bullets">{step.bullets.map(b => <span key={b} className="pcs-tp-bullet">{b}</span>)}</div>
          </div>
        </>
      )}
    </div>
  );
}

function Process() {
  return (
    <section className="pcs-tp-section">
      <div className="pcs-tp-cross" />
      <div className="pcs-tp-header">
        <div className="partners-header1" style={{ textAlign: 'center' }}>
          <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>Our SEO Execution Process</h2>
        </div>
        <h3 className="pcs-tp-h2">Precise SEO Execution,<em> Backed by Data and Strategy</em></h3>
        <p className="pcs-tp-sub">Our SEO process at Priyam Consultancy Services is structured to meet the unique objectives of your business, step-by-step. From audits to content, everything we do is strategic, measurable, and customized.</p>
      </div>
      <div className="pcs-tp-body">
        {PROCESS_STEPS.map((step, i) => <ProcessStep key={step.step} step={step} index={i} />)}
      </div>
    </section>
  );
}

function HowWeWorkItem({ item }) {
  const [ref, visible] = useInView(0.12);
  return (
    <div ref={ref} className={`pcs-hww-arrow-item${visible ? " hww-vis" : ""}`}>
      <div className="pcs-hww-card">
        <div className="pcs-hww-icon-wrap">{item.icon}</div>
        <h4 className="pcs-hww-card-title">{item.title}</h4>
        <div className="pcs-hww-card-desc">{item.desc}</div>
      </div>
    </div>
  );
}

function HowWeWork() {
  return (
    <section className="pcs-hww">
      <div className="pcs-hww-dot-grid" />
      <div className="pcs-hww-glow pcs-hww-glow-1" />
      <div className="pcs-hww-glow pcs-hww-glow-2" />
      <div className="pcs-hww-header">
        <div className="partners-header1" style={{ textAlign: 'center' }}>
          <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>How We Work</h2>
        </div>
        <h3 className="pcs-hww-h2">Plan With <span>Purpose.</span> Execute With <span>Precision.</span></h3>
      </div>
      <div className="pcs-hww-arrows-wrap">
        <div className="pcs-hww-arrow-track">
          {HOW_WE_WORK.map(item => <HowWeWorkItem key={item.label} item={item} />)}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };
  return (
    <section className="faq-section" style={{ padding: '80px 0 0' }}>
      <div className="partners-header2" style={{ textAlign: 'center', marginTop: '20px' }}>
        <h4 className="partners-eyebrow">Frequently Asked Questions</h4>
      </div>
      <div className="container">
        {/* TITLE */}
        <div className="faq-head">
          <h3 className="faq-h3">Queries That Could <span>Hold You Back</span></h3>
        </div>
        {/* FAQ GRID */}
        <div className="faq-wrapper">

          {/* LEFT COLUMN */}
          <div className="faq-col">
            {faqData.slice(0, 3).map((item, i) => (
              <div className="faq-item" key={i}>
                <div className="faq-question" onClick={() => toggle(i)}>
                  <span>{item.q}</span>
                  <span className="icon">{active === i ? "−" : "+"}</span>
                </div>
                {active === i && (
                  <div className="faq-answer">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div className="faq-col">
            {faqData.slice(3, 6).map((item, i) => (
              <div className="faq-item" key={i + 3}>
                <div className="faq-question" onClick={() => toggle(i + 3)}>
                  <span>{item.q}</span>
                  <span className="icon">{active === i + 3 ? "−" : "+"}</span>
                </div>
                {active === i + 3 && (
                  <div className="faq-answer">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Root Component ───────────────────────────────────────────────────────────
export default function PcsSeoPage() {
  return (
    <Layout>
      <div className="pg-seo">
        {/* Fix: long service descriptions were getting cut off in the hover panels */}
        <style>{`
          /* Panel: content sits at the bottom, grows upward on hover, never clipped */
          .pg-seo .pcs-svc-panel {
            position: relative;
            display: flex !important;
            flex-direction: column !important;
            justify-content: flex-end !important;
            height: auto !important;
            // min-height: 520px;
            overflow: hidden;
          }
          .pg-seo .pcs-sp-icon-row {
            position: static !important;
            top: auto !important;
            transform: none !important;
            flex-shrink: 0;
          }
          .pg-seo .pcs-sp-content {
            position: static !important;
            top: auto !important;
            bottom: auto !important;
            transform: none !important;
            height: auto !important;
            max-height: none !important;
            overflow: visible !important;
          }
          /* Description: collapsed by default, fully expands on hover */
          .pg-seo .pcs-sp-desc {
            display: block !important;
            -webkit-line-clamp: unset !important;
            line-clamp: unset !important;
            max-height: 0 !important;
            opacity: 0;
            overflow: hidden !important;
            transition: max-height .45s ease, opacity .3s ease;
          }
          .pg-seo .pcs-svc-panel:hover .pcs-sp-desc,
          .pg-seo .pcs-svc-panel:focus-within .pcs-sp-desc {
            max-height: 700px !important;
            opacity: 1;
          }
          /* Touch / small screens: no hover, so always show the text */
          @media (hover: none), (max-width: 991px) {
            .pg-seo .pcs-svc-panel { min-height: 0; }
            .pg-seo .pcs-sp-desc { max-height: none !important; opacity: 1; }
          }
        `}</style>
        <Head>
          <title>{META_TITLE}</title>
          <meta name="description" content={META_DESC} />
          <meta name="keywords" content={META_KEYWORDS} />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href={PAGE_URL} />
          {/* Open Graph */}
          <meta property="og:title" content={META_TITLE} />
          <meta property="og:description" content={META_DESC} />
          <meta property="og:type" content="website" />
          <meta property="og:url" content={PAGE_URL} />
          <meta property="og:image" content="https://www.priyamconsultancy.com/img/seo.png" />
          {/* Twitter Card */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={META_TITLE} />
          <meta name="twitter:description" content={META_DESC} />
          <meta name="twitter:image" content="https://www.priyamconsultancy.com/img/seo.png" />
          {/* Schema */}
          <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
          <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
          <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
          <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
          <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        </Head>
        <Hero />
        <ApproachSection />
        <Services />
        <Process />
        <HowWeWork />
        <FAQSection />
        <BlogSection />
        <CTASection />
      </div>
    </Layout>
  );
}