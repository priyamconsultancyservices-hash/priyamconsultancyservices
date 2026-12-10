import '../css/pages-common.css';
import { useState } from "react";
import emailjs from "@emailjs/browser";
import BlogSection from "../components/BlogSection";
import CTASection from "../components/HomePage/CTA";
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
const banner = "/img/payroll-services.webp";

const PAGE_URL = "https://www.priyamconsultancy.com/payroll-management/";
const IMAGE_URL = "https://www.priyamconsultancy.com/img/payroll-services.png";
const META_TITLE = "Best Payroll Outsourcing Services Company in Coimbatore";
const META_DESC = "Get accurate and hassle-free payroll outsourcing services in Coimbatore. We handle payroll processing, compliance, and employee management with expert support.";
const META_KEYWORDS = "Payroll Management, Payroll Management Services, Payroll Outsourcing Services, Payroll Processing Service, Payroll Management Consultants, Payroll Management Company, Payroll Management System, payroll companies in coimbatore";

// ── FAQ DATA (used for both the UI and the FAQ schema) ───────────
const faqData = [
  { q: "What Are The Payroll Management Services/Work A Part Of Your Services?", a: "As a payroll company, we encompass all details such as employee salaries, tax deductions, leave trackers, payslips, and PF/ESI/TDS filings." },
  { q: "Is Your Payroll System Cloud Based?", a: "Yes! Everything in our payroll management system is cloud based, and accessible 24 hours a day, 7 days a week and with secure logins for the admin role and all employee roles." },
  { q: "Do You Support Compliance Filings?", a: "Absolutely. We ensure monthly, quarterly, and annual compliance filings across PF, ESI, TDS, and labor laws." },
  { q: "Can You Integrate With Our Current HR Systems?", a: "Absolutely. Our system can integrate with most HR systems, and will run seamlessly with data flowing between your systems and automating workflows." },
  { q: "What Makes PCS A Trustworthy Option For Payroll Management?", a: "We provide accuracy, security, expertise in our domain, and compliance-first service. Among payroll companies in Coimbatore, with PCS, you’re getting a partner as opposed to just a vendor." },
  { q: "Can You Handle Payroll For Remote Teams Across India?", a: "Yes! As a payroll management company, we manage payroll for remote teams, hybrid teams, and multi-state teams all across India and especially ensure compliance with local laws in each state." },
];

