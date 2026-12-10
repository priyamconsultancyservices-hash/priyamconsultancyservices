import '../css/pages-common.css';
import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import BlogSection from "../components/BlogSection";
import CTASection from "../components/HomePage/CTA";
const banner = "/img/graphic-design.webp";
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';

const PAGE_URL = "https://www.priyamconsultancy.com/graphic-design/";
const META_TITLE = "Graphic Design Company in Coimbatore | PCS";
const META_DESC = "PCS offers graphic design services in Coimbatore, including logo design, brand kits, brochures, social media creatives and packaging design.";
const META_KEYWORDS = "Graphic Design, Graphic Design Company, Graphic Design Services, Logo Design, Branding Agency, Graphic Design Agency, Logo Design Agency, Logo Design Services, Graphic Design in Coimbatore, Graphic Design Company in Coimbatore, Graphic Design Services in Coimbatore, Logo Design in Coimbatore, Brochure Design, Brochure Design for Manufacturers, Brand Kit, Logo Design Agency in Coimbatore";

// ─── useInView hook ───────────────────────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ─── Data ─────────────────────────────────────────────────────────────────────
// NOTE: icons for 03–06 reuse existing files; swap in dedicated icons when ready.
const SERVICES = [
  { num: "01", icon: <img src="/img/icon/svc-logo-design.webp" alt="Logo Design" width="34" height="34" />, subtitle: "Brand Presence", title: "Logo Design", desc: "Build a powerful identity with our logo design agency services. We create distinctive logos and a brand kit, including colour palette, typography, and usage guidelines, so your brand stays consistent everywhere." },
  { num: "02", icon: <img src="/img/icon/svc-business-cards-brochure.webp" alt="Business Cards and Brochure Design" width="34" height="34" />, subtitle: "Visual Identity", title: "Business Cards & Brochure Design", desc: "Strengthen your brand with professional graphic design for business cards and brochures. Our brochure design for manufacturers presents product ranges, specifications, and capabilities clearly, helping buyers and distributors trust your business." },
  { num: "03", icon: <img src="/img/icon/svc-social-media-graphics.webp" alt="Social Media Banners and Posters" width="34" height="34" />, subtitle: "Paid Campaigns", title: "Social Media Banners & Posters", desc: "Capture attention with high-performing social media graphic design. From banners and posters to ad creatives, we create engaging visuals that boost visibility, drive engagement, and strengthen your brand on every platform." },
  { num: "04", icon: <img src="/img/icon/svc-poster-banner.webp" alt="Marketplace Product Listing Images" width="34" height="34" />, subtitle: "Community Building", title: "Marketplace Product Listing Images", desc: "Win more clicks on Amazon, Flipkart, and Meesho with listing images that convert. Our graphic design team creates infographics and feature callouts that follow marketplace requirements and help shoppers decide faster." },
  { num: "05", icon: <img src="/img/icon/svc-presentation-design.webp" alt="Product Packaging Design" width="34" height="34" />, subtitle: "Partnerships", title: "Product Packaging Design", desc: "Make your product stand out on the shelf and in the unboxing. As a graphic design company, we design packaging, labels, and box layouts that communicate your brand and stay print-ready." },
  { num: "06", icon: <img src="/img/icon/svc-website-app-graphics.webp" alt="Website and Landing Page UI/UX Design" width="34" height="34" />, subtitle: "Insights & ROI", title: "Website & Landing Page UI/UX Design", desc: "Enhance user experience with conversion-focused UI/UX design for your website and landing pages. We create clear, modern layouts, UI visuals, icons, and banners that keep your brand consistent across every device." },
];

