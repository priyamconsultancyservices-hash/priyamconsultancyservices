import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import CTASection from "../components/HomePage/CTA";
import BlogSection from "../components/BlogSection";
import Layout from '@theme/Layout';
const banner = "/img/shopify-website.webp";
import Head from '@docusaurus/Head';

const PAGE_URL = "https://www.priyamconsultancy.com/shopify-website-development/";
const IMAGE_URL = "https://www.priyamconsultancy.com/img/shopify.png";
const META_TITLE = "Shopify Development Company in Coimbatore | Priyam Consultancy";
const META_DESC = "Turn your e-commerce idea into a successful online store! Expert Shopify website development in Coimbatore with custom designs and seamless shopping experiences.";
const META_KEYWORDS = "shopify website design, shopify website development services, shopify website design services, shopify ecommerce website development, shopify website development company india, shopify website development company coimbatore, Static website, business website, Website Development";

// ─── Data ────────────────────────────────────────────────────────────────────
const offerData = [
  { img: "/img/icon/shopify-design.webp", label: "Responsive Design", title: "Professional Shopify Website Design", desc: "We create high-performing Shopify website design solutions customized to your products, brand positioning, and customer journey — ensuring strong visual appeal and higher conversion rates.", tags: ["Customized", "Engaging", "Branded", "ConversionFocused"] },
  { img: "/img/icon/shopify-store.webp", label: "Store Setup", title: "Complete Store Setup", desc: "From domain configuration to product uploads, collections, payment gateway integration, and shipping setup, we provide end-to-end Shopify store setup services for a seamless launch.", tags: ["Configured", "Integrated", "Organized", "LaunchReady"] },
  { img: "/img/icon/shopify-ecommerce.webp", label: "Ecommerce", title: "Shopify Ecommerce Website Development", desc: "Our Shopify development company approach supports all models with custom pricing structures, app integrations, automation workflows, and scalable architecture.", tags: ["Scalable", "Automated", "Flexible", "Optimized"] },
  { img: "/img/icon/shopify-seo.webp", label: "SEO Services", title: "SEO Services & Optimization", desc: "We implement technical SEO, structured metadata, speed optimization, schema configuration, and analytics integration to improve search visibility and organic growth.", tags: ["Visible", "Optimized", "Structured", "SearchFriendly"] },
  { img: "/img/icon/shopify-maintenance.webp", label: "Maintenance", title: "Ongoing Support & Maintenance", desc: "As a reliable Shopify development company in Coimbatore, we offer continuous updates, troubleshooting, performance monitoring, and strategic improvements for long-term business scalability.", tags: ["Reliable", "Consistent", "Supportive", "Maintained"] },
];

const nodePositions = [
  { top: "5%", left: "50%" },
  { top: "22%", left: "87%" },
  { top: "73%", left: "82%" },
  { top: "73%", left: "18%" },
  { top: "22%", left: "13%" },
];

const connectorAngles = [-90, -18, 54, 126, 198];

const includedData = [
  { num: "01", icon: "/img/icon/shopify-strategy.webp", title: "Business Strategy & Planning", desc: "We analyze your products, target audience, revenue model, and competition to define a conversion-focused Shopify architecture aligned with measurable growth goals, so every decision supports real sales." },
  { num: "02", icon: "/img/icon/shopify-store-design.webp", title: "Custom Shopify Store Design", desc: "Structured collections, intelligent navigation systems, optimized product pages, mobile-responsive layouts, and conversion-driven checkout flow enhance user experience and purchasing efficiency, helping browsing visitors become loyal buyers." },
  { num: "03", icon: "/img/icon/shopify-payment.webp", title: "Secure Payment & App Integration", desc: "We integrate trusted payment gateways, shipping solutions, CRM tools, marketing apps, and third-party integrations to streamline operations for a safe and smooth checkout." },
  { num: "04", icon: "/img/icon/shopify-seo-services.webp", title: "SEO Services", desc: "On-page SEO configuration, structured data implementation, speed enhancement, keyword mapping, and analytics setup improve search rankings and performance tracking, so your store attracts qualified buyers." },
  { num: "05", icon: "/img/icon/shopify-performance.webp", title: "Performance & Scalability Optimization", desc: "Database structuring, app performance audits, cloud scalability readiness, and checkout optimization ensure long-term operational efficiency and reliability as your catalog and traffic grow." },
];

