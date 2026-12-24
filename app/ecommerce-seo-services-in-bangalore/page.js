import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Sparkles,
  MapPin,
  TrendingUp,
  ShieldCheck,
  Layers,
  Globe,
  ShoppingCart,
  Code2,
  ChartNoAxesCombined,
  CheckCircle2,
  Phone,
  ChevronDown,
  Bot,
  Zap,
  Target,
  BarChart3,
  Award,
  Users,
  Smartphone,
  Gauge,
  Link2,
  Package,
  Tags,
  Store,
  FileSearch,
  Settings,
  Rocket,
  MousePointerClick,
} from "lucide-react";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const services = [
  {
    icon: Search,
    title: "Ecommerce Keyword Research",
    description:
      "Find high-intent product and category keywords that help your online store reach shoppers ready to purchase.",
  },
  {
    icon: Package,
    title: "Product Page Optimization",
    description:
      "Optimize product titles, descriptions, images and metadata to improve search visibility and conversions.",
  },
  {
    icon: Layers,
    title: "Category Page SEO",
    description:
      "Build optimized category pages with relevant content, structured navigation and targeted keywords.",
  },
  {
    icon: Code2,
    title: "Technical Ecommerce SEO",
    description:
      "Resolve indexing, duplicate content, crawlability and technical issues affecting your online store.",
  },
];

const benefits = [
  {
    icon: TrendingUp,
    title: "Higher Search Rankings",
    description:
      "Improve the visibility of your product and category pages for relevant, high-intent Google searches.",
  },
  {
    icon: Users,
    title: "More Organic Traffic",
    description:
      "Attract qualified shoppers who are actively searching for products offered by your online store.",
  },
  {
    icon: ShoppingCart,
    title: "Increased Conversions",
    description:
      "Improve product descriptions, website navigation and shopping experiences to encourage more purchases.",
  },
  {
    icon: ShieldCheck,
    title: "Stronger Brand Authority",
    description:
      "Build customer trust through valuable content, strong search visibility and a consistent online presence.",
  },
  {
    icon: Target,
    title: "Lower Acquisition Costs",
    description:
      "Develop sustainable organic traffic and reduce long-term dependence on expensive paid advertising.",
  },
  {
    icon: MapPin,
    title: "Bangalore Market Reach",
    description:
      "Connect with local shoppers across Koramangala, Whitefield, Indiranagar, HSR Layout and other areas.",
  },
];

const platforms = [
  "Shopify",
  "WooCommerce",
  "WordPress",
  "D2C Stores",
  "Custom Ecommerce",
];

const platformSolutions = [
  {
    icon: Store,
    title: "Shopify SEO Services",
    description:
      "Our Shopify SEO services in Bangalore focus on optimizing store structure, product collections, metadata and duplicate URL issues. We improve theme performance and help search engines discover your products efficiently.",
    points: [
      "Shopify collection optimization",
      "Product metadata and URL optimization",
      "Duplicate content management",
    ],
  },
  {
    icon: Globe,
    title: "WooCommerce SEO Services",
    description:
      "Our WooCommerce SEO services in Bangalore improve WordPress store architecture, product schema, category pages and website performance to support better organic visibility.",
    points: [
      "WooCommerce product SEO",
      "Product and review schema",
      "Category and technical optimization",
    ],
  },
  {
    icon: Rocket,
    title: "D2C Brand SEO Solutions",
    description:
      "As a D2C SEO agency in Bangalore, we help independent brands strengthen their identity, reach niche audiences and compete with established ecommerce marketplaces.",
    points: [
      "D2C brand keyword strategy",
      "Content and brand positioning",
      "Organic customer acquisition",
    ],
  },
];

