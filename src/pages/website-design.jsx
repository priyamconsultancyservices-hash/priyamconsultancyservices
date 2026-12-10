import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import CTASection from "../components/HomePage/CTA";
import BlogSection from "../components/BlogSection";
import Layout from '@theme/Layout';
const banner = "/img/website-design.webp";
import Head from '@docusaurus/Head';

const PAGE_URL = "https://www.priyamconsultancy.com/website-design/";
const IMAGE_URL = "https://www.priyamconsultancy.com/img/website-design.png";
const META_TITLE = "Website Design Company in Coimbatore | Design & Development";
const META_DESC = "PCS is a website design company in Coimbatore offering responsive UI/UX, custom website design, SEO-ready layouts, and engaging digital experiences that drive enquiries.";
const META_KEYWORDS = "website design company in Coimbatore, Website design, Website design Services, Website designers in Coimbatore, Website design agency, website design company, Best website design, sample website design";

// ─── Data ────────────────────────────────────────────────────────────────────
const offerData = [
  { emoji: "/img/icon/target.webp", label: "Responsive Design", title: "Responsive & Device-Ready Design", desc: "With users browsing across mobiles, tablets, laptops, and desktops, having a fully responsive website is essential. At PCS, we design websites that seamlessly adapt to all screen sizes and devices. This ensures a consistent, visually appealing, and high-performing experience for your visitors—no matter how they access your website.", tags: ["Adaptive", "Responsive", "Optimized", "Seamless"] },
  { emoji: "/img/icon/performance.webp", label: "Customized", title: "Customized Website Solutions", desc: <>Every business has its own identity, goals, and audience. That’s why PCS delivers tailor-made website solutions designed specifically around your brand requirements. We understand your business objectives and create a <a className="pg-wd-link" href="http://hostinger.com/in/ai-website-builder" target="_blank" rel="noopener noreferrer">website design</a> that not only reflects your brand personality but also differentiates you from competitors.</>, tags: ["Tailored", "Strategic", "Unique", "Branded"] },
  { emoji: "/img/icon/mobile.webp", label: "Experience", title: "Seamless User Experience", desc: "User experience plays a critical role in engagement and conversions. Our team focuses on clean layouts, structured content, and intuitive navigation to ensure visitors can easily find what they’re looking for. A smooth browsing experience encourages users to stay longer and take action.", tags: ["Intuitive", "Structured", "Smooth", "Engaging"] },
  { emoji: "/img/icon/design.webp", label: "Social", title: "Social & Third-Party Integrations", desc: "Modern websites need to be connected and functional. PCS integrates your website with social media platforms, analytics tools, CRM systems, and other essential third-party applications. This enhances engagement, improves tracking, and supports your overall digital marketing strategy.", tags: ["Connected", "Integrated", "Automated", "Functional"] },
  { emoji: "/img/icon/planning.webp", label: "Delivery", title: "On-Time Delivery", desc: <>We value your time and business commitments. <a className="pg-wd-link" href="/contact-us/">PCS</a> follows a structured development process with clearly defined timelines to ensure timely project completion. Our efficient workflow ensures your website design is delivered on schedule without compromising on quality or performance.</>, tags: ["Timely", "Reliable", "Efficient", "Consistent"] },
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
  { num: "01", icon: "/img/icon/website-custom-design.webp", title: "Custom UI/UX Design", desc: "We provide visually appealing and brand-consistent website designs that align with the goals of your business. The design process is carried out from scratch, taking into account the website layout, typography, and color systems." },
  { num: "02", icon: "/img/icon/website-design-structured-planning.webp", title: "Structured Website Content", desc: <>Good design makes content understandable for users. We properly structure and format your <a className="pg-wd-link" href="/content-marketing/">website content</a> to make it readable and easy to navigate and find necessary information.</> },
  { num: "03", icon: "/img/icon/website-design-mobile.webp", title: "Responsive Design Experience", desc: "All our designs are fully responsive; therefore, they fit different devices, whether it is a mobile, tablet, or desktop device. This provides your brand consistency, good navigation experience, and visually pleasant appearance of your website no matter what device your clients use." },
  { num: "04", icon: "/img/icon/website-design-branding.webp", title: "Visual Brand Consistency", desc: "We ensure high-level visual consistency across your website pages thanks to the use of brand elements, visuals, icons, etc." },
  { num: "05", icon: "/img/icon/website-design-performance.webp", title: "Website Performance & User Engagement", desc: "When designing your website, we pay attention to user engagement. The well-formatted website, proper placement of the sections, and good navigation make users more engaged." },
];