const PROCESS_STEPS = [
  { step: "01", title: "Discover", phase: "Brand Audit", desc: "Before any designs take shape, we dive deep into your brand identity and business vision. We explore your business goals, target audience, industry landscape, competitor positioning, and brand personality thoroughly. This discovery phase ensures our creative design services are built on insights, strategy, and audience understanding — so every visual element aligns perfectly with your message, values, and market expectations.", bullets: [] },
  { step: "02", title: "Research & Analyze", phase: "Custom Roadmap", desc: "We study competitors, audit existing brand assets, and analyze current market and design trends to identify opportunities for visual differentiation. From typography and colour psychology to layout preferences, user behavior, and platform-specific creative expectations, we gather the insights needed to create visuals that stand out, communicate effectively, and resonate strongly with your target audience. This research-driven approach helps ensure every design element aligns with your brand identity across digital and marketing platforms.", bullets: [] },
  { step: "03", title: "Strategize", phase: "Content Production", desc: "With clear insights and research in hand, we craft a custom design strategy tailored to your business objectives and branding goals. Whether it’s logo design, marketing collateral, presentation materials, or social media creatives, we define the visual style, layout direction, messaging tone, and creative framework. Every design decision is made strategically to strengthen brand identity, improve recognition, increase engagement, and build long-term trust.", bullets: [] },
  { step: "04", title: "Create & Refine", phase: "Full Execution", desc: "Our graphic design company brings the strategy to life by transforming concepts into compelling and impactful visual experiences. Through collaborative discussions and iterative refinements, we explore multiple design directions, gather your feedback carefully, and fine-tune every detail until the final output feels perfect. We balance creativity, usability, consistency, and functionality to ensure every asset performs effectively across both digital and print platforms.", bullets: [] },
  { step: "05", title: "Deliver & Evolve", phase: "Continuous Growth", desc: "Once finalized, we deliver print-ready and web-optimized design assets in all required formats for seamless business usage. But our support doesn’t stop there — we continue assisting with ongoing design updates, campaign creatives, seasonal refreshes, and brand adaptations as your business grows and evolves. This ensures your visual identity remains modern, consistent, relevant, and impactful across every customer touchpoint.", bullets: [] },
];

const HOW_WE_WORK = [
  { icon: <img src="/img/icon/hww-brand-design-strategy.webp" alt="Brand-Specific Design Strategy" width="28" height="28" />, title: "Brand-Specific Design Strategy", desc: "As a strategic graphic design company, we create tailored graphic design solutions aligned with your brand identity, audience insights, and business goals to maximize impact." },
  { icon: <img src="/img/icon/hww-creative-team.webp" alt="Cross-Functional Creative Team" width="28" height="28" />, title: "Cross-Functional Creative Team", desc: "Our graphic design services are powered by designers, branding experts, and strategists collaborating to deliver cohesive, high-quality visual communication that strengthens your brand presence." },
  { icon: <img src="/img/icon/hww-result-focused.webp" alt="Result-Focused Creativity" width="28" height="28" />, title: "Result-Focused Creativity", desc: "We combine creativity with performance, ensuring every graphic design enhances engagement, and drives measurable growth through visually compelling and strategically crafted designs." },
];

// FAQ data is used for both the UI and the FAQ schema
const faqData = [
  { q: "Does hiring a Graphic Design Company in Coimbatore change my business identity?", a: "Yes, a professional graphic design company enhances your identity through consistent, strategic graphic design that reflects your brand values and vision, from your logo to your packaging and marketplace visuals." },
  { q: "What services does your Graphic Design Company in Coimbatore offer?", a: "Our graphic design services include logo design, brand kit creation, brochure design for manufacturers, social media graphic design, marketplace product listing images, product packaging design, and website and landing page UI/UX design." },
  { q: "Can you improve existing designs?", a: "Yes, our Graphic Design Company in Coimbatore can refine and enhance your existing logos, brochures, social media banners, listing images, and packaging while maintaining brand consistency." },
  { q: "Why is branding important for my business?", a: "Strong graphic design builds trust, recognition, and emotional connection, helping your brand stand out on shelves, marketplaces, social media, and your website." },
  { q: "How do I choose the right graphic design strategy?", a: "Our Graphic Design Company in Coimbatore guides you based on goals, audience, and industry insights, whether you need a new brand identity, marketplace visuals, or product packaging." },
  { q: "How long does logo design take?", a: "As a professional logo design agency, we typically deliver logo concepts within 3–5 working days, depending on project scope. Timelines for brochures, packaging, and UI/UX design vary with scope." },
];