const processSteps = [
  { num: "01", icon: "/img/icon/shopify-planning.webp", title: "Requirement Analysis & Planning", desc: "We understand your brand positioning, operational requirements, competitors, and business objectives to define a scalable Shopify development roadmap." },
  { num: "02", icon: "/img/icon/shopify-architecture.webp", title: "Store Architecture & Wireframing", desc: "Structured layouts and customer-focused navigation flows are designed to enhance engagement and maximize conversions." },
  { num: "03", icon: "/img/icon/shopify-web-store-design.webp", title: "Shopify Website Design & Development", desc: "We develop responsive Shopify websites using clean code customization, theme optimization, and scalable integrations." },
  { num: "04", icon: "/img/icon/shopify-payment-gateway.webp", title: "App & Integration Setup", desc: "Payment gateways, shipping systems, CRM tools, marketing automation platforms, and analytics integrations are configured seamlessly." },
  { num: "05", icon: "/img/icon/shopify-testing.webp", title: "Testing & Optimization", desc: "Comprehensive testing ensures checkout performance, mobile responsiveness, speed optimization, and secure transaction validation." },
  { num: "06", icon: "/img/icon/shopify-launch.webp", title: "Launch & Post-Launch Support", desc: "Ongoing SEO services, updates, monitoring, and maintenance ensure consistent growth and operational stability." },
];

const whyData = [
  { icon: "/img/icon/shopify-feat1.webp", title: "Custom Shopify Website Design", desc: "Strategic, conversion-focused Shopify website design services tailored to your brand identity, product structure, and target audience behavior." },
  { icon: "/img/icon/shopify-feat2.webp", title: "Complete Store Setup", desc: "End-to-end Shopify store setup including theme customization, product configuration, collections structuring, tax setup, and payment integration." },
  { icon: "/img/icon/shopify-feat3.webp", title: "Scalable Architecture", desc: "As a flexible Shopify development company, we support B2B, B2C, and D2C business models with automation capabilities and growth-ready infrastructure." },
  { icon: "/img/icon/shopify-feat4.webp", title: "Advanced SEO Services", desc: <>Technical <a className="pg-wd-link" href="/search-engine-optimization/">SEO</a> implementation, speed optimization, structured metadata, analytics tracking, and performance monitoring for improved visibility and sustainable traffic growth.</> },
];

// FAQ data is used for both the UI and the FAQ schema
const faqData = [
  { q: "What is Shopify website design?", a: "Shopify website design refers to creating a visually appealing, user-friendly, and conversion-focused online store using the Shopify platform." },
  { q: "How do I choose the right Shopify development company?", a: "Look for a Shopify development company with proven store design experience, clear project timelines, and strong SEO and integration skills. Check its portfolio, ask about post-launch support, and make sure it understands your products and customers so the store is built to convert." },
  { q: "Do you provide custom Shopify store design?", a: "Yes. We offer fully customized Shopify website design services tailored to your branding, products, and customer journey." },
  { q: "Is Shopify good for small businesses?", a: "Yes. Shopify is highly suitable for small and growing businesses due to its scalability, security, and ease of management." },
  { q: "Do you provide Shopify SEO services?", a: "Yes. Our Shopify SEO services include on-page optimization, speed enhancement, structured data implementation, and analytics tracking." },
  { q: "What does a Shopify development company in Coimbatore do?", a: "A Shopify development company in Coimbatore handles the full store build, including custom design, store setup, payment and shipping integrations, app configuration, SEO, and ongoing maintenance. This gives local businesses one team to manage everything from launch to long-term growth." },
];

