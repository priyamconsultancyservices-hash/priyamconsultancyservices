import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import CTASection from "../components/HomePage/CTA";
import BlogSection from "../components/BlogSection";
import Layout from '@theme/Layout';
const banner = "/img/custom-website-development.webp";
import Head from '@docusaurus/Head';

const PAGE_URL = "https://www.priyamconsultancy.com/custom-website-development/";
const IMAGE_URL = "https://www.priyamconsultancy.com/img/custom-website-development.png";
const META_TITLE = "Custom Website Development Company in Coimbatore | PCS";
const META_DESC = "Build your business website with PCS. Get customized website development with tailored features, unique designs and solutions built around your goals.";
const META_KEYWORDS = "custom website development services, custom website development india, custom website design and hosting, Custom Website Development in Coimbatore, custom web design Coimbatore, website redesign services Coimbatore";

// Renders a title with one linked phrase inside it (keeps the plain title for alt text)
function withLink(text, link) {
  if (!link) return text;
  const [before, after] = text.split(link.text);
  return <>{before}<a className="pg-wd-link" href={link.href}>{link.text}</a>{after}</>;
}

// ─── Data ────────────────────────────────────────────────────────────────────
const offerData = [
  { emoji: "/img/icon/custom-website-tailored.webp", label: "Tailored", title: "Tailored Website Solutions", desc: "Every business is unique. Our custom website design and hosting solutions are developed around your goals, target audience, and industry requirements. We create personalized, high-performing, scalable digital platforms aligned with your brand identity and long-term vision.", tags: ["Personalized", "Strategic", "Scalable", "Branded"] },
  { emoji: "/img/icon/custom-website-architecture.webp", label: "Architecture", title: "Scalable & Future-Ready Architecture", desc: "Our websites are built with scalable structures that support seamless expansion, feature upgrades, and performance enhancements — allowing your platform to grow smoothly and efficiently alongside your business.", tags: ["Expandable", "Flexible", "Futureproof", "Adaptive"] },
  { emoji: "/img/icon/custom-website-security.webp", label: "Security", title: "Performance & Security Optimization", desc: <>Our <a className="pg-wd-link" href="/contact-us/">development approach includes speed optimization, secure</a> hosting guidance, SSL implementation, and structured coding practices. We ensure stability, security, and reliable performance at every level.</>, tags: ["Optimized", "Secure", "Stable", "Reliable"] },
  { emoji: "/img/icon/custom-website-experience.webp", label: "Experience", title: "Conversion-Focused User Experience", desc: "Through strategic layouts, structured content hierarchy, and intuitive navigation, we design websites that encourage engagement and guide visitors toward meaningful inquiries and conversions.", tags: ["Engaging", "Intuitive", "Structured", "ConversionDriven"] },
  { emoji: "/img/icon/custom-website-delivery.webp", label: "Delivery", title: "On-Time Delivery & Ongoing Support", desc: "A milestone-based development process ensures timely project completion. Post-launch, we provide continuous maintenance, updates, and technical support to maintain performance and reliability.", tags: ["Timely", "Supportive", "Consistent", "Dependable"] },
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
  { num: "01", icon: "/img/icon/custom-website-strategy.webp", title: "Custom Website Strategy & Development", desc: "We design and develop fully customized websites aligned with your brand positioning, audience expectations, and business objectives. Every component is structured for performance, scalability, and long-term digital impact." },
  { num: "02", icon: "/img/icon/custom-website-modernization.webp", title: "Website Revamp & Modernization", desc: "Our website redesign services in Coimbatore transform outdated platforms into modern, high-performing websites with refined UI, improved speed, optimized content flow, and enhanced usability. We also improve navigation and mobile responsiveness." },
  { num: "03", icon: "/img/icon/custom-website-audience.webp", title: "Audience-Centric Custom Web Design", desc: "With deep expertise in custom web design in Coimbatore, we create engaging visual experiences tailored to your audience — ensuring a strong and lasting brand impression. Every design reflects your brand positioning and values." },
  { num: "04", icon: "/img/icon/custom-website-hosting.webp", title: "Secure Hosting & Technical Deployment", desc: "We provide complete website design and hosting solutions, including server configuration, domain setup, SSL security implementation, and optimized deployment for uninterrupted performance. Our deployment process ensures stability across hosting environments." },
  { num: "05", icon: "/img/icon/custom-website-seo.webp", title: "SEO & Performance Optimization Setup", desc: "Our team implements foundational SEO configuration, analytics integration, and performance monitoring systems to enhance visibility and support data-driven business growth. We also optimize technical elements for search engine accessibility." },
];

