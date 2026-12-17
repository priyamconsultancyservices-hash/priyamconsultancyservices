import React, { useEffect, useState } from "react";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";

// ════════════════════════════════════════════
//  DATA
// ════════════════════════════════════════════

const TOC_ITEMS = [
    { id: "intro", label: "Introduction" },
    { id: "why", label: "Why Budget Planning Matters" },
    { id: "how-much", label: "How Much to Spend" },
    { id: "factors", label: "Budget Factors" },
    { id: "allocation", label: "Budget Allocation" },
    { id: "samples", label: "Sample Budgets" },
    { id: "startups", label: "Startups & Small Businesses" },
    { id: "steps", label: "Step-by-Step Plan" },
    { id: "roi", label: "Measuring ROI" },
    { id: "cost", label: "Agency vs Freelancer vs In-House" },
    { id: "mistakes", label: "Mistakes & Optimization" },
    { id: "conclusion", label: "Conclusion" },
    { id: "faq", label: "FAQs" },
];

const WHY = [
    "Link spending to targets such as leads, sales or enquiries",
    "Avoid spending too much money on ineffective channels of communication",
    "Control cash flow through spreading expenditure over the year",
    "Compare performance to a constant figure",
    "Confidently decide whether to spend more or less",
];

const STAGES = [
    { b: "Startup:", rest: "tends to allocate a higher percentage, since it needs to create brand awareness from scratch with minimal income for comparison." },
    { b: "Growing company:", rest: "usually spends 7-12% of its income to expand the channels that have proven effective." },
    { b: "Established company:", rest: "typically stays at 5-8%, concentrating on retention and efficiency." },
];

const FACTORS = [
    { title: "Business goals and revenue targets", desc: "A company seeking to double its sales requires a bigger budget compared to a company trying to retain its current level. Set your target revenue and work backwards to the necessary number of leads/customers." },
    { title: "Target audience and competitors", desc: "The easier your target audience is to approach and the fewer competitors fight for the same keyword positions, the fewer resources you will have to spend on marketing." },
    { title: "Sales cycle and average order value", desc: "A business selling low-priced products with quick purchases can see returns within days. One selling high-value services with a long decision process needs to budget for months of nurturing before sales arrive. A higher order value also allows you to spend more to win each customer." },
    { title: "In-house team vs agency costs", desc: "Who does the work changes your total cost. Hiring staff adds salaries and tools, while outside digital marketing services add monthly fees. Remember to budget for both the people and the media spend, such as ad costs." },
];

const CHANNELS = [
    { title: "SEO", desc: "Search Engine Optimization brings continuous and free visitors over the long term but requires a lot of time to pay off, therefore, you need to think of SEO budgeting as a long-term process. It fits perfectly with any type of business and is a good long-term foundation for marketing.", link: { to: "/seo", text: "You can engage an SEO company in Coimbatore to promote your business locally." } },
    { title: "Paid advertisements (Google and Meta)", desc: "Fast results and ability to increase or decrease advertising expenses – both apply to paid ads on Google and Meta. Begin with a minimum amount for Google Ads and then increase PPC ad budget only if it pays off, because expenses go up as your business scales." },
    { title: "Marketing through social media", desc: "Social media raises awareness, creates trust, and keeps you in front of your customers. Costs for social media marketing differ: organic posts cost mostly time, but paid social involves advertising." },
    { title: "Content marketing and email marketing", desc: "Blogs, videos, and guides are useful to do SEO and educate customers. Email marketing is cheap and effective for follow-up and repeat sales." },
    { title: "Website, tools, and analytics", desc: "Your website should be the destination point for all channels, so it needs to work fast and convert visitors. Reserve part of the budget for hosting, website improvement, and analytics." },
];

const SAMPLE_ROWS = [
    ["Startup or very small business", "Often 10% or more", "Website basics, local SEO, one or two paid channels, email list"],
    ["Small, growing business", "About 7% to 10%", "SEO, paid ads, social media, content, tracking"],
    ["Mid-size business", "About 6% to 8%", "Multi-channel campaigns, content, retention, automation"],
    ["Large business", "About 8% on average (Gartner 2026)", "Brand, paid media, technology, analytics"],
];

const START_TIPS = [
    "Begin with the basics: a speedy website and a complete Google Business Profile if you are working locally.",
    "Choose one or two channels according to your target audience, such as local SEO and a test in Google Ads.",
    "Develop your own email or WhatsApp contact base from day one, as these are your own channels.",
    "Allocate a portion of your budget, say 10%-15%, for experimenting with new ideas.",
    "Analyze results monthly and shift the budget where it works.",
    "Spending should be increased only when you are getting returns from the channel.",
];

