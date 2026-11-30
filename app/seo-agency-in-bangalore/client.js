
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

import ContactForm1 from "@/components/sections/form1";
import BgLayout from "@/components/layout/bgLayout";

import {
  IconHome,
  IconCode,
  IconRocket,
  IconPlus,
  IconMinus,
  IconSearch,
  IconMapPin,
  IconDeviceDesktop,
  IconFileText,
  IconLink,
  IconShoppingCart,
  IconBrain,
  IconChartBar,
  IconBuildingStore,
  IconShieldCheck,
  IconTargetArrow,
  IconTrendingUp,
  IconUsers,
  IconSettings,
  IconWorld,
  IconArrowRight,
  IconCheck,
} from "@tabler/icons-react";

const faqs = [
  {
    question: "How long does SEO take to show real business results?",
    answer:
      "Most websites see noticeable traffic and ranking improvements within three to six months. Highly competitive industries in Bangalore may take six to nine months for top-three positions. Technical fixes and local optimizations often generate early wins much faster.",
  },
  {
    question: "Does my website need a technical audit before starting SEO?",
    answer:
      "Yes, every successful campaign begins with a complete technical health check. Hidden crawl errors, slow mobile loading, or duplicate pages block your content from ranking. Fixing your website foundation first maximizes the impact of every new blog and backlink.",
  },
  {
    question: "How much do SEO services in Bangalore cost?",
    answer:
      "SEO pricing depends on your website size, industry competition, and target geography. A local neighborhood campaign requires fewer resources than a pan-India or global strategy. Digital Solution 360 offers flexible monthly packages tailored to your exact business goals and budget.",
  },
  {
    question: "Can you optimize our website for AI search engines and ChatGPT?",
    answer:
      "Yes, our team structures your pages for Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO).",
  },
  {
    question: "Should I invest in SEO or Google Ads for my Bangalore business?",
    answer:
      "Google Ads delivers immediate leads today, yet SEO builds compounding organic traffic for the future. Running both channels together gives your brand maximum visibility across search results. Over time, strong organic rankings reduce your reliance on expensive ad spend.",
  },
  {
    question: "How does Digital Solution 360 measure SEO success?",
    answer:
      "We measure success through organic traffic growth, keyword rankings, qualified form fills, phone calls, and revenue. You receive clear monthly reports with actionable insights and zero confusing jargon.",
  },
];

const benefits = [
  {
    title: "Targeted Website Traffic",
    description:
      "We attract visitors actively searching for your exact products or services.",
    icon: IconTargetArrow,
  },
  {
    title: "Reduced Paid Ad Dependency",
    description:
      "Organic rankings bring steady leads without ongoing click charges.",
    icon: IconTrendingUp,
  },
  {
    title: "Higher Brand Credibility",
    description:
      "Top search positions signal authority and trust to cautious buyers.",
    icon: IconShieldCheck,
  },
  {
    title: "Better Conversion Rates",
    description:
      "Intent-matched landing pages guide users smoothly toward inquiries and sales.",
    icon: IconChartBar,
  },
  {
    title: "Lower Acquisition Costs",
    description:
      "Organic search delivers a much higher return on investment than short-term ads.",
    icon: IconSearch,
  },
  {
    title: "Long-Term Market Stability",
    description:
      "Strong technical foundations protect your rankings during major algorithm updates.",
    icon: IconWorld,
  },
];