const processSteps = [
  { num: "01", icon: "/img/icon/website-design-target.webp", title: "Discovery & Requirements Gathering", desc: "We start with learning about your company, audience, brand position and goals. We will use all these data points to establish the right design strategy." },
  { num: "02", icon: "/img/icon/website-design-planning.webp", title: "Market Research & Strategy Building", desc: "We do research about the market, competition and users in order to build an efficient design strategy that provides clarity and distinction." },
  { num: "03", icon: "/img/icon/website-design-wireframing.webp", title: "Structuring & Wireframing", desc: "We will develop structurally sound wireframes with an aim of defining the layout, content distribution and navigation structure of the design." },
  { num: "04", icon: "/img/icon/website-design-settings.webp", title: "Creative Interface Design", desc: "Our team will deliver creative and branded designs incorporating all the necessary design elements such as typography, color palette, images and others." },
  { num: "05", icon: "/img/icon/website-design-seo-optimization.webp", title: "Responsive Design", desc: "We will adapt the design to be viewed on desktops, tablets and mobile devices without losing consistency and efficiency of the user interaction." },
  { num: "06", icon: "/img/icon/website-design-launch.webp", title: "Reviewing & Delivering", desc: "We will deliver our collaboration for feedback and finalization of the design, ensuring every element meets your expectations and requirements." },
];

const whyData = [
  { icon: "/img/icon/website-user-design-strategy.webp", title: "Intuitive & User-Centric Design", desc: "At PCS, our website designs are created with the end user in mind. We focus on clarity, smooth navigation, and structured layouts to deliver an engaging and effortless browsing experience that keeps visitors exploring." },
  { icon: "/img/icon/website-design-seo-structure.webp", title: "SEO-Ready Design Structure", desc: "We incorporate search-friendly design practices from the beginning. Clean layouts, optimized content placement, and responsive frameworks help improve visibility, enhance organic reach, and support stronger search engine performance." },
  { icon: "/img/icon/website-design-mobile-responsive.webp", title: "Responsive & Adaptive Experience", desc: "With most users browsing on mobile devices, we ensure every website design is fully responsive. Our layouts adapt seamlessly across desktops, tablets, and smartphones for consistent branding and flawless usability." },
  { icon: "/img/icon/website-design-security.webp", title: "Secure & Reliable Framework", desc: "We prioritize website safety by implementing secure design standards and best practices. Our approach helps protect user data, maintain site stability, and ensure long-term performance with regular updates and monitoring support." },
];

// FAQ data is used for both the UI and the FAQ schema
const faqData = [
  { q: "Portfolio websites and the need for a portfolio site for my business?", a: "A portfolio website is used to display your business's projects, services, achievements, and skills. Such websites allow establishing the credibility of the business and attracting clients due to its online representation." },
  { q: "How can I create a portfolio website for my business?", a: "When you want to create a portfolio website, you need to define your goals, choose a website builder, organize your projects, and use the responsive design. You will need to create an introduction page, the list of services, project pages, testimonials, and the contact information." },
  { q: "Which website builders are considered among the best choices for creating professional websites?", a: "The best website builders include WordPress, Wix, Webflow, and Shopify. Your choice of a website builder depends on your needs and requirements." },
  { q: "Mockup websites: what are they and their purpose in website design?", a: "Mockup websites allow representing the design of your website using layouts, colors, typography, and interface of the website." },
  { q: "What is 3D web design, and how can it improve user experience?", a: "3D web design incorporates three-dimensional visuals, interactive elements, animations, and depth effects to create engaging website experiences. It helps businesses present products creatively, improve visual interaction, and create memorable browsing experiences." },
  { q: "How do I choose the best website design company in Coimbatore?", a: "Look for a company that understands your business objectives, offers custom website design solutions, follows responsive and SEO-friendly design practices, and has relevant project experience. Reviewing its portfolio, technical capabilities, and project delivery approach can help you make an informed decision." },
];