const STEPS = [
    { title: "Identify your goals", desc: "Such as generating 100 qualified leads per month or a 20% increase in online sales." },
    { title: "Review past performance", desc: "What were the costs? What strategies have been effective, which ineffective?" },
    { title: "Select a strategy", desc: "This can be allocating percentages of revenue or working backward from goals to determine your target CPA (cost per acquisition)." },
    { title: "Set overall marketing budget", desc: "Ensure it matches your cash flow and margins." },
    { title: "Allocate budget across channels", desc: "Allocate more budget to channels where your audience is likely to be." },
    { title: "Reserve budget for testing", desc: "This budget should cover trying out new channels or campaigns." },
    { title: "Quarterly reviews", desc: "Review your marketing performance to make changes." },
];

const METRICS = [
    { b: "ROAS (Return On Ad Spend):", rest: "Revenue Generated by Ads / Amount Spent on Ads" },
    { b: "CPL (Cost Per Lead):", rest: "Total Amount Spent on a Campaign / Number of Leads generated" },
    { b: "CAC (Customer Acquisition Cost):", rest: "Total Sales & Marketing Expense / Number of Customers Acquired" },
    { b: "Conversion Rate:", rest: "Percentage of visitors taking the desired action, e.g. purchasing or asking for more information." },
    { b: "Customer Lifetime Value:", rest: "Total amount that a customer will spend with your company over time relative to the cost of acquiring the customer." },
];

const COST_ROWS = [
    ["In-house team", "Salaries plus tools and training", "Larger businesses with steady, ongoing work", "Fixed costs, and a single person rarely covers every skill"],
    ["Freelancer", "Hourly rate or per project", "Specific tasks such as design, content or setup", "Availability, and coordination across several freelancers"],
    ["Agency", "Monthly retainer, project fee or a share of ad spend", "Businesses that want a full team and strategy", "Clear reporting and scope, since ad spend is usually extra"],
];

const MISTAKES = [
    "Creating budgets without goals or monitoring",
    "Scattering an inadequate budget among too many channels",
    "Cutting down marketing budgets during periods when visibility is most important",
    "Assessing results prematurely, particularly those of SEO marketing",
    "Failing to consider other expenses besides the ad budget, like tools, content, and the website",
    "Never reevaluating and reallocating your budget",
];

const MAXIMISE = [
    "Evaluate your results monthly against your goals",
    "Shift budgets away from poor-performing channels to high-performing channels",
    "Stop spending on campaigns that fail to reach their goals after a reasonable period of time",
    "Improve your website and landing pages because higher conversions mean lower cost per customer",
    "Have a small budget for experiments",
];

const FAQS = [
    { q: "How much should a business spend on digital marketing?", a: "Generally, most businesses allocate around 5% to 10% of their revenues towards marketing, with digital being the biggest chunk. However, startups allocate more and well-established businesses allocate less. According to some sources, small businesses should spend around 7% to 8% of their revenue on marketing. This number can serve as a guideline." },
    { q: "What is the cost for digital marketing for a small business?", a: "The cost of digital marketing is contingent on your objectives, selected channels, and who does the job for you. As a rule, people start with allocating 7% to 10% of their revenues for marketing and distributing them among channels like SEO, ads, and social media. Advertising costs should be separated from service costs." },
    { q: "What should you expect as far as prices for a digital marketing agency?", a: "Prices charged by digital marketing agencies differ depending on location, services scope and experience of the agency. Generally, an agency will work for you on the basis of monthly retainer, project basis or a percentage of your ad spend, and advertising may be additionally priced. Make sure that there is a written quote comparing various options." },
    { q: "How do I make my digital marketing cost effective on budget?", a: "Identify which platforms your audience is using and focus only on them; choose either SEO or running a small test in Google Ads. Collect an email or WhatsApp database you control, set aside 10%-15% of the budget for testing and review results monthly; invest more once the channel starts paying off." },
    { q: "How will I allocate my budget to SEO, Google Ads, and social media marketing?", a: "Here is an example of an allocation that could be made by a small business: 30% to 35% paid advertising, 25% to 30% SEO and content creation, 10% to 15% social media marketing, 5% to 10% email marketing, and 10% to 15% for tools and analytics. These are guidelines, and you should adjust according to your results." },
    { q: "Do I need digital marketing services by a company, or can I do it myself?", a: "It all depends on your size and abilities. In-house is better for large companies that have a stable workload, while freelancers are more suitable for specific jobs. A digital marketing company allows you to have several skills at once. In many cases, digital marketing services are cheaper than hiring a whole team." },
];