const services = [
  {
    number: "01",
    title: "Local SEO for Neighborhood and City-Wide Reach",
    icon: IconMapPin,
    paragraphs: [
      'Local search optimization puts your business on the map for nearby customers. Buyers frequently search for services "near me" or add Bangalore neighborhood names like HSR Layout and Electronic City to their queries.',
      "We optimize your Google Business Profile, manage local citations, and build location-specific service pages. Your brand appears prominently in the Google Map Pack for high-intent local searches.",
    ],
  },
  {
    number: "02",
    title: "Technical SEO and Website Performance",
    icon: IconDeviceDesktop,
    paragraphs: [
      "A slow or broken website loses both search rankings and impatient visitors. Search engine bots must crawl and index your pages without any technical friction.",
      "Many modern websites use JavaScript frameworks like React or Angular, and crawlers sometimes read them as empty pages. Our technical team inspects your raw code, fixes broken links, optimizes Core Web Vitals, and adds clean schema markup.",
    ],
  },
  {
    number: "03",
    title: "On-Page SEO and Strategic Content Writing",
    icon: IconFileText,
    paragraphs: [
      "Search engines rely on clear page structure and helpful text to understand your offerings. We optimize page titles, meta descriptions, heading tags, internal links, and image attributes.",
      "Our writers create engaging blogs, product descriptions, and service pages tailored to your audience. Good content answers real customer questions, and it builds strong topical authority across your niche.",
    ],
  },
  {
    number: "04",
    title: "Ethical Off-Page SEO and Authority Building",
    icon: IconLink,
    paragraphs: [
      "Google measures your website's reputation through links and mentions from other trusted sites. Spammy link schemes harm your domain, and they trigger harsh search penalties.",
      "Digital Solution 360 builds high-quality backlinks through genuine digital PR, industry directories, and relevant guest articles. These authoritative signals push your pages ahead of tough competitors.",
    ],
  },
  {
    number: "05",
    title: "E-Commerce and Enterprise SEO",
    icon: IconShoppingCart,
    paragraphs: [
      "Online stores and large corporate portals manage thousands of product and category pages.",
      "Duplicate URLs, messy filters, and thin product descriptions often hurt e-commerce rankings. We streamline site architecture, optimize product schema, and improve category visibility for higher online orders.",
    ],
  },
  {
    number: "06",
    title: "AI Search, AEO, and GEO Optimization",
    icon: IconBrain,
    paragraphs: [
      "Search behavior has expanded beyond traditional blue links on Google. Users now ask complex questions on AI platforms, and they read instant AI summaries.",
      "We structure your content for Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO). Clear FAQs, structured entities, and authoritative data help AI tools cite your brand directly.",
    ],
  },
];

const process = [
  {
    title: "Discovery and Business Audit",
    description:
      "We analyze your business goals, current website health, and top competitors.",
  },
  {
    title: "Intent-Driven Keyword Research",
    description:
      "We find profitable search terms with strong buyer intent and realistic ranking potential.",
  },
  {
    title: "On-Page and Content Execution",
    description:
      "We refine existing pages, and we publish fresh, conversion-focused content clusters.",
  },
  {
    title: "Technical Foundation Fixes",
    description:
      "We resolve crawl errors, mobile usability issues, and slow page load speeds first.",
  },
  {
    title: "Transparent Tracking and Reporting",
    description:
      "We monitor rankings, traffic, and leads using Google Analytics and Search Console.",
  },
  {
    title: "White-Hat Authority Outreach",
    description:
      "We earn credible backlinks and brand mentions from respected industry websites.",
  },
];

const industries = [
  {
    title: "SaaS and IT Technology",
    description:
      "We target high-intent software comparison terms, and we drive qualified product demos.",
    icon: IconCode,
  },
  {
    title: "Healthcare and Clinics",
    description:
      "We boost local map visibility, and we build patient trust through accurate medical content.",
    icon: IconUsers,
  },
  {
    title: "Education and EdTech",
    description:
      "We help schools, colleges, and training institutes increase student admissions and inquiries.",
    icon: IconBrain,
  },
  {
    title: "Real Estate and Construction",
    description:
      "We capture property buyers searching by location, budget, and project type.",
    icon: IconBuildingStore,
  },
  {
    title: "E-Commerce and D2C Brands",
    description:
      "We improve product discovery, and we turn organic shoppers into repeat buyers.",
    icon: IconShoppingCart,
  },
  {
    title: "B2B Manufacturing and Services",
    description:
      "We connect suppliers and industrial firms with pan-India and global buyers.",
    icon: IconSettings,
  },
];

const reasons = [
  {
    title: "360-Degree Digital Expertise",
    description:
      "We combine SEO with web development, UI/UX design, and conversion optimization under one roof.",
  },
  {
    title: "Revenue-Focused Metrics",
    description:
      "We track real leads, phone calls, and sales rather than empty vanity numbers.",
  },
  {
    title: "100% Ethical White-Hat Practices",
    description:
      "Every optimization follows strict search engine guidelines for safe, lasting results.",
  },
  {
    title: "Custom Strategies for Every Budget",
    description:
      "We tailor campaign deliverables to match your exact growth stage and market goals.",
  },
  {
    title: "Dedicated Account Support",
    description:
      "Our specialists share regular updates, and they answer your questions promptly.",
  },
  {
    title: "Advanced Industry Tools",
    description:
      "We use Google Search Console, GA4, SEMrush, Moz, and PageSpeed Insights for accurate data.",
  },
];