// ─── Schema ───────────────────────────────────────────────────────────────────
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "item": { "@id": "https://www.priyamconsultancy.com/", "name": "Home" } },
    { "@type": "ListItem", "position": 2, "item": { "@id": PAGE_URL, "name": "Graphic Design" } },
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
  "name": "Graphic Design Services",
  "serviceType": "Graphic Design Services",
  "url": PAGE_URL,
  "description": "Priyam Consultancy provides professional graphic design services including logo design, social media creatives, branding materials, marketing designs, business brochures and visual branding solutions across India.",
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
  "name": "Graphic Design",
  "image": ["https://www.priyamconsultancy.com/img/graphic-design.png"],
  "description": "Best graphic design services in Coimbatore offering logo design, brand identity design, social media creatives, brochure design, presentation design, marketing materials and visual branding solutions.",
  "brand": { "@type": "Brand", "name": "Priyam Consultancy Services" },
  "review": {
    "@type": "Review",
    "reviewRating": { "@type": "Rating", "ratingValue": "4.9", "bestRating": "5", "worstRating": "1" },
    "author": { "@type": "Person", "name": "Admin" },
  },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "4916" },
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

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqData.map(({ q, a }) => ({
    "@type": "Question",
    "name": q,
    "acceptedAnswer": { "@type": "Answer", "text": a },
  })),
};

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero" id="hero">

      {/* LEFT CONTENT */}
      <div className="hero-left">
        <div className="h-badge"><div className="badge-dot" />Creative Design</div>
        <h1 className="hero-heading" style={{ fontWeight: '600' }}>
          Graphic Design Company for <span className="hl lined" style={{ margin: '0' }}>Logos, Brand Kits</span> &amp; Creative Visuals
        </h1>
        <p className="hero-sub" style={{ margin: '0' }}>
          As a leading Graphic Design Company in Coimbatore, PCS transforms ideas into impactful visuals that define your brand identity. Our graphic design approach blends creativity with strategy to craft logos, social media creatives, and brand assets that capture attention. We go beyond aesthetics — our graphic design services ensure consistency, recognition, and strong brand recall.
        </p>
        <div className="hero-actions">
          <a className="btn-fill" href="/contact-us">Explore More <span className="btn-arrow">›</span></a>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="hero-right">
        <img
          src={banner}
          alt="Graphic Design Illustration"
          className="hero-img"
        />
      </div>
    </section>
  );
}

// ─── Approach + Form ──────────────────────────────────────────────────────────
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
        <div className="ap-left">
          <div className="partners-header1">
            <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>Our Approach in</h2>
          </div>
          <h3 className="ap2-heading">Creative Designs that <span>Speak Your Brand</span> </h3>
          <p className="ap-intro">
            Looking to elevate your visual identity and strengthen brand perception across digital platforms? PCS delivers purpose-driven graphic design solutions focused on clear communication, strong branding, and meaningful audience engagement.
          </p>
          <p className="ap-intro">
            Every design we create reflects your brand personality, business positioning, and audience expectations accurately. As a trusted graphic design company, we ensure visuals align strategically with your marketing and business goals.
          </p>
          <p className="ap-intro">
            From brand identity creation to social media graphic design, we deliver cohesive visuals across platforms. Our graphic design services focus on creativity, clarity, consistency, and building a memorable market presence.
          </p>
        </div>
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

// ─── Services ─────────────────────────────────────────────────────────────────
function ServicePanel({ svc, index }) {
  const [ref, visible] = useInView(0.1);
  return (
    <div ref={ref} className={`smm-svc-panel${visible ? " vis" : ""}`} style={{ transitionDelay: `${0.05 + index * 0.07}s` }}>
      <div className="smm-sp-slash" />
      <div className="smm-sp-ghost">{svc.num}</div>
      <div className="smm-sp-bottom-line" />
      <div className="smm-sp-icon-row">
        <span className="smm-sp-icon-dash" />
        <span className="smm-sp-icon">{svc.icon}</span>
      </div>
      <div className="smm-sp-content">
        <div className="smm-sp-subtitle">{svc.subtitle}</div>
        <h4 className="smm-sp-title">{svc.title}</h4>
        <div className="smm-sp-desc">{svc.desc}</div>
      </div>
    </div>
  );
}

function Services() {
  return (
    <section className="smm-svc">
      <div className="smm-svc-dots" />
      <div className="smm-svc-glow smm-ssvg1" />
      <div className="smm-svc-glow smm-ssvg2" />
      <div className="smm-svc-hdr">
        <div className="partners-header1" style={{ textAlign: 'center' }}>
          <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>Our Specialized Graphic Design Services</h2>
        </div>
        <h3 className="smm-svc-h2">Pixel Perfect. <span> <i>Purpose Driven. </i></span>Brand Defining</h3>
        <p className="smm-svc-sub">
          As a professional graphic design company, PCS delivers high-impact graphic design services tailored to your brand identity and business goals.
        </p>
      </div>
      <div className="smm-svc-panels">
        {SERVICES.map((svc, i) => <ServicePanel key={svc.num} svc={svc} index={i} />)}
      </div>
    </section>
  );
}