const optimizations = [
  {
    icon: Gauge,
    title: "Site Speed Optimization",
    description:
      "Compress product images, improve code efficiency and optimize loading performance for a smoother shopping experience.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Optimization",
    description:
      "Make product browsing, navigation and checkout experiences responsive across smartphones and tablets.",
  },
  {
    icon: Link2,
    title: "Clean URL Structures",
    description:
      "Create readable and SEO-friendly URLs for product pages, categories and important store sections.",
  },
  {
    icon: Code2,
    title: "Product Schema Markup",
    description:
      "Implement relevant structured data to help search engines understand product details, prices and availability.",
  },
  {
    icon: FileSearch,
    title: "XML Sitemap Management",
    description:
      "Maintain accurate XML sitemaps and improve product discovery through efficient crawling and indexing.",
  },
];

const process = [
  {
    number: "01",
    icon: Search,
    title: "Deep Keyword Research",
    description:
      "Identify relevant product keywords, transactional search phrases and buyer queries to attract customers with purchase intent.",
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Competitor Gap Analysis",
    description:
      "Analyze competing Bangalore ecommerce businesses and discover opportunities to improve your search performance.",
  },
  {
    number: "03",
    icon: Package,
    title: "On-Page Product Optimization",
    description:
      "Improve product titles, descriptions, image alt text, headings and metadata to make every important page search-friendly.",
  },
  {
    number: "04",
    icon: Layers,
    title: "Category Page Enhancement",
    description:
      "Create useful category content, improve internal linking and organize your store architecture for better visibility.",
  },
  {
    number: "05",
    icon: Globe,
    title: "High-Quality Link Building",
    description:
      "Build relevant backlinks and genuine brand mentions through reputable websites, blogs and industry publications.",
  },
  {
    number: "06",
    icon: Settings,
    title: "Technical SEO Audits",
    description:
      "Identify and resolve crawl errors, broken links, indexing problems, duplicate pages and other technical SEO issues.",
  },
];

const faqs = [
  {
    question:
      "How long does ecommerce SEO take to show real results?",
    answer:
      "Most online stores may start noticing improvements in organic traffic within three to six months. However, results depend on website condition, competition, domain authority and the consistency of SEO activities. Sustainable growth requires ongoing optimization and monitoring.",
  },
  {
    question:
      "Why should I choose Digital Solution 360 for my online store?",
    answer:
      "Digital Solution 360 combines local market insights with technical SEO, product optimization, keyword research and content strategies. Our focus is on attracting qualified shoppers and improving your store's organic growth and revenue opportunities.",
  },
  {
    question:
      "Do you offer SEO services for both Shopify and WooCommerce stores?",
    answer:
      "Yes. We provide Shopify and WooCommerce SEO services, including technical audits, product page optimization, category optimization, structured data implementation, website speed improvements and indexing management.",
  },
  {
    question:
      "How much do ecommerce SEO services cost in Bangalore?",
    answer:
      "Pricing depends on your ecommerce platform, website size, number of products, competition and business objectives. We offer flexible SEO packages for startups, small businesses and growing ecommerce brands.",
  },
  {
    question:
      "Can ecommerce SEO help my store compete with big marketplaces?",
    answer:
      "Yes. A focused ecommerce SEO strategy can help your store target specific product searches, niche audiences and long-tail keywords. Optimized product pages, useful content and strong brand authority can help independent stores compete more effectively.",
  },
];

const stats = [
  { value: "1640", label: "Ratings" },
  { value: "253+", label: "Projects Done" },
  { value: "SEO", label: "Growth Strategy" },
];