const geography = [
  {
    scope: "Local Radius",
    businesses: "Clinics, salons, restaurants, retail stores",
    focus: 'Google Business Profile, "near me" terms, local reviews',
    metrics: "Phone calls, map directions, store visits",
  },
  {
    scope: "City-Wide",
    businesses: "Interior designers, home services, coaching centers",
    focus: "Service + Bangalore keywords, neighborhood landing pages",
    metrics: "Service inquiries, consultation bookings",
  },
  {
    scope: "Pan-India",
    businesses: "D2C brands, manufacturers, national distributors",
    focus: "Category depth, state hubs, national digital PR",
    metrics: "Online orders, regional B2B leads",
  },
  {
    scope: "Global Markets",
    businesses: "SaaS firms, IT exporters, tech consultancies",
    focus: "Country targeting, international speed, global authority",
    metrics: "Software demos, enterprise sign-ups",
  },
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mb-10">
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider ${
          light
            ? "bg-white/10 text-blue-200"
            : "bg-blue-50 text-blue-600"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-blue-500" />
        {eyebrow}
      </span>

      <h2
        className={`mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl ${
          light ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-3xl text-base leading-8 sm:text-lg ${
            light ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default function SEOAgencyBangalore() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <BgLayout>
      <main className="overflow-hidden bg-white">

        {/* HERO SECTION */}
        <section className="relative flex min-h-[560px] items-center overflow-hidden px-4 pb-20 pt-32 sm:px-8 lg:min-h-[650px] lg:px-16">
          <div className="absolute inset-0">
            <img
              src="/images/seo-agency-bangalore-og.webp"
              alt="SEO Agency in Bangalore"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/95 via-[#071426]/80 to-[#071426]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/60 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl"
            >
              <div className="mb-7 flex flex-wrap items-center gap-3 text-sm text-white/75">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 transition hover:text-blue-300"
                >
                  <IconHome size={17} />
                  Home
                </Link>
                <span>/</span>
                <span className="text-white">SEO Agency in Bangalore</span>
              </div>

              <span className="mb-6 inline-flex items-center gap-2 rounded-lg border border-blue-300/30 bg-blue-500/15 px-4 py-2 text-sm font-semibold text-blue-200 backdrop-blur-md">
                <IconSearch size={18} />
                Digital Growth & SEO Solutions
              </span>

              <h1 className="mb-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Best SEO Agency in Bangalore:
                <span className="block text-blue-400">
                  Drive Real Organic Growth
                </span>
                with Digital Solution 360
              </h1>

              <p className="mb-8 max-w-3xl text-base leading-8 text-gray-200 sm:text-lg lg:text-xl">
                Digital Solution 360 builds customized search strategies for
                lasting business success. We help your brand stand out in
                crowded search results with measurable organic growth.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="https://wa.me/919990556217"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl bg-amber-500 px-7 py-4 font-bold text-white shadow-xl shadow-amber-900/20 transition hover:-translate-y-1 hover:bg-amber-600"
                >
                  Talk to Our Experts
                  <IconRocket size={21} />
                </Link>

                <Link
                  href="/seo-services"
                  className="inline-flex items-center gap-3 rounded-xl border border-white/40 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  Explore SEO Services
                  <IconArrowRight size={20} />
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/80">
                <span className="flex items-center gap-2">
                  <IconCheck size={17} className="text-blue-400" />
                  Data-Driven SEO
                </span>
                <span className="flex items-center gap-2">
                  <IconCheck size={17} className="text-blue-400" />
                  Ethical Strategies
                </span>
                <span className="flex items-center gap-2">
                  <IconCheck size={17} className="text-blue-400" />
                  Measurable Growth
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* MAIN CONTENT AND SIDEBAR */}
        <section className="px-4 py-14 sm:px-8 lg:px-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-12 lg:gap-12">

            {/* LEFT CONTENT */}
            <div className="min-w-0 space-y-16 lg:col-span-8">

              {/* INTRODUCTION */}
              <section>
                <SectionHeading
                  eyebrow="SEO Growth Strategy"
                  title="Best SEO Agency in Bangalore: Drive Real Organic Growth with Digital Solution 360"
                  description="23 & 24 Nov 2026"
                />

                <div className="mb-7 overflow-hidden rounded-2xl">
                  <img
                    src="/images/seo-agency-bangalore-og.webp"
                    alt="Digital Solution 360 SEO Services in Bangalore"
                    className="max-h-[420px] w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="space-y-5 text-base leading-8 text-gray-600 sm:text-lg">
                  <p>
                    Bangalore is the technology and startup hub of India.
                    Every business in this active city competes hard for
                    online attention.
                  </p>

                  <p>
                    Digital Solution 360 builds customized search strategies
                    for lasting business success. We are a trusted SEO agency
                    in Bangalore that helps your brand stand out in crowded
                    search results.
                  </p>

                  <p>
                    We focus on real organic traffic, qualified leads, and
                    measurable revenue growth. More than 65% of online users
                    click on the first ten search results on Google.
                  </p>

                  <p>
                    Search engine optimization creates a permanent digital
                    asset for your growing brand. Good SEO lowers your
                    customer acquisition costs, and it builds deep market
                    trust over time. Our team at Digital Solution 360
                    combines technical skill with creative content, and we
                    put your website at the top.
                  </p>

                  <p className="rounded-xl border-l-4 border-blue-500 bg-blue-50 p-5 font-semibold text-gray-800">
                    <Link
                      href="https://wa.me/919990556217"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline underline-offset-4 hover:text-blue-800"
                    >
                      Talk to our experts
                    </Link>{" "}
                    for a virtual demonstration of our{" "}
                    <Link
                      href="https://www.digitalsolution360.com/seo-services"
                      className="text-blue-600 underline underline-offset-4 hover:text-blue-800"
                    >
                      SEO services in Bangalore
                    </Link>
                    !
                  </p>
                </div>
              </section>

              {/* WHY SEO */}
              <section>
                <SectionHeading
                  eyebrow="Why SEO Matters"
                  title="Why Your Bangalore Business Needs Expert SEO Services"
                  description="Bangalore hosts thousands of ambitious startups, global IT firms, local clinics, and retail brands. Without a solid search presence, your competitors capture your ideal buyers every day."
                />

                <p className="mb-5 text-base leading-8 text-gray-600 sm:text-lg">
                  A professional SEO agency in Bangalore understands local
                  market trends and global search standards. Digital Solution
                  360 prepares your website for traditional search rankings
                  and modern AI discovery.
                </p>

                <p className="mb-8 text-base leading-8 text-gray-600 sm:text-lg">
                  We align every webpage with clear buyer intent, and your
                  visitors turn into loyal paying clients.
                </p>

                <h3 className="mb-6 text-xl font-bold text-gray-900 sm:text-2xl">
                  Key Benefits of Hiring a Dedicated SEO Partner
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  {benefits.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="rounded-2xl border border-gray-100 bg-gray-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-lg"
                      >
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                          <Icon size={25} />
                        </div>
                        <h4 className="mb-2 font-bold text-gray-900">
                          {item.title}
                        </h4>
                        <p className="text-sm leading-7 text-gray-600">
                          {item.description}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </section>

              {/* SERVICES */}
              <section>
                <SectionHeading
                  eyebrow="Our SEO Services"
                  title="Comprehensive SEO Solutions by Digital Solution 360"
                  description="Every company has unique goals, target audiences, and geographic boundaries. A neighborhood dental clinic in Indiranagar needs different keywords than a SaaS startup in Whitefield or Koramangala."
                />

                <p className="mb-8 text-base leading-8 text-gray-600 sm:text-lg">
                  We never use copy-paste templates for our clients. Digital
                  Solution 360 studies your specific industry, and we build a
                  tailored roadmap for success.
                </p>

                <div className="space-y-5">
                  {services.map((service, index) => {
                    const Icon = service.icon;
                    return (
                      <motion.div
                        key={service.number}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-lg sm:p-7"
                      >
                        <div className="mb-5 flex items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                            <Icon size={25} />
                          </div>

                          <div className="min-w-0">
                            <span className="text-xs font-bold tracking-widest text-blue-500">
                              SEO SERVICE {service.number}
                            </span>
                            <h3 className="mt-1 text-lg font-bold leading-snug text-gray-900 sm:text-xl">
                              {service.title}
                            </h3>
                          </div>
                        </div>

                        <div className="space-y-4 text-base leading-8 text-gray-600">
                          {service.paragraphs.map((paragraph, i) => (
                            <p key={i}>{paragraph}</p>
                          ))}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </section>

              {/* SEO PROCESS */}
              <section>
                <SectionHeading
                  eyebrow="How We Work"
                  title="Our Proven 6-Step SEO Process at Digital Solution 360"
                  description="Successful search optimization follows a clear, disciplined, and data-backed workflow. We keep you informed at every stage, and you always see real progress."
                />

                <div className="relative space-y-5">
                  <div className="absolute bottom-8 left-[23px] top-8 hidden w-px bg-blue-200 sm:block" />

                  {process.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.06 }}
                      className="relative flex gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-5 transition hover:bg-white hover:shadow-md sm:gap-6"
                    >
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-extrabold text-white shadow-lg shadow-blue-100">
                        {index + 1}
                      </div>

                      <div>
                        <h3 className="mb-2 text-lg font-bold text-gray-900">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-7 text-gray-600 sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* INDUSTRIES */}
              <section>
                <SectionHeading
                  eyebrow="Industries We Serve"
                  title="Industries We Serve Across Bangalore"
                  description="Different sectors face distinct search challenges and customer journeys. Digital Solution 360 brings proven cross-industry experience to every campaign."
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  {industries.map((industry, index) => {
                    const Icon = industry.icon;
                    return (
                      <motion.div
                        key={industry.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                      >
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <Icon size={24} />
                        </div>
                        <h3 className="mb-2 font-bold text-gray-900">
                          {industry.title}
                        </h3>
                        <p className="text-sm leading-7 text-gray-600">
                          {industry.description}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </section>

              {/* GEOGRAPHY TABLE */}
              <section>
                <SectionHeading
                  eyebrow="Geographic Targeting"
                  title="SEO Geography Strategy Comparison"
                  description="Choosing the right geographic focus shapes your entire keyword plan and website structure. Digital Solution 360 helps you target the exact regions of your active buyers."
                />

                <div className="overflow-hidden rounded-2xl border border-gray-200">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="bg-[#102b49] text-white">
                          <th className="px-5 py-4 font-bold">Target Scope</th>
                          <th className="px-5 py-4 font-bold">Ideal Businesses</th>
                          <th className="px-5 py-4 font-bold">Primary Focus Areas</th>
                          <th className="px-5 py-4 font-bold">Key Success Metrics</th>
                        </tr>
                      </thead>
                      <tbody>
                        {geography.map((item, index) => (
                          <tr
                            key={item.scope}
                            className={`border-t border-gray-100 ${
                              index % 2 === 0 ? "bg-gray-50" : "bg-white"
                            }`}
                          >
                            <td className="px-5 py-5 font-bold text-blue-600">
                              {item.scope}
                            </td>
                            <td className="px-5 py-5 leading-6 text-gray-600">
                              {item.businesses}
                            </td>
                            <td className="px-5 py-5 leading-6 text-gray-600">
                              {item.focus}
                            </td>
                            <td className="px-5 py-5 leading-6 text-gray-600">
                              {item.metrics}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* WHY CHOOSE US */}
              <section>
                <SectionHeading
                  eyebrow="Why Digital Solution 360"
                  title="Why Choose Digital Solution 360 as Your SEO Agency in Bangalore"
                  description="Selecting an agency is a major investment in your company's future. Many providers promise overnight rankings through risky shortcuts, yet those tactics always fail."
                />

                <p className="mb-8 text-base leading-8 text-gray-600 sm:text-lg">
                  Digital Solution 360 believes in honest work, clear
                  communication, and sustainable growth.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {reasons.map((item, index) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-gray-100 bg-gray-50 p-5"
                    >
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white">
                        <IconCheck size={19} />
                      </div>
                      <h3 className="mb-2 font-bold text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-7 text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* FAQ */}
              <section id="faqs">
                <SectionHeading
                  eyebrow="Have Questions?"
                  title="Frequently Asked Questions"
                  description="Find answers to common questions about SEO services in Bangalore."
                />

                <div className="space-y-4">
                  {faqs.map((faq, index) => {
                    const isOpen = openIndex === index;

                    return (
                      <motion.div
                        key={faq.question}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35 }}
                        className={`overflow-hidden rounded-2xl border transition-all ${
                          isOpen
                            ? "border-blue-200 bg-blue-50/40 shadow-md"
                            : "border-gray-200 bg-white hover:border-blue-200"
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setOpenIndex(isOpen ? null : index)
                          }
                          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                        >
                          <span className="text-base font-bold leading-7 text-gray-900 sm:text-lg">
                            {faq.question}
                          </span>

                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                              isOpen
                                ? "bg-blue-600 text-white"
                                : "bg-blue-50 text-blue-600"
                            }`}
                          >
                            {isOpen ? (
                              <IconMinus size={20} />
                            ) : (
                              <IconPlus size={20} />
                            )}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="border-t border-blue-100 px-5 pb-6 pt-4 sm:px-6">
                                <p className="text-sm leading-8 text-gray-600 sm:text-base">
                                  {faq.answer}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </section>

              {/* CONCLUSION CTA */}
              <section className="relative overflow-hidden rounded-3xl bg-[#102b49] p-7 sm:p-10 lg:p-12">
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

                <div className="relative z-10">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-200">
                    <IconRocket size={17} />
                    Start Growing Today
                  </span>

                  <h2 className="mb-5 mt-5 text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
                    Partner with Digital Solution 360 Today
                  </h2>

                  <p className="mb-5 text-base leading-8 text-gray-300 sm:text-lg">
                    Your customers are searching online right now for your
                    exact solutions. Our team is ready for you; contact us
                    now!
                  </p>

                  <p className="mb-8 text-base leading-8 text-gray-300 sm:text-lg">
                    Let Digital Solution 360 transform your website into a
                    high-performing lead generation engine.
                  </p>

                  <p className="mb-8 font-semibold text-white">
                    Visit{" "}
                    <Link
                      href="https://www.digitalsolution360.com/"
                      className="text-blue-300 underline underline-offset-4"
                    >
                      digitalsolution360.com
                    </Link>{" "}
                    today for your free website SEO audit!
                  </p>

                  <Link
                    href="https://wa.me/919990556217"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-xl bg-amber-500 px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-amber-600"
                  >
                    Get Your Free SEO Consultation
                    <IconArrowRight size={20} />
                  </Link>
                </div>
              </section>

            </div>

            {/* RIGHT SIDEBAR */}
            <aside className="min-w-0 lg:col-span-4">
              <div className="space-y-7 lg:sticky lg:top-28">

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-lg sm:p-6">
                  <div className="mb-5">
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                      Let's Connect
                    </span>
                    <h3 className="mt-2 text-xl font-extrabold text-gray-900">
                      Grow Your Business With SEO
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      Tell us about your business and growth goals.
                    </p>
                  </div>

                  <ContactForm1 />
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg">
                  <h3 className="mb-5 border-b border-gray-100 pb-4 text-lg font-extrabold text-gray-900">
                    Our Digital Services
                  </h3>

                  <ul className="space-y-4 text-sm font-medium text-gray-600">
                    <li>
                      <Link
                        href="/seo-agency-in-bangalore"
                        className="flex items-center gap-3 text-blue-600"
                      >
                        <IconSearch size={19} />
                        SEO Agency in Bangalore
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/seo-services"
                        className="flex items-center gap-3 transition hover:text-blue-600"
                      >
                        <IconChartBar size={19} />
                        SEO Services
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/web-design-services"
                        className="flex items-center gap-3 transition hover:text-blue-600"
                      >
                        <IconDeviceDesktop size={19} />
                        Web Design Services
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/ui-ux-design-services"
                        className="flex items-center gap-3 transition hover:text-blue-600"
                      >
                        <IconSettings size={19} />
                        UI / UX Design
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/wordpress-development-services"
                        className="flex items-center gap-3 transition hover:text-blue-600"
                      >
                        <IconCode size={19} />
                        WordPress Development
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/shopify-development-services"
                        className="flex items-center gap-3 transition hover:text-blue-600"
                      >
                        <IconShoppingCart size={19} />
                        Shopify Development
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 p-6 text-white shadow-lg">
                  <IconRocket size={34} className="mb-4" />
                  <h3 className="mb-3 text-xl font-extrabold">
                    Ready to Grow Your Online Visibility?
                  </h3>
                  <p className="mb-5 text-sm leading-7 text-blue-100">
                    Get in touch with our team and discuss your SEO growth
                    strategy.
                  </p>
                  <Link
                    href="https://wa.me/919990556217"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-blue-700 transition hover:bg-blue-50"
                  >
                    Talk to Our Experts
                    <IconArrowRight size={19} />
                  </Link>
                </div>

              </div>
            </aside>

          </div>
        </section>
      </main>
    </BgLayout>
  );
}