// ─── Schema ──────────────────────────────────────────────────────────────────
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "item": { "@id": "https://www.priyamconsultancy.com/", "name": "Home" } },
    { "@type": "ListItem", "position": 2, "item": { "@id": PAGE_URL, "name": "Website Design" } },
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
  "name": "Website Design",
  "serviceType": "Website Design Services",
  "url": PAGE_URL,
  "description": "Priyam Consultancy provides professional website design services including UI/UX design, responsive website design, landing page design, branding-focused web layouts and user experience optimization for businesses across India.",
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
  "name": "Website Design",
  "image": [IMAGE_URL],
  "description": "Best website design services in Coimbatore offering responsive website design, UI/UX design, corporate website design, ecommerce website design, landing page design and user-focused web design solutions.",
  "brand": { "@type": "Brand", "name": "Priyam Consultancy Services" },
  "review": {
    "@type": "Review",
    "reviewRating": { "@type": "Rating", "ratingValue": "4.9", "bestRating": "5", "worstRating": "1" },
    "author": { "@type": "Person", "name": "Admin" },
  },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "4524" },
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
        `}</style>

        {/* SECTION 1: HERO */}
        <section className="wd-hero">
          <div className="wd-hero-bg-radial" />
          <div className="wd-hero-bg-grid" />

          {/* LEFT */}
          <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column" }}>
            <div className="badge"><div className="badge-dot" />Elevated Design</div>
            <h1 className="wd-hero-heading">
              Website Design Company That Turns <span className="orange lined">Visitors</span> into Enquiries
            </h1>
            <p className="wd-hero-sub">
              We create AI-ready websites with modern layouts, responsive functionality, and SEO-friendly architecture. Our website design services combine intuitive UI/UX, AI search readiness, and performance-focused structures to create engaging digital experiences. As a website design agency, we develop scalable solutions that strengthen your online presence, and support business growth.
            </p>
            <div className="wd-hero-actions">
              <a className="wd-btn-fill" href="/contact-us">Connect Now <span className="wd-btn-arrow">›</span></a>
            </div>
          </div>

          {/* RIGHT — banner image */}
          <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "center", animation: "fadeUp .9s .15s ease both" }}>
            <img
              src={banner}
              alt="Website Design Banner"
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
                <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>Our Strategy for Website Design</h2>
              </div>
              <h3 className="wd-ap-heading">Strategic, <span>Responsive</span> &amp; Result-Driven Website Design</h3>
              <p className="wd-ap-intro">
                Your website is not just an online shop but also an essential element in the customer decision process. Our company uses the strategy-driven way of creating websites that reflect your business goals and digital needs.
              </p>
              <p className="wd-ap-intro">
                We integrate UI/UX design, responsive website development, SEO-friendly structure, performance optimization to create comfortable browsing experience for your customers. We also pay attention to the AI-ready design and content structure for improved discoverability.
              </p>
              <p className="wd-ap-intro">
                In general, we create scalable solutions for websites that help increase the credibility of your brand, attract user interest, and drive customer inquiries.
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
            <h3 className="pcs-offer-heading">Why Invest in our <span><i>Strategic Website Design?</i></span></h3>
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
                    <div className="pcs-orbit-center-sub">Web Design</div>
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
                <div className="partners-eyebrow" style={{ textAlign: 'center' }}>Our Expertise</div>
              </div>
            </div>
            <h2 className="pcs-wi5-heading">What’s Included in Our <span><i>Website Design</i></span> Services?</h2>
            <div className="pcs-wi5-tabs">
              {includedData.map((tab, i) => (
                <div key={i} className={`pcs-wi5-tab${openTab === i ? " open" : ""}`}>
                  <div className="pcs-wi5-tab-head" onClick={() => handleTabToggle(i)}>
                    <div className="pcs-wi5-tab-num">
                      <div className="pcs-wi5-tab-num-diamond"></div>
                      <span className="pcs-wi5-tab-num-text">{tab.num}</span>
                    </div>
                    <div className="pcs-wi5-tab-icon"><img src={tab.icon} alt={tab.title} style={{ width: "22px", height: "22px", objectFit: "contain" }} /></div>
                    <h3 className="pcs-wi5-tab-title">{tab.title}</h3>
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
                  <div className="partners-eyebrow" style={{ textAlign: 'center' }}>Workflow Process</div>
                </div>
              </div>
              <h2 className="pcs-proc-title">How We Bring Your <span><i>Website Design</i></span> to Life</h2>
            </div>
            <div className="pcs-proc-grid">
              {processSteps.map((step, i) => (
                <div className="pcs-proc-gc" key={i}>
                  <div className="pcs-proc-gc-top">
                    <div className="pcs-proc-gc-num">{step.num}</div>
                    <div className="pcs-proc-gc-icon"><img src={step.icon} alt={step.title} style={{ width: "28px", height: "28px", objectFit: "contain" }} /></div>
                  </div>
                  <h3 className="pcs-proc-gc-title">{step.title}</h3>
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
              <h3 className="pcs-fb-title">Features of our Corporate <a className="pg-wd-link" href="/landing-page/website-development-company-in-coimbatore/"><span><i>Website Design</i></span> Services</a></h3>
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