export const metadata = {
  title:
    "Ecommerce SEO Services in Bangalore | Ecommerce SEO Company",
  description:
    "Grow your online store with professional Ecommerce SEO Services in Bangalore. Digital Solution 360 offers Shopify, WooCommerce, product and technical SEO to increase organic traffic and sales.",
  alternates: {
    canonical:
      "https://www.digitalsolution360.com/ecommerce-seo-services-in-bangalore",
  },
  openGraph: {
    title:
      "Ecommerce SEO Services in Bangalore | Digital Solution 360",
    description:
      "Get professional ecommerce SEO services in Bangalore. Improve product rankings, organic traffic and online sales with Digital Solution 360.",
    url:
      "https://www.digitalsolution360.com/ecommerce-seo-services-in-bangalore",
    images: [
      {
        url: "/market/seo/hero-image.webp",
        width: 1200,
        height: 630,
        alt: "Ecommerce SEO Services in Bangalore",
      },
    ],
  },
};

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}) {
  return (
    <div
      className={`mb-7 max-w-3xl ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-blue-700">
        <Sparkles size={13} />
        {eyebrow}
      </span>

      <h2 className="text-2xl font-black leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-[38px]">
        {title}
      </h2>

      {description && (
        <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
          {description}
        </p>
      )}
    </div>
  );
}

function ContactButtons() {
  return (
    <div className="flex flex-wrap gap-2.5">
      <Link
        href="/contact-us"
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-700/15 transition hover:bg-blue-800"
      >
        Get Free Consultation
        <ArrowRight size={16} />
      </Link>

      <Link
        href="/services"
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-blue-500 hover:text-blue-700"
      >
        Explore Services
        <ArrowUpRight size={16} />
      </Link>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <span className="mb-2 inline-block text-[10px] font-extrabold uppercase tracking-[0.16em] text-blue-700">
      {children}
    </span>
  );
}

export default function EcommerceSEOPage() {
  return (
    <>
      <Header />

      <main className="overflow-hidden bg-white text-slate-900">
        {/* HERO */}

        <section className="relative overflow-hidden bg-gradient-to-br from-[#eef6ff] via-white to-[#eaf2ff]">
          <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-300/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-0 h-72 w-72 rounded-full bg-cyan-200/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-[1400px] items-center gap-5 px-4 py-8 sm:px-7 sm:py-11 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-12 lg:py-12">
            <div className="relative z-10">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-wider text-blue-700 shadow-sm sm:text-xs">
                <Sparkles size={14} />
                Ecommerce SEO
                <span className="text-blue-300">/</span>
                Online Store Growth
                <span className="text-blue-300">/</span>
                Bangalore
              </div>

              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                <Link href="/" className="transition hover:text-blue-700">
                  Home
                </Link>
                <span>›</span>
                <span className="text-blue-700">
                  SEO in Bangalore
                </span>
              </div>

              <h1 className="max-w-2xl text-[34px] font-black leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[53px]">
                Grow Your Business on the Internet with Professional
                <span className="mt-1 block text-blue-700">
                  Ecommerce SEO Services in Bangalore
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
                Have you ever wondered why some online stores appear
                at the top of Google while others remain buried on
                later pages? In today's competitive digital market,
                search visibility makes a real difference.
              </p>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-[15px]">
                Digital Solution 360 provides professional ecommerce
                SEO services in Bangalore to help online stores
                attract ready-to-buy shoppers, improve product
                rankings and generate sustainable organic growth.
              </p>

              <div className="mt-5">
                <ContactButtons />
              </div>

              <div className="mt-7 grid max-w-[520px] grid-cols-3 border-t border-blue-200/70 pt-5">
                {stats.map((item, index) => (
                  <div
                    key={item.value}
                    className={`${
                      index !== 0
                        ? "border-l border-blue-200 pl-3 sm:pl-5"
                        : ""
                    } pr-2`}
                  >
                    <p className="text-base font-black text-blue-700 sm:text-xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[10px] font-semibold leading-4 text-slate-500 sm:text-xs">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[610px]">
              <div className="absolute inset-10 rounded-full bg-blue-300/30 blur-3xl" />

              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="/market/seo/hero-image.webp"
                  alt="Professional Ecommerce SEO Services in Bangalore"
                  width={900}
                  height={650}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-auto w-full object-contain"
                />
              </div>

              <div className="absolute left-0 top-5 hidden items-center gap-2.5 rounded-xl border border-blue-100 bg-white p-3 shadow-lg sm:flex">
                <span className="rounded-lg bg-purple-100 p-2 text-purple-700">
                  <ShoppingCart size={21} />
                </span>
                <div>
                  <p className="text-xs font-extrabold">
                    Ecommerce SEO
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Product Visibility
                  </p>
                </div>
              </div>

              <div className="absolute bottom-5 right-0 hidden items-center gap-2.5 rounded-xl border border-blue-100 bg-white p-3 shadow-lg sm:flex">
                <span className="rounded-lg bg-blue-100 p-2 text-blue-700">
                  <TrendingUp size={21} />
                </span>
                <div>
                  <p className="text-xs font-extrabold">
                    Organic Growth
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Traffic & Sales
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO */}

        <section className="px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto grid max-w-[1250px] items-center gap-7 md:grid-cols-[0.8fr_1.2fr] lg:gap-10">
            <div className="relative mx-auto w-full max-w-[340px]">
              <div className="absolute inset-5 rounded-full bg-blue-100 blur-3xl" />

              <div className="relative flex aspect-square items-center justify-center rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-100">
                <div className="relative flex h-40 w-40 items-center justify-center rounded-3xl border border-white bg-white shadow-xl sm:h-48 sm:w-48">
                  <div className="absolute -right-4 -top-4 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-purple-700 shadow-md">
                    <Sparkles size={27} />
                  </div>

                  <ShoppingCart
                    size={88}
                    strokeWidth={1.2}
                    className="text-blue-600"
                  />

                  <div className="absolute -bottom-3 -left-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white shadow-lg">
                    <TrendingUp size={23} />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionLabel>
                Ecommerce Search Growth
              </SectionLabel>

              <h2 className="text-2xl font-black leading-tight sm:text-3xl">
                Professional Ecommerce SEO Company in Bangalore
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Bangalore is India's startup capital, and online
                shopping continues to grow across the city. Every
                day, thousands of customers use Google to discover
                products, compare prices and find trusted online
                stores.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Your online store needs to appear where these
                potential customers are searching. Without strong
                search visibility, competitors can capture valuable
                traffic and sales opportunities.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Digital Solution 360 is a trusted ecommerce SEO
                company in Bangalore. We combine keyword research,
                technical optimization, product page improvements
                and strategic content to help your business grow.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Product SEO",
                  "Technical SEO",
                  "Shopify SEO",
                  "WooCommerce SEO",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS */}

        <section className="bg-[#f5f9ff] px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <SectionHeading
              eyebrow="Why Choose Ecommerce SEO"
              title="Why Your Store Needs Ecommerce SEO Services in Bangalore"
              description="Build a stronger online presence, reach active shoppers and turn organic search visibility into valuable business opportunities."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="group flex gap-4 rounded-xl border border-blue-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg sm:p-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <div>
                      <span className="text-[10px] font-black tracking-widest text-blue-500">
                        0{index + 1}
                      </span>

                      <h3 className="text-base font-extrabold text-slate-900">
                        {benefit.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-6 text-slate-600">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 p-5 sm:p-6">
              <h3 className="text-base font-extrabold text-slate-900">
                Grow Your Online Store Across Bangalore
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                From growing startups in HSR Layout to established
                retail businesses in Whitefield, Indiranagar and
                Koramangala, every ecommerce brand needs a
                competitive online presence. Our online store SEO
                strategies help businesses connect with relevant
                shoppers across Bangalore and Karnataka.
              </p>
            </div>
          </div>
        </section>

        {/* PLATFORM SOLUTIONS */}

        <section className="px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <SectionHeading
              eyebrow="Platform Expertise"
              title="Tailored Ecommerce SEO Solutions for Every Online Business"
              description="Every ecommerce platform has different technical requirements. We develop platform-specific SEO strategies that improve website performance, product discovery and organic rankings."
            />

            <div className="mb-5 flex flex-wrap justify-center gap-2">
              {platforms.map((platform) => (
                <span
                  key={platform}
                  className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-800"
                >
                  {platform}
                </span>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {platformSolutions.map((platform) => {
                const Icon = platform.icon;

                return (
                  <div
                    key={platform.title}
                    className="group rounded-xl border border-blue-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg sm:p-6"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                      <Icon size={24} />
                    </div>

                    <h3 className="text-lg font-extrabold text-slate-900">
                      {platform.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {platform.description}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {platform.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-start gap-2"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-green-600"
                          />
                          <span className="text-xs font-semibold text-slate-600">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* TECHNICAL OPTIMIZATION */}

        <section className="bg-[#f5f9ff] px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <SectionHeading
              eyebrow="Technical Excellence"
              title="Essential Ecommerce Website Optimizations"
              description="We optimize important technical elements of your online store to make product discovery easier for customers and search engines."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {optimizations.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group rounded-xl border border-blue-100 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                        <Icon size={23} />
                      </div>

                      <span className="text-3xl font-black text-blue-100">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>

                    <div className="mt-4 h-1 w-10 rounded-full bg-blue-600 transition-all group-hover:w-full" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROCESS */}

        <section className="px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <SectionHeading
              eyebrow="Our Approach"
              title="Our Proven Process for Ecommerce SEO Services in Bangalore"
              description="We don't believe in guesswork or generic templates. Every online store gets a structured SEO roadmap based on its products, competition and business goals."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {process.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className="group relative overflow-hidden rounded-xl border border-blue-100 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                        <Icon size={23} />
                      </div>

                      <span className="text-3xl font-black text-blue-100">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>

                    <div className="mt-4 h-1 w-10 rounded-full bg-blue-600 transition-all group-hover:w-full" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* GROW YOUR BUSINESS */}

        <section className="bg-gradient-to-br from-[#edf5ff] via-white to-[#f0f1ff] px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto grid max-w-[1300px] items-center gap-7 lg:grid-cols-2 lg:gap-10">
            <div className="relative mx-auto w-full max-w-[480px]">
              <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-lg sm:p-6">
                <div className="mb-4 flex items-center gap-3 rounded-xl bg-blue-50 p-3">
                  <div className="rounded-lg bg-blue-700 p-2 text-white">
                    <ShoppingCart size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      Ecommerce SEO
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Online Store Performance
                    </p>
                  </div>

                  <span className="ml-auto rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-700">
                    Strategy
                  </span>
                </div>

                <div className="rounded-xl border border-slate-100 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-400">
                        Organic Search Optimization
                      </p>
                      <p className="mt-1 text-xl font-black text-slate-900">
                        Store Growth
                      </p>
                    </div>

                    <div className="rounded-xl bg-green-50 p-2.5 text-green-600">
                      <TrendingUp size={25} />
                    </div>
                  </div>

                  <div className="flex h-28 items-end gap-2 border-b border-slate-200 px-2">
                    {[30, 45, 38, 62, 55, 80, 95].map(
                      (height, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-md bg-gradient-to-t from-blue-700 to-cyan-400"
                          style={{ height: `${height}%` }}
                        />
                      )
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      "Organic Traffic",
                      "Product SEO",
                      "Conversions",
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-blue-50 px-2.5 py-1.5 text-[10px] font-bold text-blue-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionLabel>
                Affordable Ecommerce SEO
              </SectionLabel>

              <h2 className="text-2xl font-black leading-tight sm:text-3xl lg:text-[38px]">
                Grow Your Online Store with Affordable Ecommerce SEO Services in Bangalore
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Running a successful online business requires more
                than an attractive website. You need a strong
                technical foundation, relevant product content and
                a strategy that attracts customers who are ready
                to buy.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Hire an ecommerce SEO consultant in Bangalore
                from Digital Solution 360 and get a clear roadmap
                for your online store. We track important
                performance metrics and provide transparent
                reporting to help you understand your SEO progress.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Our affordable ecommerce SEO services in Bangalore
                are designed for startups, small businesses and
                growing brands. Flexible strategies help you
                prioritize your requirements and scale your
                organic growth over time.
              </p>

              <div className="mt-5 space-y-3">
                {[
                  "Improve product and category rankings",
                  "Attract high-intent organic shoppers",
                  "Strengthen website technical performance",
                  "Build long-term organic brand authority",
                  "Track SEO performance with transparent reports",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5"
                  >
                    <CheckCircle2
                      className="shrink-0 text-green-600"
                      size={19}
                    />
                    <span className="text-sm font-semibold text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <ContactButtons />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}

        <section className="bg-[#f5f9ff] px-4 py-8 sm:px-7 sm:py-10 lg:px-12">
          <div className="mx-auto max-w-[1000px]">
            <SectionHeading
              eyebrow="Have Questions?"
              title="Frequently Asked Questions"
              description="Everything you need to know about ecommerce SEO services in Bangalore."
            />

            <div className="space-y-2.5">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:border-blue-300 open:border-blue-300 open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-4 sm:px-5 sm:py-4 marker:hidden [&::-webkit-details-marker]:hidden">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-extrabold text-blue-700 transition group-open:bg-blue-700 group-open:text-white">
                      0{index + 1}
                    </span>

                    <span className="flex-1 text-sm font-bold leading-6 text-slate-800 transition group-hover:text-blue-700">
                      {faq.question}
                    </span>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-500 transition group-open:rotate-180 group-open:bg-blue-50 group-open:text-blue-700">
                      <ChevronDown size={18} />
                    </span>
                  </summary>

                  <div className="border-t border-slate-100 px-4 pb-4 pl-[60px] pt-3 sm:px-5 sm:pl-[68px]">
                    <p className="max-w-3xl text-sm leading-6 text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CONTENT */}

        <section className="border-t border-slate-100 bg-[#f5f9ff] px-4 py-8 sm:px-7 sm:py-10 lg:px-12">
          <div className="mx-auto max-w-[1150px]">
            <SectionLabel>
              Digital Solution 360
            </SectionLabel>

            <h2 className="text-xl font-black text-slate-900 sm:text-2xl lg:text-3xl">
              Partner with Digital Solution 360 for Ecommerce SEO Growth
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Your online store deserves consistent organic
              traffic, better product visibility and sustainable
              sales opportunities. Don't let technical issues,
              weak content or poor search rankings limit your
              business growth.
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Digital Solution 360 combines local market knowledge
              with proven ecommerce SEO techniques to help
              businesses improve their search performance. Whether
              you operate a Shopify store, WooCommerce website or
              independent D2C brand, our team can help you develop
              a strategy aligned with your goals.
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Visit{" "}
              <Link
                href="https://www.digitalsolution360.in/"
                className="font-bold text-blue-700 hover:underline"
              >
                Digital Solution 360
              </Link>{" "}
              to explore our complete digital marketing solutions.
              Contact our Bangalore team today for a free website
              audit and discover opportunities to improve your
              online store's organic visibility.
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Looking for professional SEO support?{" "}
              <Link
                href="/contact-us"
                className="font-bold text-blue-700 hover:underline"
              >
                Contact our SEO specialists today
              </Link>{" "}
              and take the first step towards stronger search
              rankings and long-term ecommerce growth.
            </p>
          </div>
        </section>

        {/* BOTTOM CTA */}

        <section className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-800 to-purple-700 px-4 py-8 sm:px-7 sm:py-10 lg:px-12">
          <div className="absolute -left-20 -top-24 h-60 w-60 rounded-full border-[30px] border-white/10" />
          <div className="absolute -bottom-28 -right-16 h-64 w-64 rounded-full border-[32px] border-white/10" />

          <div className="relative mx-auto flex max-w-[1250px] flex-col items-center justify-between gap-5 text-center lg:flex-row lg:text-left">
            <div>
              <h2 className="text-xl font-black text-white sm:text-2xl lg:text-3xl">
                Ready to Grow Your Online Store with Ecommerce SEO?
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
                Get a customized ecommerce SEO strategy to improve
                product rankings, attract qualified shoppers and
                grow your online business in Bangalore.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-center gap-2.5">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-extrabold text-blue-800 shadow-md transition hover:bg-blue-50"
              >
                Get Free Consultation
                <ArrowRight size={16} />
              </Link>

              <Link
                href="https://wa.me/919990556217"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-white hover:text-green-700"
              >
                WhatsApp Us
                <Phone size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