// ── SCHEMA ────────────────────────────────────────────────────────
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "item": { "@id": "https://www.priyamconsultancy.com/", "name": "Home" } },
    { "@type": "ListItem", "position": 2, "item": { "@id": PAGE_URL, "name": "Payroll Management" } },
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
  "name": "Payroll Management",
  "serviceType": "Payroll Management Services",
  "url": PAGE_URL,
  "description": "Priyam Consultancy provides professional payroll management services including salary processing, employee payroll administration, statutory compliance, payslip generation, tax calculations and end-to-end payroll support for businesses across India.",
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
  "name": "Payroll Management Services in Coimbatore",
  "image": [IMAGE_URL],
  "description": "Best payroll management services in Coimbatore offering salary processing, payroll administration, statutory compliance, tax calculations and end-to-end payroll support for businesses.",
  "brand": { "@type": "Brand", "name": "Priyam Consultancy Services" },
  "review": {
    "@type": "Review",
    "reviewRating": { "@type": "Rating", "ratingValue": "4.9", "bestRating": "5", "worstRating": "1" },
    "author": { "@type": "Person", "name": "Admin" },
  },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "4678" },
  "offers": {
    "@type": "Offer",
    "url": PAGE_URL,
    "priceCurrency": "INR",
    "price": "0",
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

// ── DATA ──────────────────────────────────────────────────────────

const servicesTabs = [
  {
    label: "Understand & Audit",
    icon: <img src="/img/icon/payroll-understand-audit.webp" alt="Understand & Audit" style={{ objectFit: "contain", verticalAlign: "middle" }} />,
    rightIcon: "",
    title: "Understand & Audit",
    desc: "To begin, we will meticulously examine your current payroll system, employee data, and compliance situation. This audit gives us insight into any flags or gaps in your business. We will look at your overall payroll structure initiating with accuracy of data, statutory compliance and whether there are unnecessary inefficiencies in your workflow.",
    features: [],
    tags: ["Review Payroll", "Analyze Compliance", "Verify Employee Data", "Identify Inefficiencies"],
    stat: "", statLabel: "",
  },
  {
    label: "Configure & Customize",
    icon: <img src="/img/icon/payroll-configure-customize.webp" alt="Configure & Customize" style={{ objectFit: "contain", verticalAlign: "middle" }} />,
    rightIcon: "",
    title: "Configure & Customize",
    desc: "We don’t believe in one-size-fits-all solutions. That’s why we spend the time tailoring our payroll management system to fit your business perfectly. We customize salary structure, tax calculations and other compensation based on your organization's internal policies.",
    features: [],
    tags: ["Customize Salary Structures", "Configure Tax Calculations", "Align Company Policies", "Personalize Payroll Systems"],
    stat: "", statLabel: "",
  },
  {
    label: "Process & Disburse",
    icon: <img src="/img/icon/payroll-process-disburse.webp" alt="Process & Disburse" style={{ objectFit: "contain", verticalAlign: "middle" }} />,
    rightIcon: "",
    title: "Process & Disburse",
    desc: "With accuracy and efficiency we will process all stages of the payroll cycle - from data entry checks right through to payout. This begins with checking data entry where we ensure that attendance and leave balances and any other elements being entered onto payroll are accurate to the day. We will calculate salaries, benefits, bonuses, and deductions according to your company policies.",
    features: [],
    tags: ["Verify Attendance Records", "Calculate Employee Salaries", "Process Payroll Cycles", "Manage Salary Disbursement"],
    stat: "", statLabel: "",
  },
  {
    label: "Comply & Report",
    icon: <img src="/img/icon/payroll-comply-report.webp" alt="Comply & Report" style={{ objectFit: "contain", verticalAlign: "middle" }} />,
    rightIcon: "",
    title: "Comply & Report",
    desc: "Keeping up with regulations that are constantly changing can be tough, but we have got you covered! We take responsibility for all statutory filings (PF, ESI, TDS, PT, etc) and file all required documents on time. We also produce Form 16s and quarterly/year-end reports with complete documentations of all transactions.",
    features: [],
    tags: ["Handle Statutory Filings", "Generate Compliance Reports", "Prepare Form 16s", "Maintain Documentation"],
    stat: "", statLabel: "",
  },
  {
    label: "Monitor & Optimize",
    icon: <img src="/img/icon/payroll-monitor-optimize.webp" alt="Monitor & Optimize" style={{ objectFit: "contain", verticalAlign: "middle" }} />,
    rightIcon: "",
    title: "Monitor & Optimize",
    desc: "We view payroll management as an ongoing journey, not a one-time task. That’s why we don’t stop at execution, we continuously optimize. Each cycle is reviewed closely to track outcomes, spot inefficiencies, and make timely improvements that keep your payroll process sharp and dependable.",
    features: [],
    tags: ["Track Payroll Performance", "Identify Process Gaps", "Improve Payroll Efficiency", "Optimize Workflows"],
    stat: "", statLabel: "",
  },
  {
    label: "Continuous Support & Proactive Insights",
    icon: <img src="/img/icon/payroll-continuous-support.webp" alt="Continuous Support" style={{ objectFit: "contain", verticalAlign: "middle" }} />,
    rightIcon: "",
    title: "Continuous Support & Proactive Insights",
    desc: "At PCS, payroll management doesn't start or stop with processing. It is an ongoing partnership. Our dedicated support team will always be available to help you out with questions, fix matters that may arise, or be there to discuss anything whenever you need. We will also provide you with proactive assistance regarding your payroll data and will help you see trends, risks, possible savings etc.",
    features: [],
    tags: ["Provide Dedicated Support", "Resolve Payroll Queries", "Analyze Payroll Trends", "Identify Cost Savings"],
    stat: "", statLabel: "",
  },
];

// ── STEP FLOW DATA ──────────────────────────────────────────────
const stepFlowData = [
  {
    id: "01",
    title: "Precision That Minimizes Errors",
    desc: "Our accuracy-focused payroll process ensures correct salary calculations, deductions, reimbursements, and payouts while minimizing payroll errors and operational disruptions.",
    icon: <img src="/img/icon/payroll-precision.webp" alt="Precision That Minimizes Errors" style={{ width: "36px", height: "36px", objectFit: "contain" }} />,
  },
  {
    id: "02",
    title: "Total Compliance, Guaranteed",
    desc: "PCS manages statutory filings, tax compliance, reporting requirements, and regulatory updates to help businesses maintain complete payroll compliance without risk.",
    icon: <img src="/img/icon/payroll-compliance.webp" alt="Total Compliance" style={{ width: "36px", height: "36px", objectFit: "contain" }} />,
  },
  {
    id: "03",
    title: "Streamlined Payroll Operations",
    desc: "We simplify payroll workflows through structured processes, automation, and expert management that improve efficiency, reduce delays, and support smooth business operations.",
    icon: <img src="/img/icon/payroll-streamlined.webp" alt="Streamlined Payroll Operations" style={{ width: "36px", height: "36px", objectFit: "contain" }} />,
  },
  {
    id: "04",
    title: "Flexible Solutions for Every Business Size",
    desc: "Our scalable payroll solutions are designed to support startups, growing businesses, and large enterprises with customized payroll management based on operational needs.",
    icon: <img src="/img/icon/payroll-flexible.webp" alt="Flexible Solutions" style={{ width: "36px", height: "36px", objectFit: "contain" }} />,
  },
];

// ── COMPONENTS ────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="hero" id="hero">

      <div className="hero-left">
        <div className="h-badge"><div className="badge-dot" />Payroll Management</div>
        <h1 className="hero-heading">
          Simplify Payroll. Grow <span className="hl lined" style={{margin: '0'}}>Confidently.</span> With Payroll Management Services.
        </h1>
        <ul className="hero-sub" style={{margin: '0'}}>
          <li>Accuracy That Builds Trust</li>
          <li>Compliance You Never Have to Worry About</li>
          <li>Cut down manual work &amp; speed up execution</li>
          <li>Scalable Payroll Solutions for Business Types</li>
        </ul>
        <div className="hero-actions">
          <a className="btn-fill" href="/contact-us">Explore More <span className="btn-arrow">›</span></a>
        </div>
      </div>

      <div className="hero-right">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img
            src={banner}
            alt="Payroll Management Services"
            style={{ width: "100%", height: "auto", objectFit: "contain" }}
          />
        </div>
      </div>
    </section>
  );
}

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

      <div className="ap2-inner" style={{ boxSizing: "border-box", maxWidth: "1280px", margin: "0 auto", padding: "0px 0px 60px 0px" }}>

        {/* LEFT CONTENT */}
        <div className="ap-left">
          <div className="partners-header1">
            <div className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>Our Approach In</div>
          </div>
          <h2 className="ap2-heading">Seamless <span>Payroll for</span> Every Stage of Growth</h2>
          <p className="ap-intro">
            PCS, a trusted payroll company in Coimbatore, delivers seamless payroll solutions for startups, growing businesses, and large enterprises through a combination of automation, compliance expertise, and reliable operational support.
          </p>
          <p className="ap-intro">
            Our scalable payroll systems, part of our payroll management services, manage salary processing, tax filing, statutory compliance, reporting, and employee coordination while ensuring accuracy, security, and smooth workforce management.
          </p>
          <p className="ap-intro">
            Beyond payroll processing, PCS, a payroll company offering <a className="pg-wd-link" href="/hr-services/">payroll and HR services</a>, acts as a strategic HR operations partner focused on precision, compliance, efficiency, and stress-free payroll management for businesses of every size.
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