const processSteps = [
  { num: "01", icon: "/img/icon/custom-website-analytics.webp", title: "Business Discovery & Requirement Analysis", desc: "We analyze your brand, audience, and objectives to define technical scope, design direction, and functional requirements for your website." },
  { num: "02", icon: "/img/icon/custom-website-wireframing.webp", title: "Structure Planning & Wireframing", desc: "We create detailed sitemaps and wireframes to structure page hierarchy, navigation flow, and content placement for intuitive user experience." },
  { num: "03", icon: "/img/icon/custom-website-design-development.webp", title: "UI/UX Design & Development", link: { text: "UI/UX Design", href: "/graphic-design/" }, desc: "Our team designs and develops responsive websites using modern frameworks, ensuring consistent visuals, clean coding, and seamless performance across devices." },
  { num: "04", icon: "/img/icon/custom-website-content.webp", title: "Content Integration & On-Page Setup", desc: <>We integrate structured content, optimize layout alignment, configure essential on-page elements, and ensure clarity, consistency, and <a className="pg-wd-link" href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">SEO</a> readiness across pages.</> },
  { num: "05", icon: "/img/icon/custom-website-testing.webp", title: "Testing & Optimization", desc: "We conduct comprehensive testing for speed, responsiveness, security, and compatibility, optimizing performance to ensure smooth functionality before launch." },
  { num: "06", icon: "/img/icon/custom-website-launch.webp", title: "Launch & Ongoing Maintenance", desc: "After approval, we deploy your website with monitoring and configuration, providing continuous support, updates, and maintenance for long-term stability." },
];

const whyData = [
  { icon: "/img/icon/custom-website-responsive.webp", title: "Responsive & Mobile-Friendly Design", desc: "The customized websites developed by us have a full-responsive design that allows browsing, quick loading, and good visual consistency on all smartphones, tablets, and desktop computers." },
  { icon: "/img/icon/custom-website-seo-structure.webp", title: "Search Engine Friendly Website Structure", desc: "Through search engine-friendly URL structure, well-optimized content structure, metadata, and mobile first structure, our websites gain better SEO and increased visibility." },
  { icon: "/img/icon/custom-website-secure-security.webp", title: "Protected & Secure Web Hosting", desc: "With advanced security settings and SSL configuration, your website remains protected from any potential dangers and data breaches." },
  { icon: "/img/icon/custom-website-framework.webp", title: "Scalable & Flexible Framework", desc: "Our custom website development solutions have been designed using flexible website framework that allows adding new features, more pages, or even new integrations with no problems at all." },
];

// FAQ data is used for both the UI and the FAQ schema
const faqData = [
  { q: "Explain custom website development and why it is beneficial for my company?", a: "Custom website development refers to designing the website as per the requirements of your business with customized layouts and functionalities and architecture. With this process, you can get more benefits in the way of flexibility, scalability, and more control over user experience." },
  { q: "How do I pick the perfect custom website builder for my business?", a: "Picking the best custom website builder depends upon various factors such as your business goals and technical requirements, flexibility in customization, scalability, and integration options. Check out the design ability, content management options, security, and performance of the platform." },
  { q: "What is the difference between custom website design and template website design?", a: "With custom website design, you get unique designs with layouts and visual elements according to your brand image and business. However, with template design websites, you have pre-defined layouts which are not flexible in terms of customization." },
  { q: "Why should I choose a custom website development company in Coimbatore?", a: "Choosing a custom website development company in Coimbatore provides opportunities for direct communication, personalized project coordination, and better understanding of regional business requirements. A professional development partner can deliver tailored solutions with responsive design, SEO-friendly architecture, and scalable functionality." },
  { q: "Do you provide custom website design and hosting services in India?", a: "Yes. We provide custom website design and hosting solutions that cover UI/UX development, website deployment, domain configuration, SSL implementation, and hosting setup. Our solutions are designed to deliver secure, responsive, and reliable website performance." },
  { q: "Can I upgrade my existing website through custom website redesign services?", a: "Yes. Our website redesign services in Coimbatore help modernize existing websites through improved UI/UX, responsive layouts, optimized navigation, faster loading speeds, and updated website architecture while maintaining essential functionality and SEO value." },
];

// ─── Schema ──────────────────────────────────────────────────────────────────
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "item": { "@id": "https://www.priyamconsultancy.com/", "name": "Home" } },
    { "@type": "ListItem", "position": 2, "item": { "@id": PAGE_URL, "name": "Custom Website Development" } },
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
  "name": "Custom Website Development",
  "serviceType": "Custom Website Development Services",
  "url": PAGE_URL,
  "description": "Priyam Consultancy provides professional custom website development services including fully tailored website solutions, scalable web applications, dynamic websites, API integrations, CMS customization and end-to-end web development for businesses across India.",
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
  "name": "Custom Website Development",
  "image": [IMAGE_URL],
  "description": "Best custom website development services in Coimbatore offering tailored web solutions, custom business websites, web application development, scalable website architecture, responsive design and SEO-friendly website development services.",
  "brand": { "@type": "Brand", "name": "Priyam Consultancy Services" },
  "review": {
    "@type": "Review",
    "reviewRating": { "@type": "Rating", "ratingValue": "4.9", "bestRating": "5", "worstRating": "1" },
    "author": { "@type": "Person", "name": "Admin" },
  },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "4762" },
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

          /* Hero: keep "Build a Custom Website" on the first line (desktop) */
          @media (min-width: 992px) {
            .wd-hero-heading {
              font-size: clamp(2rem, 3.4vw, 3.05rem) !important;
              line-height: 1.2;
            }
            .wd-hero-heading .orange.lined { white-space: nowrap; }
          }
        `}</style>

        {/* SECTION 1: HERO */}
        <section className="wd-hero">
          <div className="wd-hero-bg-radial" />
          <div className="wd-hero-bg-grid" />

          {/* LEFT */}
          <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column" }}>
            <div className="badge"><div className="badge-dot" />Custom Website</div>
            <h1 className="wd-hero-heading">
              Build a <span className="orange lined">Custom Website</span> That Drives Your Business Forward
            </h1>
            <p className="wd-hero-sub">
              Your digital presence should communicate credibility, clarity, and confidence. Through our <a className="pg-wd-link" href="/landing-page/website-development-company-in-coimbatore/">Custom Website Development services in Coimbatore</a>, we deliver tailored websites engineered for performance, scalability, and long-term business success with seamless functionality and user-focused experiences.
            </p>
            <div className="wd-hero-actions">
              <a className="wd-btn-fill" href="/contact-us">Connect Now <span className="wd-btn-arrow">›</span></a>
            </div>
          </div>

          {/* RIGHT — hero image */}
          <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "center", animation: "fadeUp .9s .15s ease both" }}>
            <img
              src={banner}
              alt="Custom Website Development"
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
                <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>Our Strategy for Custom Website Development</h2>
              </div>
              <h3 className="wd-ap-heading">Strategic, <span>High-Performance</span> Custom Website Solutions</h3>
              <p className="wd-ap-intro">
                A successful website requires more than attractive design — it needs the right strategy, structure, and technical foundation. Our custom website development services focus on scalability, responsiveness, SEO readiness, and long-term digital performance.
              </p>
              <p className="wd-ap-intro">
                We follow clean coding standards, structured architecture, and optimized development practices to ensure seamless functionality, faster loading speeds, and an enhanced user experience across all devices and platforms.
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
            <h3 className="pcs-offer-heading">Why Invest in our <span><i>Strategic Custom Website Development?</i></span></h3>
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
                    <div className="pcs-orbit-center-sub">Web Development</div>
                  </div>
                  {offerData.map((item, i) => (
                    <div key={i} className="pcs-orbit-node" style={{ top: nodePositions[i].top, left: nodePositions[i].left }} onClick={() => handleOfferSelect(i)}>
                      <div className={`pcs-orbit-node-box${activeOffer === i ? " active" : ""}`}>
                        <img src={item.emoji} alt={item.label} style={{ width: "28px", height: "28px", objectFit: "contain", filter: activeOffer === i ? "brightness(0) invert(1)" : "none", transition: "filter 0.3s" }} />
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
                      <div className="pcs-offer-panel-icon"><img src={item.emoji} alt={item.title} style={{ width: "32px", height: "32px", objectFit: "contain", filter: "brightness(0) invert(1)" }} /></div>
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
            <h3 className="pcs-wi5-heading">What’s Included in Our <span><i>Custom Website</i></span> Development Services?</h3>
            <div className="pcs-wi5-tabs">
              {includedData.map((tab, i) => (
                <div key={i} className={`pcs-wi5-tab${openTab === i ? " open" : ""}`}>
                  <div className="pcs-wi5-tab-head" onClick={() => handleTabToggle(i)}>
                    <div className="pcs-wi5-tab-num">
                      <div className="pcs-wi5-tab-num-diamond"></div>
                      <span className="pcs-wi5-tab-num-text">{tab.num}</span>
                    </div>
                    <div className="pcs-wi5-tab-icon"><img src={tab.icon} alt={tab.title} style={{ width: "22px", height: "22px", objectFit: "contain" }} /></div>
                    <h4 className="pcs-wi5-tab-title">{tab.title}</h4>
                    <div className="pcs-wi5-tab-chev">
                      <span style={{ fontSize: "1rem", lineHeight: "1", display: "block" }}>▾</span>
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
              <h3 className="pcs-proc-title">How We Bring Your <span><i>Custom Website Development</i></span> to Life</h3>
            </div>
            <div className="pcs-proc-grid">
              {processSteps.map((step, i) => (
                <div className="pcs-proc-gc" key={i}>
                  <div className="pcs-proc-gc-top">
                    <div className="pcs-proc-gc-num">{step.num}</div>
                    <div className="pcs-proc-gc-icon"><img src={step.icon} alt={step.title} style={{ width: "28px", height: "28px", objectFit: "contain" }} /></div>
                  </div>
                  <h4 className="pcs-proc-gc-title">{withLink(step.title, step.link)}</h4>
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
              <h3 className="pcs-fb-title">Features of Our <span><i>Custom Website</i></span> Development Services</h3>
            </div>
            <div className="pcs-fb-grid">
              <div className="pcs-fb-vline"></div>
              <div className="pcs-fb-hline"></div>
              <div className="pcs-fb-box pcs-fb-box-tl">
                <div className="pcs-fb-icon"><img src={whyData[0].icon} alt={whyData[0].title} style={{ width: "32px", height: "32px", objectFit: "contain" }} /></div>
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
                <div className="pcs-fb-icon"><img src={whyData[1].icon} alt={whyData[1].title} style={{ width: "32px", height: "32px", objectFit: "contain" }} /></div>
                <h4 className="pcs-fb-box-title">{whyData[1].title}</h4>
                <div className="pcs-fb-box-desc">{whyData[1].desc}</div>
              </div>
              <div className="pcs-fb-box pcs-fb-box-bl">
                <div className="pcs-fb-icon"><img src={whyData[2].icon} alt={whyData[2].title} style={{ width: "32px", height: "32px", objectFit: "contain" }} /></div>
                <h4 className="pcs-fb-box-title">{whyData[2].title}</h4>
                <div className="pcs-fb-box-desc">{whyData[2].desc}</div>
              </div>
              <div className="pcs-fb-box pcs-fb-box-br">
                <div className="pcs-fb-icon"><img src={whyData[3].icon} alt={whyData[3].title} style={{ width: "32px", height: "32px", objectFit: "contain" }} /></div>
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