// ─── Process ──────────────────────────────────────────────────────────────────
function ProcessStep({ step, index }) {
  const [ref, visible] = useInView(0.1);
  const isEven = index % 2 === 1;
  return (
    <div ref={ref} className={`smm-tp-step${visible ? " tp-vis" : ""}`}>
      {isEven ? (
        <>
          <div className="smm-tp-text-side">
            <p className="smm-tp-desc">{step.desc}</p>
            <div className="smm-tp-bullets">{step.bullets.map(b => <span key={b} className="smm-tp-bullet">{b}</span>)}</div>
          </div>
          <div className="smm-tp-num-side">
            <div className="smm-tp-bg-num">{step.step}</div>
            <div className="smm-tp-step-index">Step — {step.step}</div>
            <h4 className="smm-tp-step-title">{step.title}</h4>
            <div className="smm-tp-phase">{step.phase}</div>
          </div>
        </>
      ) : (
        <>
          <div className="smm-tp-num-side">
            <div className="smm-tp-bg-num">{step.step}</div>
            <div className="smm-tp-step-index">Step — {step.step}</div>
            <h4 className="smm-tp-step-title">{step.title}</h4>
            <div className="smm-tp-phase">{step.phase}</div>
          </div>
          <div className="smm-tp-text-side">
            <p className="smm-tp-desc">{step.desc}</p>
            <div className="smm-tp-bullets">{step.bullets.map(b => <span key={b} className="smm-tp-bullet">{b}</span>)}</div>
          </div>
        </>
      )}
    </div>
  );
}

function Process() {
  return (
    <section className="smm-tp-section">
      <div className="smm-tp-cross" />
      <div className="smm-tp-header">
        <div className="partners-header1" style={{ textAlign: 'center' }}>
          <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>Our Proven Creative Design Process</h2>
        </div>
        <h3 className="smm-tp-h2">Crafted for Impact, <em> <i>Aligned with Vision</i> </em></h3>
        <p className="smm-tp-sub">
          Every graphic design project begins with strategy and ends with measurable impact. As a trusted graphic design company, our process ensures every visual communicates effectively and strengthens your brand identity.
        </p>
      </div>
      <div className="smm-tp-body">
        {PROCESS_STEPS.map((step, i) => <ProcessStep key={step.step} step={step} index={i} />)}
      </div>
    </section>
  );
}

// ─── How We Work ──────────────────────────────────────────────────────────────
function HowWeWorkItem({ item }) {
  const [ref, visible] = useInView(0.12);
  return (
    <div ref={ref} className={`smm-hww-arrow-item${visible ? " hww-vis" : ""}`}>
      <div className="smm-hww-card">
        <div className="smm-hww-icon-wrap">{item.icon}</div>
        <h4 className="smm-hww-card-title">{item.title}</h4>
        <div className="smm-hww-card-desc">{item.desc}</div>
      </div>
    </div>
  );
}

function HowWeWork() {
  return (
    <section className="smm-hww">
      <div className="smm-hww-dot-grid" />
      <div className="smm-hww-glow smm-hww-glow-1" />
      <div className="smm-hww-glow smm-hww-glow-2" />
      <div className="smm-hww-header">
        <div className="partners-header1" style={{ textAlign: 'center' }}>
          <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>Our Focus on Your Brand Through Creative Design</h2>
        </div>
        <h3 className="smm-hww-h2">Visualize Ideas. <span><i>Elevate Identity.  </i></span> Inspire Action.</h3>
      </div>
      <div className="smm-hww-arrows-wrap">
        <div className="smm-hww-arrow-track">
          {HOW_WE_WORK.map(item => <HowWeWorkItem key={item.title} item={item} />)}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQSection() {
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };
  return (
    <section className="faq-section" style={{ padding: '80px 0 0' }}>
      <div className="partners-header2" style={{ textAlign: 'center', marginTop: '20px' }}>
        <h2 className="partners-eyebrow">Frequently Asked Questions</h2>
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
export default function PcsGraphicDesignPage() {
  return (
    <Layout>
      <div className="pg-graphic-design">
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
          <meta property="og:image" content="https://www.priyamconsultancy.com/img/graphic-design.png" />
          {/* Twitter Card */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={META_TITLE} />
          <meta name="twitter:description" content={META_DESC} />
          <meta name="twitter:image" content="https://www.priyamconsultancy.com/img/graphic-design.png" />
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