// ─── Schema ──────────────────────────────────────────────────────────────────
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "item": { "@id": "https://www.priyamconsultancy.com/", "name": "Home" } },
    { "@type": "ListItem", "position": 2, "item": { "@id": PAGE_URL, "name": "Shopify Website Development" } },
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
  "name": "Shopify Website Development",
  "serviceType": "Shopify Website Development Services",
  "url": PAGE_URL,
  "description": "Priyam Consultancy provides professional Shopify website development services including custom Shopify store setup, ecommerce website design, Shopify theme customization, payment gateway integration, product management and scalable online store solutions across India.",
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
  "name": "Shopify Website Development",
  "image": [IMAGE_URL],
  "description": "Best Shopify website development services in Coimbatore offering Shopify store setup, custom ecommerce website development, Shopify theme customization, payment gateway integration, product management and scalable online store solutions.",
  "brand": { "@type": "Brand", "name": "Priyam Consultancy Services" },
  "review": {
    "@type": "Review",
    "reviewRating": { "@type": "Rating", "ratingValue": "4.9", "bestRating": "5", "worstRating": "1" },
    "author": { "@type": "Person", "name": "Admin" },
  },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "4718" },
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

function SEOHead() {
  return (
    <Head>
      {/* ── Primary Meta ── */}
      <title>{META_TITLE}</title>
      <meta name="description" content={META_DESC} />
      <meta name="keywords" content={META_KEYWORDS} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={PAGE_URL} />

      {/* ── Open Graph ── */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={META_TITLE} />
      <meta property="og:description" content={META_DESC} />
      <meta property="og:url" content={PAGE_URL} />
      <meta property="og:image" content={IMAGE_URL} />
      <meta property="og:site_name" content="Priyam Consultancy Services" />

      {/* ── Twitter Card ── */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={META_TITLE} />
      <meta name="twitter:description" content={META_DESC} />
      <meta name="twitter:image" content={IMAGE_URL} />

      {/* ── Schema ── */}
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    </Head>
  );
}

export default function PCSWebsite() {
  const [activeOffer, setActiveOffer] = useState(0);
  const [openTab, setOpenTab] = useState(0);

  // Auto-loop Our Services orbit nodes
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveOffer(prev => (prev + 1) % offerData.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Auto-open Our Included accordion tabs
  useEffect(() => {
    const timer = setInterval(() => {
      setOpenTab(prev => (prev + 1) % includedData.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const handleOfferSelect = (i) => setActiveOffer(i);
  const handleTabToggle = (i) => setOpenTab(openTab === i ? -1 : i);

  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", msg: "" });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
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

  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <Layout>
      <>
        <SEOHead />
        <style>{`
          .pg-wd-link,
          .pg-wd-link span,
          .pg-wd-link i {
            color: #f47c2c !important;
          }
          .pg-wd-link {
            font-weight: 600;
            text-decoration: none !important;
            transition: opacity .2s ease;
          }
          .pg-wd-link:hover { opacity: .8; text-decoration: none !important; }
          .pg-offer-intro {
            max-width: 780px;
            margin: 35px auto 80px;
            text-align: center;
            line-height: 1.7;
            font-size: 1rem;
          }
        `}</style>

        {/* SECTION 1: HERO */}
        <section className="wd-hero">
          <div className="wd-hero-bg-radial" />
          <div className="wd-hero-bg-grid" />

          {/* LEFT */}
          <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column" }}>
            <div className="badge"><div className="badge-dot" />Shopify Website</div>
            <h1 className="wd-hero-heading">
              <span className="orange lined">Shopify</span> Development Company for High-Performance Ecommerce Websites
            </h1>
            <p className="wd-hero-sub">
              A well-structured Shopify website should attract visitors, engage customers, and convert consistently. As an experienced Shopify development company in Coimbatore, we create scalable Shopify ecommerce solutions focused on performance, security, and sustainable business growth.
            </p>
            <div className="wd-hero-actions">
              <a className="wd-btn-fill" href="/contact-us">Connect Now <span className="wd-btn-arrow">›</span></a>
            </div>
          </div>

          {/* RIGHT — hero image */}
          <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "center", animation: "fadeUp .9s .15s ease both" }}>
            <img
              src={banner}
              alt="Shopify Website Development"
              className="wd-hero-img"
            />
          </div>
        </section>

        {/* SECTION 2: OUR APPROACH */}
        <section className="wd-approach" id="approach" style={{ background: '#fff' }}>
          <div className="wd-ap-inner">

            {/* LEFT CONTENT */}
            <div>
              <div className="partners-header1">
                <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'start' }}>Our Strategy for Shopify Website Development</h2>
              </div>
              <h3 className="wd-ap-heading">Strategic, <span>Conversion-Driven</span> Shopify Solutions</h3>
              <p className="wd-ap-intro">
                Successful Shopify ecommerce website development requires structured store architecture, smooth navigation, secure checkout systems, and performance-focused design that enhances user experience and business scalability.
              </p>
              <p className="wd-ap-intro">
                Our Shopify website development services focus on creating optimized online stores that improve usability, strengthen brand presence, and support long-term revenue growth.
              </p>
              <p className="wd-ap-intro">
                From Shopify store setup to advanced customization, we build flexible and scalable ecommerce websites aligned with your workflow, operational goals, and digital growth strategy.
              </p>
            </div>

            {/* RIGHT FORM */}
            <div className="wd-ap-form-wrap">
              <div className="wd-ap-form-card">
                <div className="wd-form-eyebrow">
                  <span className="wd-form-eyebrow-line" />Your Growth, Our Mission<span className="wd-form-eyebrow-line" />
                </div>
                <div className="wd-form-title">Get Your <span>Free</span> Quote</div>

                <form onSubmit={handleSubmit}>
                  <div className="wd-fl-row">
                    <div className="wd-fl-group">
                      <label className="wd-fl-label">Your Name</label>
                      <div style={{ position: "relative" }}>
                        <span className="wd-fl-icon">👤</span>
                        <input className="wd-fl-input" type="text" name="name" placeholder="Full name" value={form.name} onChange={handleChange} required />
                      </div>
                    </div>
                    <div className="wd-fl-group">
                      <label className="wd-fl-label">Company</label>
                      <div style={{ position: "relative" }}>
                        <span className="wd-fl-icon">🏢</span>
                        <input className="wd-fl-input" type="text" name="company" placeholder="Company name" value={form.company} onChange={handleChange} />
                      </div>
                    </div>
                  </div>

                  <div className="wd-fl-group">
                    <label className="wd-fl-label">Email Address</label>
                    <div style={{ position: "relative" }}>
                      <span className="wd-fl-icon">✉️</span>
                      <input className="wd-fl-input" type="email" name="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                    </div>
                  </div>

                  <div className="wd-fl-group">
                    <label className="wd-fl-label">Mobile Number</label>
                    <div className="wd-phone-row">
                      <div className="wd-phone-flag"><span>📞</span></div>
                      <input className="wd-fl-input" type="tel" name="phone" placeholder="Mobile number" value={form.phone} onChange={handleChange} maxLength="10" pattern="[0-9]{10}" required />
                    </div>
                  </div>

                  <div className="wd-fl-group wd-textarea-group">
                    <label className="wd-fl-label">Message</label>
                    <div style={{ position: "relative" }}>
                      <span className="wd-fl-icon" style={{ top: "0.9rem", transform: "none" }}>💬</span>
                      <textarea className="wd-fl-textarea" name="msg" placeholder="Tell us about your project..." value={form.msg} onChange={handleChange} />
                    </div>
                  </div>

                  <button type="submit" className="wd-ap-submit">
                    Get Free Consultation
                    <span className="wd-ap-submit-arrow">›</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: KEY UNIQUENESS — ORBIT */}
        <section className="pcs-offer-section">
          <div className="pcs-offer-inner">
            <div className="partners-header1" style={{ marginBottom: '20px', textAlign: 'center' }}>
              <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>Key Uniqueness</h2>
            </div>
            <h3 className="pcs-offer-heading">Why Invest in our <span><i>Strategic Shopify Website Development?</i></span></h3>
            <p className="pg-offer-intro">
              We create high-performing Shopify <a className="pg-wd-link" href="/website-design/">website design</a> solutions customized to your products, brand positioning, and customer journey — ensuring strong visual appeal, enhanced user experience, and higher conversion rates.
            </p>
            <div className="pcs-offer-body">
              <div className="pcs-offer-left">
                <div className="pcs-orbit-wrap">
                  <div className="pcs-orbit-ring"></div>
                  {connectorAngles.map((angle, i) => (
                    <div key={i} className={`pcs-orbit-connector${activeOffer === i ? " active" : ""}`}
                      style={{ width: "calc(50% - 62px)", transform: `rotate(${angle}deg) translateY(-50%)` }}
                    ></div>
                  ))}
                  <div className="pcs-orbit-center">
                    <div className="pcs-orbit-center-name">PCS</div>
                    <div className="pcs-orbit-center-sub">Shopify</div>
                  </div>
                  {offerData.map((item, i) => (
                    <div key={i} className="pcs-orbit-node" style={{ top: nodePositions[i].top, left: nodePositions[i].left }} onClick={() => handleOfferSelect(i)}>
                      <div className={`pcs-orbit-node-box${activeOffer === i ? " active" : ""}`}>
                        <img src={item.img} alt={item.label} className="pcs-orbit-node-emoji" style={{ width: "32px", height: "32px", objectFit: "contain" }} />
                        <div className="pcs-orbit-node-lbl">{item.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pcs-offer-right">
                {offerData.map((item, i) => (
                  <div key={i} className={`pcs-offer-panel${activeOffer === i ? " active" : ""}`}>
                    <div className="pcs-offer-panel-bar"></div>
                    <div className="pcs-offer-panel-title-row">
                      <div className="pcs-offer-panel-icon"><img src={item.img} alt={item.title} style={{ width: "32px", height: "32px", objectFit: "contain" }} /></div>
                      <h4 className="pcs-offer-panel-title">{item.title}</h4>
                    </div>
                    <div className="pcs-offer-panel-divider"></div>
                    <div className="pcs-offer-panel-desc">{item.desc}</div>
                    <div className="pcs-offer-panel-tags">
                      {item.tags.map((tag, j) => <span key={j} className="pcs-offer-panel-tag">{tag}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: WHAT'S INCLUDED */}
        <section className="pcs-wi5-section">
          <div className="pcs-wi5-inner">
            <div className="pcs-offer-inner">
              <div className="partners-header1" style={{ marginBottom: '10px', textAlign: 'center' }}>
                <h2 className="partners-eyebrow" style={{ textAlign: 'center' }}>Our Expertise</h2>
              </div>
            </div>
            <h3 className="pcs-wi5-heading">What’s Included in Our <span><i>Shopify Website</i></span> Development Services?</h3>
            <div className="pcs-wi5-tabs">
              {includedData.map((tab, i) => (
                <div key={i} className={`pcs-wi5-tab${openTab === i ? " open" : ""}`}>
                  <div className="pcs-wi5-tab-head" onClick={() => handleTabToggle(i)}>
                    <div className="pcs-wi5-tab-num">
                      <div className="pcs-wi5-tab-num-diamond"></div>
                      <span className="pcs-wi5-tab-num-text">{tab.num}</span>
                    </div>
                    <div className="pcs-wi5-tab-icon"><img src={tab.icon} alt={tab.title} style={{ width: "24px", height: "24px", objectFit: "contain" }} /></div>
                    <h4 className="pcs-wi5-tab-title">{tab.title}</h4>
                    <div className="pcs-wi5-tab-chev">
                      <img src="/img/chevron-down.png" alt="toggle" style={{ width: "14px", height: "14px", objectFit: "contain" }} />
                    </div>
                  </div>
                  <div className="pcs-wi5-tab-body">
                    <div className="pcs-wi5-tab-content">
                      <div className="pcs-wi5-tab-desc">{tab.desc}</div>
                    </div>
                    <div className="pcs-wi5-tab-progress"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: OUR PROCESS */}
        <section className="pcs-proc-section">
          <div className="pcs-proc-inner">
            <div className="pcs-proc-header">
              <div className="pcs-offer-inner">
                <div className="partners-header1" style={{ marginBottom: '10px', textAlign: 'center' }}>
                  <h2 className="partners-eyebrow" style={{ textAlign: 'center' }}>Workflow Process</h2>
                </div>
              </div>
              <h3 className="pcs-proc-title">Our <span><i>Shopify Website</i></span> Development Process</h3>
            </div>
            <div className="pcs-proc-grid">
              {processSteps.map((step, i) => (
                <div className="pcs-proc-gc" key={i}>
                  <div className="pcs-proc-gc-top">
                    <div className="pcs-proc-gc-num">{step.num}</div>
                    <div className="pcs-proc-gc-icon"><img src={step.icon} alt={step.title} style={{ width: "32px", height: "32px", objectFit: "contain" }} /></div>
                  </div>
                  <h4 className="pcs-proc-gc-title">{step.title}</h4>
                  <div className="pcs-proc-gc-desc">{step.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: KEY SERVICE FEATURES */}
        <section className="pcs-fb-section">
          <div className="pcs-fb-inner">
            <div className="pcs-fb-header">
              <div className="pcs-offer-inner">
                <div className="partners-header1" style={{ marginBottom: '10px', textAlign: 'center' }}>
                  <h2 className="partners-eyebrow" style={{ textAlign: 'center' }}>Key Service Features</h2>
                </div>
              </div>
              <h3 className="pcs-fb-title">Features of Our <span><i>Shopify Website</i></span> Development Services</h3>
            </div>
            <div className="pcs-fb-grid">
              <div className="pcs-fb-vline"></div>
              <div className="pcs-fb-hline"></div>
              <div className="pcs-fb-box pcs-fb-box-tl">
                <div className="pcs-fb-icon"><img src={whyData[0].icon} alt={whyData[0].title} style={{ width: "28px", height: "28px", objectFit: "contain" }} /></div>
                <h4 className="pcs-fb-box-title">{whyData[0].title}</h4>
                <div className="pcs-fb-box-desc">{whyData[0].desc}</div>
              </div>
              <div className="pcs-fb-center-col">
                <div className="pcs-fb-center-circle">
                  <div className="pcs-fb-center-inner">
                    <div className="pcs-fb-center-icon"><img src="/img/priyam-consultancy-logo.png" alt="PCS" style={{ width: "80px", height: "80px", objectFit: "contain" }} /></div>
                  </div>
                </div>
              </div>
              <div className="pcs-fb-box pcs-fb-box-tr">
                <div className="pcs-fb-icon"><img src={whyData[1].icon} alt={whyData[1].title} style={{ width: "28px", height: "28px", objectFit: "contain" }} /></div>
                <h4 className="pcs-fb-box-title">{whyData[1].title}</h4>
                <div className="pcs-fb-box-desc">{whyData[1].desc}</div>
              </div>
              <div className="pcs-fb-box pcs-fb-box-bl">
                <div className="pcs-fb-icon"><img src={whyData[2].icon} alt={whyData[2].title} style={{ width: "28px", height: "28px", objectFit: "contain" }} /></div>
                <h4 className="pcs-fb-box-title">{whyData[2].title}</h4>
                <div className="pcs-fb-box-desc">{whyData[2].desc}</div>
              </div>
              <div className="pcs-fb-box pcs-fb-box-br">
                <div className="pcs-fb-icon"><img src={whyData[3].icon} alt={whyData[3].title} style={{ width: "28px", height: "28px", objectFit: "contain" }} /></div>
                <h4 className="pcs-fb-box-title">{whyData[3].title}</h4>
                <div className="pcs-fb-box-desc">{whyData[3].desc}</div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: FAQ */}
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

        {/* blog section */}
        <BlogSection />

        {/* cta section */}
        <CTASection />

      </>
    </Layout>
  );
}