// ── SERVICES SECTION ────────────────────────────────────────────
const CheckIcon = () => (
  <span className="svc-pt-check"><svg viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" /></svg></span>
);

function ServicesSection() {
  return (
    <section className="svc-section">
      <div className="svc-inner">
        <div className="svc-header">
          <div className="partners-header1" style={{ textAlign: 'center' }}>
            <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>Payroll Management Services</h2>
          </div>
          <h3 className="hr-h2" style={{ textAlign: 'center', color: '#fff' }}>Our Result-Driven <span style={{ color: '#ed8337' }}><i>Payroll Management </i></span> Services</h3>
          <p className="svc-subtext">
            We bring clarity, compliance, and confidence to every payroll cycle.
          </p>
        </div>
        <div className="svc-trio-grid">
          <div className="svc-tcard svc-tcard-1">
            <div className="svc-tcard-band">
              <div className="svc-tcard-num">01</div>
              <div className="svc-tcard-icon">
                <img src="/img/icon/payroll-processing.webp" alt="Payroll Processing" style={{ width: "28px", height: "28px", objectFit: "contain" }} />
              </div>
              <span className="svc-tcard-eyebrow">Processing</span>
              <h4 className="svc-tcard-title">Payroll Processing Services</h4>
            </div>
            <div className="svc-tcard-body">
              <div className="svc-tcard-desc">
                End-to-end salary management—from inputs to disbursals.
              </div>
              <ul className="svc-tcard-points">
                <li><CheckIcon />Salary structure design, tax computation, bonus/incentive processing</li>
                <li><CheckIcon />Automated payslip generation &amp; salary credit tracking</li>
                <li><CheckIcon />Monthly compliance deductions: PF, ESI, PT, and TDS</li>
              </ul>
            </div>
            <div className="svc-tcard-footer"></div>
          </div>
          <div className="svc-tcard svc-tcard-2">
            <div className="svc-tcard-band">
              <div className="svc-tcard-num">02</div>
              <div className="svc-tcard-icon">
                <img src="/img/icon/payroll-outsourcing.webp" alt="Payroll Outsourcing" style={{ width: "28px", height: "28px", objectFit: "contain" }} />
              </div>
              <span className="svc-tcard-eyebrow">Outsourcing</span>
              <h4 className="svc-tcard-title">Payroll Outsourcing Services</h4>
            </div>
            <div className="svc-tcard-body">
              <div className="svc-tcard-desc">
                A dedicated team that runs payroll, so your HR can focus on people.
              </div>
              <ul className="svc-tcard-points">
                <li><CheckIcon />Fully managed payroll cycles with SLA-driven timelines</li>
                <li><CheckIcon />Employee data collation and pre-validation</li>
                <li><CheckIcon />Filing &amp; distribution of Form 16, returns, and audit-ready reports</li>
              </ul>
            </div>
            <div className="svc-tcard-footer"></div>
          </div>
          <div className="svc-tcard svc-tcard-3">
            <div className="svc-tcard-band">
              <div className="svc-tcard-num">03</div>
              <div className="svc-tcard-icon">
                <img src="/img/icon/payroll-consultants.webp" alt="Payroll Consultants" style={{ width: "28px", height: "28px", objectFit: "contain" }} />
              </div>
              <span className="svc-tcard-eyebrow">Consultancy</span>
              <h4 className="svc-tcard-title">Payroll Consultants</h4>
            </div>
            <div className="svc-tcard-body">
              <div className="svc-tcard-desc">
                When you need more than execution, you need optimization from a payroll consultant.
              </div>
              <ul className="svc-tcard-points">
                <li><CheckIcon />Audit of existing payroll practices and gap identification</li>
                <li><CheckIcon />Compliance alignment and risk mitigation</li>
                <li><CheckIcon />Industry-specific advisory on structuring and benefit planning</li>
                <li><CheckIcon />Regular updates on changing labor laws and statutory norms</li>
              </ul>
            </div>
            <div className="svc-tcard-footer"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── PROCESS TABS COMPONENT ──────────────────────────────────────
function TabServiceSection() {
  const [activeTab, setActiveTab] = useState(0);
  const total = servicesTabs.length;
  const svc = servicesTabs[activeTab];
  const goPrev = () => setActiveTab(i => Math.max(0, i - 1));
  const goNext = () => setActiveTab(i => Math.min(total - 1, i + 1));

  return (
    <section className="bfr-section">
      <div className="bfr-inner">

        {/* Header */}
        <div className="bfr-header">
          <div className="partners-header1" style={{ textAlign: 'center' }}>
            <h2 className="partners-eyebrow" style={{ marginBottom: '20px', textAlign: 'center' }}>Our Proven Payroll Process</h2>
          </div>
          <h3 className="bfr-title">
            Compliance-Focused. <span><i>Tech-Powered.</i></span> People-First.
          </h3>
          <p className="bfr-sub">
            A 360° payroll solution from a payroll company, built for precision, compliance, and continuous optimization.
          </p>
        </div>

        {/* Desktop Tabs */}
        <div className="bfr-tabs">
          {servicesTabs.map((t, i) => (
            <button
              key={i}
              className={`bfr-tab${activeTab === i ? " active" : ""}`}
              onClick={() => setActiveTab(i)}
            >
              <span className="bfr-tab-icon">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* Mobile Nav — prev/next + label */}
        <div className="bfr-mobile-nav">
          <button className="bfr-mobile-nav-btn" onClick={goPrev} disabled={activeTab === 0}>&#8592;</button>
          <span className="bfr-mobile-tab-label">{svc.label}</span>
          <button className="bfr-mobile-nav-btn" onClick={goNext} disabled={activeTab === total - 1}>&#8594;</button>
        </div>

        {/* Mobile Dots */}
        <div className="bfr-mobile-dots">
          {servicesTabs.map((t, i) => (
            <button key={i} className={`bfr-mobile-dot${activeTab === i ? " active" : ""}`} onClick={() => setActiveTab(i)} aria-label={t.label} />
          ))}
        </div>

        {/* Panel */}
        <div className="bfr-panel" key={activeTab}>
          <div className="bfr-panel-grid">

            {/* Left */}
            <div className="bfr-panel-left">
              <h4 className="bfr-panel-title">{svc.title}</h4>
              <p className="bfr-panel-desc">{svc.desc}</p>
              <ul className="bfr-features">
                {svc.features.map((f, i) => (
                  <li key={i}>
                    <span className="bfr-check">
                      <svg viewBox="0 0 12 12">
                        <polyline points="2,6 5,9 10,3" />
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right stat card */}
            <div className="bfr-panel-right">
              <div className="bfr-right-icon">{svc.rightIcon}</div>
              <div className="bfr-right-stat">
                <div className="bfr-right-stat-num">{svc.stat}</div>
                <div className="bfr-right-stat-label">{svc.statLabel}</div>
              </div>
              <div className="bfr-right-tags">
                {svc.tags.map((tag, i) => (
                  <span key={i} className="bfr-right-tag">{tag}</span>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

// ── STEP FLOW COMPONENT ──────────────────────────────────────────
function StepFlowSection() {
  return (
    <section className="sf-section">
      <div className="sf-inner">
        <div className="sf-header">
          <div className="partners-header1" style={{ textAlign: "center" }}>
            <div className="partners-eyebrow" style={{ marginBottom: "16px", color: "var(--orange)" }}>Why PCS?</div>
          </div>
          <h2 className="sf-heading"><span><i>Payroll Management</i></span> Works for Growing Businesses</h2>
          <p className="sf-subtext">
            PCS, a payroll company, streamlines payroll so you can do what really matters - look after your people and grow. With our accuracy-first approach, we verify every calculation from salaries to deductions, reduce errors, and pay on time. Your employees are paid accurately every time. <a className="pg-wd-link" href="/contact-us/">Talk to our team</a> to get started.
          </p>
        </div>

        <div className="sf-flow">
          {stepFlowData.map((step, i) => {
            const isOdd = i % 2 === 0;
            return (
              <div key={step.id} className="sf-card-wrap">
                <div className={`sf-card ${isOdd ? "sf-odd" : "sf-even"}`}>
                  <div className="sf-card-icon">{step.icon}</div>
                  <h3 className="sf-card-title">{step.title}</h3>
                  <div className="sf-card-desc">{step.desc}</div>
                </div>
                {i < stepFlowData.length - 1 && (
                  <div className="sf-arrow">
                    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path className="sf-arrow-tail" d="M8 24H36" stroke="#ed8337" strokeWidth="3" strokeLinecap="round" />
                      <path className="sf-arrow-head" d="M28 16L38 24L28 32" stroke="#ed8337" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── FAQ SECTION ──────────────────────────────────────────────────
function FAQSection() {
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };
  return (
    <section className="faq-section">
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

export default function PayrollManagement() {
  return (
    <Layout>
      <Head>
        <title>{META_TITLE}</title>
        <meta name="description" content={META_DESC} />
        <meta name="keywords" content={META_KEYWORDS} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={META_TITLE} />
        <meta property="og:description" content={META_DESC} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={IMAGE_URL} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={META_TITLE} />
        <meta name="twitter:description" content={META_DESC} />
        <meta name="twitter:image" content={IMAGE_URL} />
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Head>
      <div className="hr-page pg-payroll">
        <style>{`
          .pg-payroll .pg-wd-link,
          .pg-payroll .pg-wd-link span,
          .pg-payroll .pg-wd-link i {
            color: #f47c2c !important;
          }
          .pg-payroll .pg-wd-link {
            font-weight: 600;
            text-decoration: none !important;
            transition: opacity .2s ease;
          }
          .pg-payroll .pg-wd-link:hover { opacity: .8; text-decoration: none !important; }
        `}</style>
        <HeroSection />
        <ApproachSection />
        <ServicesSection />
        <TabServiceSection />
        <StepFlowSection />
        <FAQSection />
        <BlogSection />
        <CTASection />
      </div>
    </Layout>
  );
}