const ARTICLES = [
    { title: "E-Commerce Website Development: A Complete Guide to Features, Platforms, and Strategies", href: "/article/ecommerce-website-development-complete-guide", date: "2026-10-09" },
    { title: "SEO for Small Businesses in India: 10 Proven Strategies That Actually Work", href: "/article/seo-strategies-for-small-businesses-india", date: "2026-08-04" },
    { title: "What Is Performance Marketing? A Complete Guide", href: "/article/best-performance-marketing-agencies", date: "" },
];

const RECENT_ARTICLES = [...ARTICLES].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)).slice(0, 4);

const RELATED_ARTICLES_API = "https://www.priyamconsultancy.com/blog/wp-json/wp/v2/posts?_embed&per_page=4";

const HUB_LINKS = [
    { label: "Website Development", href: "/website-development" },
    { label: "Digital Marketing", href: "/digital-marketing" },
    { label: "SEO", href: "/seo" },
    { label: "PPC / Performance Marketing", href: "/performance-marketing" },
    { label: "Social Media Marketing", href: "/social-media" },
    { label: "Content Marketing", href: "/content-marketing" },
    { label: "Email Marketing", href: "/email-marketing" },
    { label: "Graphic Design", href: "/graphic-design" },
];

const PAGE_TITLE = "How Much Should a Business Spend on Digital Marketing?";
const PAGE_DESC = "Planning your digital marketing budget? Explore business spending benchmarks, channel-wise budget allocation, marketing costs and practical tips to maximise your ROI.";
const SITE = "https://www.priyamconsultancy.com";
const PAGE_URL = `${SITE}/article/digital-marketing-budget-planning-for-startups`;
const PAGE_IMG = `${SITE}/img/article/digital-marketing-budget-planning.webp`;

const SCHEMA = [
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}/#breadcrumb`,
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: PAGE_TITLE, item: PAGE_URL },
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "Article",
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": PAGE_URL
        },
        "headline": PAGE_TITLE,
        "description": PAGE_DESC,
        "image": PAGE_IMG,
        "author": {
            "@type": "Organization",
            "name": "Priyam Consultancy Services",
            "url": "https://www.linkedin.com/company/107495499/"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Priyam Consultancy Services",
            "url": "https://www.priyamconsultancy.com",
            "logo": {
                "@type": "ImageObject",
                "url": "https://www.priyamconsultancy.com/img/priyam-consultancy-logo.png"
            },
            "sameAs": [
                "https://www.linkedin.com/company/107495499/"
            ]
        },
        "datePublished": "2026-11-19T09:00:00+05:30",
        "dateModified": "2026-11-19T09:00:00+05:30",
        "inLanguage": "en-IN",
        "articleSection": "Digital Marketing",
        "keywords": "digital marketing services, digital marketing company, cost effective digital marketing, cost for digital marketing, digital marketing agency rates, Digital marketing company in Coimbatore , SEO Company in Coimbatore ,SEO budget,Google Ads budget,Social media marketing costs,PPC advertising budget"
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
];

// Reusable lists and blocks
const BoldList = ({ items }) => (
    <ul>{items.map((i) => (<li key={i.b}><strong>{i.b}</strong> {i.rest}</li>))}</ul>
);

const List = ({ items, className }) => (
    <ul className={className}>{items.map((i) => (<li key={i}>{i}</li>))}</ul>
);

const Table = ({ head, rows }) => (
    <div className="tseo-table-scroll">
        <table className="tseo-tools-table">
            <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
                {rows.map((r) => (
                    <tr key={r[0]}>
                        {r.map((c, i) => <td key={c}>{i === 0 ? <strong>{c}</strong> : c}</td>)}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

// ════════════════════════════════════════════
//  STYLES
// ════════════════════════════════════════════

const STYLES = `
main { background:#fff; }
.tseo-breadcrumb{ padding:30px 24px; font-size:13px; color:#6B7A94; }
.tseo-breadcrumb a{ color:#6B7A94; }
.tseo-breadcrumb a:hover{ color:#ED8337; }
.tseo-breadcrumb .sep{ margin:0 6px; color:#F0E0D0; }
.tseo-page{ max-width:1350px; margin:0 auto; display:grid; grid-template-columns:300px minmax(0,1fr) 300px; gap:40px; padding:24px 24px 80px; align-items:start; font-family:'Poppins',system-ui,sans-serif; color:#0D1F3C; }
.tseo-page a{ color:inherit; text-decoration:none; }
.tseo-page h1,.tseo-page h2,.tseo-page h3,.tseo-page h4{ font-family:'Poppins',system-ui,sans-serif; font-weight:700; line-height:1.22; margin:0; color:#0D1F3C; }
.tseo-toc-wrap{ position:sticky; top:24px; align-self:start; max-height:calc(100vh - 48px); overflow-y:auto; }
.tseo-toc-label{ font-size:11px; letter-spacing:.12em; text-transform:uppercase; color:#6B7A94; font-weight:700; margin-bottom:14px; }
.tseo-toc{ list-style:none; margin:0; padding:0; border-left:1px solid #F0E0D0; }
.tseo-toc a{ display:flex; gap:10px; padding:7px 0 7px 16px; font-size:13.5px; color:#6B7A94; }
.tseo-toc .num{ font-family:'JetBrains Mono',monospace; font-size:11px; min-width:20px; }
.tseo-toc li.active{ box-shadow:inset 2px 0 0 #ED8337; }
.tseo-toc li.active a{ color:#ED8337; font-weight:600; }
.tseo-toc-progress{ margin-top:18px; padding-top:14px; border-top:1px solid #F0E0D0; font-size:12px; color:#6B7A94; }
.tseo-toc-bar{ height:3px; background:#FFF0E6; border-radius:3px; margin-top:8px; overflow:hidden; }
.tseo-toc-bar-fill{ height:100%; background:#ED8337; }
.tseo-content{ max-width:760px; min-width:0; }
.tseo-hero{ padding:8px 0 28px; }
.tseo-eyebrow{ font-size:12px; letter-spacing:.1em; text-transform:uppercase; color:#ED8337; font-weight:700; margin-bottom:14px; display:inline-block; background:#FFF4EE; padding:5px 10px; border-radius:8px; }
.tseo-hero h1{ font-size:40px; margin-bottom:32px; }
.tseo-hero-img{ width:100%; aspect-ratio:16/8; border-radius:14px; overflow:hidden; }
.tseo-hero-img img{ width:100%; height:100%; display:block; }
.tseo-content section{ margin-bottom:20px; scroll-margin-top:24px; }
.tseo-content h2{ font-size:27px; margin-bottom:16px; }
.tseo-content h3{ font-size:19px; font-weight:600; margin:22px 0 10px; }
.tseo-content p, .tseo-content li{ font-size:15px; line-height:1.75; color:#6B7A94; }
.tseo-content p{ margin:0 0 16px; }
.tseo-content ul{ padding-left:22px; margin:0 0 16px; }
.tseo-content li{ margin-bottom:6px; }
.tseo-content strong{ color:#0D1F3C; }
.tseo-content p a{ color:#ED8337; font-weight:600; }
.tseo-table-scroll{ overflow-x:auto; }
.tseo-tools-table{ width:100%; border-collapse:collapse; margin:18px 0; font-size:14.5px; display:table; }
.tseo-tools-table th{ text-align:left; padding:10px 12px; background:#FFF0E6; font-size:12px; text-transform:uppercase; color:#6B7A94; }
.tseo-tools-table td{ padding:12px; border-bottom:1px solid #F0E0D0; color:#2B362F; }
.tseo-content ul.tseo-checklist{ display:grid; gap:0px; list-style:none; padding:0; }
.tseo-checklist li{ display:flex; gap:12px; }
.tseo-checklist li::before{ content:"✓"; color:#ED8337; font-weight:700; }
.tseo-cta-banner{ background:linear-gradient(120deg,#004168,#0D1F3C 110%); border-radius:14px; padding:36px 34px; margin:25px 0 35px; display:flex; align-items:center; justify-content:space-between; gap:24px; flex-wrap:wrap; }
.tseo-content .tseo-cta-banner h3{ color:#fff; font-size:22px; margin:0 0 8px; }
.tseo-content .tseo-cta-banner p{ color:#D9E6DE; font-size:14.5px; margin:0; }
.tseo-page a.tseo-cta-btn{ background:#ED8337; color:#fff; font-weight:700; padding:13px 24px; border-radius:10px; font-size:14px; display:inline-block; }
.tseo-rail{ position:sticky; top:24px; display:flex; flex-direction:column; gap:28px; align-self:start; }
.tseo-rail-card{ background:#fff; border:1px solid #F0E0D0; border-radius:14px; padding:22px; }
.tseo-rail-title{ font-size:12px; letter-spacing:.1em; text-transform:uppercase; font-weight:700; margin-bottom:14px; }
.tseo-hub-link{ display:flex; justify-content:space-between; padding:9px 10px; font-size:13.5px; border-radius:8px; font-weight:500; }
.tseo-hub-link:hover{ background:#FFF4EE; color:#ED8337; }
.tseo-hub-link .arrow{ color:#F0E0D0; font-family:'JetBrains Mono',monospace; }
.tseo-hub-link:hover .arrow{ color:#ED8337; }
.tseo-article-card{ display:flex; gap:12px; padding:12px 0; border-bottom:1px solid #FFF0E6; }
.tseo-article-card .thumb{ width:56px; height:56px; flex-shrink:0; border-radius:10px; background:linear-gradient(135deg,#ED8337,#0D1F3C); overflow:hidden; }
.tseo-article-card img{ width:100%; height:100%; object-fit:cover; }
.tseo-article-card h5{ font-size:13.5px; line-height:1.35; margin:0; color:#0D1F3C; }
.tseo-rail-status{ font-size:13px; color:#6B7A94; }
.tseo-popular-row{ display:flex; gap:10px; padding:10px 0; border-bottom:1px solid #FFF0E6; font-size:13.5px; font-weight:600; line-height:1.35; }
.tseo-popular-row .rank{ font-family:'JetBrains Mono',monospace; color:#ED8337; }
.tseo-rail-cta{ background:#0D1F3C; }
.tseo-page .tseo-rail-cta h4{ font-size:18px; margin-bottom:8px; color:#fff; }
.tseo-rail-cta p{ font-size:13px; color:#C7CFC9; line-height:1.5; }
.tseo-page .tseo-rail-cta a.tseo-cta-btn{ display:block; text-align:center; }
.tseo-rail-cta .trust{ margin-top:14px; font-size:11px; color:#8C9A91; }
.tseo-faq-item{ border:1px solid #F0E0D0; border-radius:16px; margin-bottom:16px; }
.tseo-content .tseo-faq-item h3{ margin:0; font-size:16px; }
.tseo-faq-btn{ width:100%; display:flex; align-items:center; justify-content:space-between; gap:16px; padding:26px 24px; background:none; border:0; cursor:pointer; text-align:left; font:600 16px/1.6 'Poppins',system-ui,sans-serif; color:#0D1F3C; }
.tseo-faq-icon{ color:#ED8337; font-size:26px; font-weight:700; line-height:1; flex-shrink:0; }
.tseo-content .tseo-faq-item p{ margin:0; padding:0 24px 24px; }
@media (max-width:1180px){
  .tseo-page{ grid-template-columns:minmax(0,1fr); }
  .tseo-toc-wrap,.tseo-rail{ position:static; max-height:none; }
}
@media (max-width:640px){
  .tseo-hero h1{ font-size:30px; }
  .tseo-cta-banner{ flex-direction:column; align-items:flex-start; }
}
  #why {padding:0px}
`;

// ════════════════════════════════════════════
//  MAIN PAGE
// ════════════════════════════════════════════

function DigitalMarketingBudgetPlanning() {
    const [activeSection, setActiveSection] = useState("intro");
    const [progress, setProgress] = useState(0);
    const [openFaq, setOpenFaq] = useState(0);
    const [relatedArticles, setRelatedArticles] = useState([]);
    const [relatedLoading, setRelatedLoading] = useState(true);
    const [relatedError, setRelatedError] = useState(null);

    useEffect(() => {
        fetch(RELATED_ARTICLES_API)
            .then((r) => {
                if (!r.ok) throw new Error(`HTTP ${r.status}`);
                return r.json();
            })
            .then((data) => {
                setRelatedArticles(data.map((post) => ({
                    id: post.id,
                    title: (post.title?.rendered || "Untitled").replace(/&[^;]+;/g, " ").trim(),
                    link: post.link,
                    thumbnail: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null,
                })));
                setRelatedLoading(false);
            })
            .catch((err) => {
                setRelatedError(err.message);
                setRelatedLoading(false);
            });
    }, []);

    useEffect(() => {
        const sections = TOC_ITEMS.map((t) => document.getElementById(t.id)).filter(Boolean);
        function onScroll() {
            let current = "intro";
            sections.forEach((sec) => {
                if (sec.getBoundingClientRect().top <= 140) current = sec.id;
            });
            setActiveSection(current);
            const doc = document.documentElement;
            const pct = (window.scrollY / (doc.scrollHeight - window.innerHeight)) * 100;
            setProgress(Math.min(100, Math.max(0, pct)));
        }
        document.addEventListener("scroll", onScroll);
        onScroll();
        return () => document.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <Layout title={PAGE_TITLE} description={PAGE_DESC}>
            <Head>
                <title>{PAGE_TITLE}</title>
                <meta name="description" content={PAGE_DESC} />
                <meta name="keywords" content="digital marketing services, digital marketing company, cost effective digital marketing, cost for digital marketing, digital marketing agency rates, Digital marketing company in Coimbatore , SEO Company in Coimbatore ,SEO budget,Google Ads budget,Social media marketing costs,PPC advertising budget" />
                <link rel="canonical" href={PAGE_URL} />
                <meta name="robots" content="index, follow"></meta>
                <meta property="og:type" content="article" />
                <meta property="og:title" content={PAGE_TITLE} />
                <meta property="og:description" content={PAGE_DESC} />
                <meta property="og:url" content={PAGE_URL} />
                <meta property="og:site_name" content="Priyam Consultancy Services" />
                <meta property="og:image" content={PAGE_IMG} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={PAGE_TITLE} />
                <meta name="twitter:description" content={PAGE_DESC} />
                <meta name="twitter:image" content={PAGE_IMG} />
                <script type="application/ld+json">{JSON.stringify(SCHEMA)}</script>
            </Head>

            <style>{STYLES}</style>

            <nav className="tseo-breadcrumb">
                <Link to="/">Home</Link><span className="sep">/</span>
                <Link to={`${SITE}/blog/`}>Resources</Link><span className="sep">/</span>
                <Link to="/digital-marketing">Digital Marketing</Link><span className="sep">/</span>
                <span>Budget Planning</span>
            </nav>

            <div className="tseo-page">
                <aside className="tseo-toc-wrap">
                    <div className="tseo-toc-label">On this page</div>
                    <ul className="tseo-toc">
                        {TOC_ITEMS.map((item, i) => (
                            <li key={item.id} className={activeSection === item.id ? "active" : ""}>
                                <a href={`#${item.id}`}>
                                    <span className="num">{String(i).padStart(2, "0")}</span>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="tseo-toc-progress">
                        Reading progress
                        <div className="tseo-toc-bar">
                            <div className="tseo-toc-bar-fill" style={{ width: `${progress}%` }} />
                        </div>
                    </div>
                </aside>

                <main className="tseo-content">
                    <article>
                        <div className="tseo-hero">
                            <span className="tseo-eyebrow">Digital Marketing · Budget Guide</span>
                            <h1>Digital Marketing Budget Planning: How Much Should a Business Invest?</h1>
                            <div className="tseo-hero-img">
                                <img src="/img/article/digital-marketing-budget-planning.webp" alt="Digital marketing budget planning" />
                            </div>
                        </div>

                        <section id="intro">
                            <p>Eventually, every business owner ends up asking themselves this question: How much should we allocate for our marketing? Allocate too little, and your potential customers will never know about you. Allocate too much without a proper plan, and you risk losing your money on ineffective campaigns.</p>
                            <p>The process of budgeting for digital marketing helps solve this dilemma. It establishes the connection between the amount you allocate and the goals you are trying to achieve, ensuring that each rupee or dollar serves its purpose. In this guide, you will learn how much businesses usually allocate, what influences the proper allocation, where this money should be spent and how to measure its effectiveness. The guide is written in plain language for business owners and beginners in digital marketing.</p>
                        </section>

                        <section id="why">
                            <h2>Why Digital Marketing Budget Planning Matters for Businesses</h2>
                            <p>Without a plan, marketing expenditure can become reactive. The company advertises when sales are poor, and does not advertise at all if funds are low, but never knows what brought in customers.</p>
                            <p>With a clear budget for your digital marketing, you will:</p>
                            <List items={WHY} className="tseo-checklist" />
                        </section>

                        <section id="how-much">
                            <h2>How Much Should a Business Spend on Digital Marketing?</h2>
                            <p>It is believed that most companies allocate an average of 5% to 10% of their revenue on marketing activities, with digital being the biggest channel among these activities. Newly established or growing businesses tend to allocate more, while established businesses with stable demand tend to allocate less. There is no universal right number, and these should be taken just as a reference point.</p>
                            <h3>Percentage of budget from revenue</h3>
                            <p>The most popular approach is to consider the budget as a share of revenue. According to Gartner's CMO Spend Survey 2026, the average budget is 7.8% of company revenue, but the majority of survey respondents are big companies with annual revenues of over $1 billion. In smaller companies, a frequently quoted recommendation from US Small Business Administration is 7% to 8% of gross revenue, assuming good profit margins for companies with revenue below $5 million.</p>
                            <p>Here is an easy example. For a company with ₹50 lakh annual revenue allocating 8% budget, it means a total annual budget of ₹4 lakh, which is about ₹33,000 per month.</p>
                            <h3>Business stage-based budgeting</h3>
                            <BoldList items={STAGES} />
                            <h3>Budget by industry</h3>
                            <p>This factor is important. Companies that market to consumers (e-commerce, retail, local businesses) usually spend more compared to business-to-business organizations due to competition in a saturated market. The exact numbers vary from source to source, so consider the benchmarks in your particular industry as a guideline.</p>
                        </section>

                        <section id="factors">
                            <h2>Factors That Decide Your Digital Marketing Budget</h2>
                            <p>Companies earning the same amount can require quite distinct budgets. Here is what affects budgets the most.</p>
                            {FACTORS.map((f) => (
                                <div key={f.title}><h3>{f.title}</h3><p>{f.desc}</p></div>
                            ))}
                        </section>

                        <section id="allocation">
                            <h2>Digital Marketing Budget Allocation: Where Should the Money Go?</h2>
                            <p>After obtaining a total, divide the sum based on each of the marketing channels. How to divide depends on you, but here is what every channel brings you.</p>
                            {CHANNELS.map((c) => (
                                <div key={c.title}>
                                    <h3>{c.title}</h3>
                                    <p>{c.desc} {c.link && <Link to={c.link.to}>{c.link.text}</Link>}</p>
                                </div>
                            ))}
                        </section>

                        <section id="samples">
                            <h2>Sample Digital Marketing Budgets for Small, Mid-Size and Large Businesses</h2>
                            <p>The table below shows illustrative budgets. These are rules of thumb to help you start planning, not fixed standards.</p>
                            <Table head={["Business size", "Typical share of revenue", "Suggested focus"]} rows={SAMPLE_ROWS} />
                            <p>A possible split for a small business might be 30% to 35% paid ads, 25% to 30% SEO and content, 10% to 15% social media, 5% to 10% email, and 10% to 15% website, tools and analytics. Adjust this to your own results.</p>
                        </section>

                        <section id="startups">
                            <h2>Cost Effective Digital Marketing for Startups and Small Businesses: Where to Begin</h2>
                            <p>Cost-effective digital marketing is feasible on a small budget as long as it is concentrated. Scattering a little bit in all directions will not give good results anywhere.</p>
                            <List items={START_TIPS} />
                        </section>

                        <section id="steps">
                            <h2>How to Create a Digital Marketing Budget: Step-by-Step</h2>
                            <ul>
                                {STEPS.map((o) => (<li key={o.title}><strong>{o.title}:</strong> {o.desc}</li>))}
                            </ul>
                        </section>

                        <section id="roi">
                            <h2>How to Measure ROI and Track Your Digital Marketing Spend</h2>
                            <p>A budget becomes useless without seeing its results. The following are the metrics that need to be measured:</p>
                            <BoldList items={METRICS} />
                            <p>Set up your tracking before any expenditure, using tools such as Google Analytics and Conversion Tracking in your ad accounts. Analyze the figures on a monthly basis and benchmark them against your targets, so you can shift your budget accordingly.</p>
                        </section>

                        <section id="cost">
                            <h2>Cost for Digital Marketing: Digital Marketing Agency Rates vs Freelancer and In-House Pricing</h2>
                            <p>Digital marketing cost depends on the type of professional involved and the amount required. Digital marketing agency costs differ greatly from one market to another and from one scope to another; thus, comparison is important.</p>
                            <Table head={["Option", "How it is usually priced", "Best for", "Watch out for"]} rows={COST_ROWS} />
                            <p>In many cases, an outside firm will provide you with more skills for less money than hiring your own team of people. No matter which option you choose, be sure to know what is offered, how results are reported, and whether the advertising budget is separate.</p>
                        </section>

                        <section id="mistakes">
                            <h2>Common Digital Marketing Budget Mistakes to Avoid and How to Optimise Your Spend</h2>
                            <p>The following errors end up costing you the most money:</p>
                            <List items={MISTAKES} />
                            <h3>How to maximise your budget</h3>
                            <List items={MAXIMISE} className="tseo-checklist" />
                        </section>

                        <section id="conclusion">
                            <h2>Conclusion</h2>
                            <p>One question that may arise in relation to the budget allocation for digital marketing is the amount of money that a business should allocate. As mentioned above, the average amount to begin with could be around 7% to 8%. However, this amount will change depending on the stage in which a business currently is. The key thing is to tie your digital marketing efforts to tangible goals, spread across suitable channels, and track them.</p>
                            <p>Begin with an amount of money you can afford, monitor your progress, and let your budget grow and shrink depending on data. Over time, the right budgeting approach can make digital marketing not just an expense but a powerful tool for increasing the revenue.</p>
                            <p>Priyam Consultancy Services (PCS) offers digital marketing services that are useful for planning and allocating your budget to digital marketing efforts, from selection of suitable marketing channels to monitoring their results. We are also ready to help you estimate your budget for SEO campaigns, Google Ads and PPC campaigns and social media marketing.</p>
                        </section>

                        <div className="tseo-cta-banner">
                            <div>
                                <h3>Not Sure How Much to Invest in Digital Marketing?</h3>
                                <p>Priyam Consultancy Services helps businesses plan a digital marketing budget that fits their goals and brings measurable results. We'll review your current spend, understand your targets, and recommend the right mix of SEO, Google Ads and social media, so every rupee works harder to bring you more enquiries and customers.</p>
                            </div>
                            <Link className="tseo-cta-btn" to="/contact-us">Get Your Free Budget Review</Link>
                        </div>

                        <section id="faq">
                            <h2>Frequently Asked Questions</h2>
                            {FAQS.map((f, i) => (
                                <div className="tseo-faq-item" key={f.q}>
                                    <h3>
                                        <button type="button" className="tseo-faq-btn" aria-expanded={openFaq === i} aria-controls={`faq-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                                            <span>{i + 1}. {f.q}</span>
                                            <span className="tseo-faq-icon" aria-hidden="true">{openFaq === i ? "−" : "+"}</span>
                                        </button>
                                    </h3>
                                    <p id={`faq-${i}`} hidden={openFaq !== i}>{f.a}</p>
                                </div>
                            ))}
                        </section>
                    </article>
                </main>

                <aside className="tseo-rail">
                    <div className="tseo-rail-card">
                        <div className="tseo-rail-title">Digital Marketing Learning Hub</div>
                        {HUB_LINKS.map((l) => (
                            <Link className="tseo-hub-link" to={l.href} key={l.href}>{l.label} <span className="arrow">→</span></Link>
                        ))}
                    </div>

                    <div className="tseo-rail-card tseo-rail-cta">
                        <h4>Not Sure What Your Business Needs?</h4>
                        <p>Get a free consultation and a custom roadmap from our team at Priyam Consultancy Services, no commitment required.</p>
                        <Link className="tseo-cta-btn" to="/contact-us">Talk to Our Team</Link>
                        <div className="trust">20+ Industries Served</div>
                    </div>

                    <div className="tseo-rail-card">
                        <div className="tseo-rail-title">Related Blogs</div>
                        {relatedLoading && <p className="tseo-rail-status">Loading...</p>}
                        {relatedError && <p className="tseo-rail-status">Couldn't load articles.</p>}
                        {!relatedLoading && !relatedError && relatedArticles.length === 0 && (
                            <p className="tseo-rail-status">No related articles yet.</p>
                        )}
                        {relatedArticles.map((a) => (
                            <a className="tseo-article-card" key={a.id} href={a.link} target="_blank" rel="noreferrer">
                                <div className="thumb">
                                    {a.thumbnail && <img src={a.thumbnail} alt={a.title} loading="lazy" />}
                                </div>
                                <h5>{a.title}</h5>
                            </a>
                        ))}
                    </div>

                    <div className="tseo-rail-card">
                        <div className="tseo-rail-title">Popular Articles</div>
                        {RECENT_ARTICLES.map((p, i) => (
                            <div className="tseo-popular-row" key={p.href}>
                                <span className="rank">{String(i + 1).padStart(2, "0")}</span>
                                <Link to={p.href}>{p.title}</Link>
                            </div>
                        ))}
                    </div>
                </aside>
            </div>
        </Layout>
    );
}

export default DigitalMarketingBudgetPlanning;