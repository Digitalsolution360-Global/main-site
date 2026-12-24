
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, Search, Sparkles, MapPin,
  TrendingUp, ShieldCheck, Layers, Globe, MessageSquareText,
  Code2, ChartNoAxesCombined, Eye, CheckCircle2, Phone,
  ChevronDown, Bot, Zap, Target, BarChart3, Award, Users,
} from "lucide-react";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const services = [
  {
    icon: Bot,
    title: "Direct Answer Formatting",
    description: "Structure your content with clear, relevant answers that AI platforms can easily understand and reference.",
  },
  {
    icon: Layers,
    title: "Entity-Based Optimization",
    description: "Build strong brand entities and consistent business information across trusted websites.",
  },
  {
    icon: Globe,
    title: "Multi-Platform AI Reach",
    description: "Improve your brand presence across ChatGPT, Gemini, Perplexity and Google AI Overviews.",
  },
  {
    icon: MessageSquareText,
    title: "Conversational Intent Matching",
    description: "Align your content with natural questions and the search intent of potential customers.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Higher Brand Trust",
    description: "Build brand credibility through useful content, reliable information and relevant AI citations.",
  },
  {
    icon: MapPin,
    title: "Hyper-Local Bangalore Targeting",
    description: "Reach customers across Koramangala, Whitefield, Indiranagar, HSR Layout and other local areas.",
  },
  {
    icon: TrendingUp,
    title: "Better Conversion Opportunities",
    description: "Attract informed visitors who already understand your services and are actively looking for solutions.",
  },
  {
    icon: Target,
    title: "Future-Ready Search Strategy",
    description: "Combine traditional SEO with modern AI optimization to strengthen your long-term online visibility.",
  },
];

const process = [
  {
    number: "01",
    icon: Search,
    title: "AI Visibility & Technical Audit",
    description: "We analyze website performance, crawlability, indexing and AI bot accessibility to identify opportunities.",
  },
  {
    number: "02",
    icon: Code2,
    title: "Structured Schema Markup",
    description: "Implement relevant JSON-LD schema for services, FAQs, business information and other important entities.",
  },
  {
    number: "03",
    icon: MessageSquareText,
    title: "Answer-First Content",
    description: "Create helpful service pages and informative content with direct answers to important customer questions.",
  },
  {
    number: "04",
    icon: Globe,
    title: "Digital PR & Brand Mentions",
    description: "Strengthen online authority through relevant citations, business listings and genuine third-party mentions.",
  },
  {
    number: "05",
    icon: ChartNoAxesCombined,
    title: "Visibility Tracking",
    description: "Monitor brand mentions, search performance and AI visibility to continuously improve your strategy.",
  },
];

const faqs = [
  {
    question: "What is the main difference between traditional SEO and GEO?",
    answer: "Traditional SEO helps your website rank higher in standard search results. GEO focuses on making your brand and content easier for generative AI platforms to understand, reference and cite in AI-generated answers.",
  },
  {
    question: "How long do AI and GEO SEO campaigns take in Bangalore?",
    answer: "Initial improvements can vary depending on your website, competition and existing authority. A meaningful GEO strategy generally requires consistent optimization and monitoring over several months.",
  },
  {
    question: "Does Digital Solution 360 manage both local Google rankings and AI visibility?",
    answer: "Yes. We combine traditional SEO, local search optimization and Generative Engine Optimization to strengthen your presence across search engines and AI-powered discovery platforms.",
  },
  {
    question: "Which AI search platforms do you optimize for?",
    answer: "Our strategies consider ChatGPT, Google AI Overviews, Gemini, Perplexity and Microsoft Copilot, along with traditional search engines.",
  },
  {
    question: "Can small businesses in Bengaluru afford AI and GEO SEO services?",
    answer: "Yes. We offer flexible SEO strategies for startups, small businesses and growing brands based on their goals, competition and marketing requirements.",
  },
];

const platforms = [
  "ChatGPT",
  "Google AI Overviews",
  "Gemini",
  "Perplexity",
  "Microsoft Copilot",
];

const stats = [
  { value: "AI SEO", label: "Modern Search Strategy" },
  { value: "GEO", label: "Generative Optimization" },
  { value: "Local", label: "Bangalore Targeting" },
];

export const metadata = {
  title: "AI and GEO SEO Services in Bangalore | Digital Solution 360",
  description:
    "Grow your business with AI and GEO SEO Services in Bangalore. Improve your Google rankings, AI visibility, brand authority and qualified leads with Digital Solution 360.",
  alternates: {
    canonical: "https://www.digitalsolution360.com/ai-geo-seo-services-bangalore",
  },
  openGraph: {
    title: "AI and GEO SEO Services in Bangalore | Digital Solution 360",
    description:
      "Improve your search visibility with professional AI SEO and Generative Engine Optimization services in Bangalore.",
    url: "https://www.digitalsolution360.com/ai-geo-seo-services-bangalore",
    images: [
      {
        url: "/market/seo/hero-image.webp",
        width: 1200,
        height: 630,
        alt: "AI and GEO SEO Services in Bangalore",
      },
    ],
  },
};

function SectionHeading({ eyebrow, title, description, align = "center" }) {
  return (
    <div className={`mb-7 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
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
        Get Free Consultation <ArrowRight size={16} />
      </Link>
      <Link
        href="/services"
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-blue-500 hover:text-blue-700"
      >
        Explore Services <ArrowUpRight size={16} />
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

export default function BangaloreAISEOPage() {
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
                AI SEO <span className="text-blue-300">/</span>
                GEO SEO <span className="text-blue-300">/</span>
                Next-Gen Search
              </div>

              <h1 className="max-w-2xl text-[34px] font-black leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[53px]">
                AI & GEO SEO Services
                <span className="mt-1 block text-blue-700">in Bangalore</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
                Search is evolving beyond traditional rankings. Customers
                increasingly discover businesses through AI-powered search
                experiences. Make your brand easier to find, understand and
                trust with modern AI and GEO SEO strategies.
              </p>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-[15px]">
                Digital Solution 360 combines technical SEO, helpful content
                and geographic optimization to improve your online visibility
                across Bangalore.
              </p>

              <div className="mt-5">
                <ContactButtons />
              </div>

              <div className="mt-7 grid max-w-[520px] grid-cols-3 border-t border-blue-200/70 pt-5">
                {stats.map((item, index) => (
                  <div key={item.value} className={`${index !== 0 ? "border-l border-blue-200 pl-3 sm:pl-5" : ""} pr-2`}>
                    <p className="text-base font-black text-blue-700 sm:text-xl">{item.value}</p>
                    <p className="mt-1 text-[10px] font-semibold leading-4 text-slate-500 sm:text-xs">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[610px]">
              <div className="absolute inset-10 rounded-full bg-blue-300/30 blur-3xl" />
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="/market/seo/hero-image.webp"
                  alt="AI and GEO SEO Services in Bangalore"
                  width={900}
                  height={650}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-auto w-full object-contain"
                />
              </div>

              <div className="absolute left-0 top-5 hidden items-center gap-2.5 rounded-xl border border-blue-100 bg-white p-3 shadow-lg sm:flex">
                <span className="rounded-lg bg-purple-100 p-2 text-purple-700">
                  <Bot size={21} />
                </span>
                <div>
                  <p className="text-xs font-extrabold">AI Search</p>
                  <p className="text-[10px] text-slate-500">ChatGPT, Gemini, Perplexity</p>
                </div>
              </div>

              <div className="absolute bottom-5 right-0 hidden items-center gap-2.5 rounded-xl border border-blue-100 bg-white p-3 shadow-lg sm:flex">
                <span className="rounded-lg bg-blue-100 p-2 text-blue-700">
                  <TrendingUp size={21} />
                </span>
                <div>
                  <p className="text-xs font-extrabold">GEO SEO</p>
                  <p className="text-[10px] text-slate-500">Brand Visibility</p>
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
                  <Bot size={88} strokeWidth={1.2} className="text-blue-600" />
                  <div className="absolute -bottom-3 -left-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white shadow-lg">
                    <TrendingUp size={23} />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionLabel>Understanding Modern Search</SectionLabel>
              <h2 className="text-2xl font-black leading-tight sm:text-3xl">
                Understanding AI SEO and Generative Engine Optimization (GEO)
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Traditional SEO focuses on ranking web pages for relevant
                keywords. AI SEO builds on this foundation by improving how
                search engines and AI systems discover and understand your
                website.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Generative Engine Optimization (GEO) focuses on improving the
                chances of your brand being referenced in AI-generated answers.
                It combines useful content, structured information, topical
                authority and trusted online mentions.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                For example, a customer searching for the best software
                company in Koramangala or a digital agency in Indiranagar may
                use an AI assistant instead of browsing multiple websites.
                Your business needs a strong, consistent online presence to
                compete for these discovery opportunities.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Technical SEO", "AI Visibility", "Entity SEO", "Local GEO"].map((item) => (
                  <span key={item} className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="bg-[#f5f9ff] px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <SectionHeading
              eyebrow="Our Expertise"
              title="Our AI & GEO SEO Services"
              description="Practical optimization strategies designed to improve your brand's discoverability across search engines and AI platforms."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={service.title} className="group rounded-xl border border-blue-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg sm:p-5">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                      <Icon size={23} />
                    </div>
                    <span className="text-[10px] font-black tracking-widest text-blue-500">0{index + 1}</span>
                    <h3 className="mt-1.5 text-base font-extrabold leading-6 text-slate-900">{service.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">{service.description}</p>
                    <div className="mt-4 flex items-center text-xs font-bold text-blue-700">
                      Learn More <ArrowUpRight size={14} className="ml-1 transition group-hover:translate-x-1" />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl border border-blue-100 bg-white px-4 py-4">
              <p className="mb-3 text-center text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
                Platforms We Optimize For
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {platforms.map((platform) => (
                  <span key={platform} className="rounded-full border border-blue-100 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-800">
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <div className="mb-7 grid gap-3 lg:grid-cols-[1fr_0.85fr] lg:items-end">
              <div>
                <SectionLabel>Why Modern Businesses Need GEO</SectionLabel>
                <h2 className="max-w-2xl text-2xl font-black leading-tight sm:text-3xl lg:text-[36px]">
                  Why Businesses Need AI and GEO SEO Services in Bangalore
                </h2>
              </div>
              <p className="text-sm leading-6 text-slate-600 sm:text-[15px]">
                Bangalore's competitive business environment demands a
                stronger digital presence. Your customers are discovering
                brands through both traditional search and emerging AI tools.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title} className="group flex gap-4 rounded-xl border border-slate-100 bg-white p-5 transition hover:border-blue-200 hover:shadow-md sm:p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white transition group-hover:bg-blue-800">
                      <Icon size={23} />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">{benefit.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-slate-600">{benefit.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 p-5 sm:p-6">
              <h3 className="text-base font-extrabold text-slate-900">Build a Stronger Presence Across Bangalore</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                From startups in HSR Layout to IT companies in Whitefield and
                retail businesses in Jayanagar, every business needs relevant
                online visibility. Digital Solution 360 combines local SEO
                signals with GEO strategies to strengthen your digital
                authority and attract qualified leads across Karnataka.
              </p>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-[#f5f9ff] px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <SectionHeading
              eyebrow="Our Approach"
              title="Our Core AI & GEO SEO Process"
              description="A transparent, structured and data-driven workflow focused on sustainable search visibility and meaningful business growth."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {process.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.number} className="group relative overflow-hidden rounded-xl border border-blue-100 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                        <Icon size={23} />
                      </div>
                      <span className="text-3xl font-black text-blue-100">{item.number}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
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
                    <Search size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">AI & GEO SEO</p>
                    <p className="text-[10px] text-slate-500">Search visibility overview</p>
                  </div>
                  <span className="ml-auto rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-700">Strategy</span>
                </div>

                <div className="rounded-xl border border-slate-100 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-400">Search Optimization</p>
                      <p className="mt-1 text-xl font-black text-slate-900">AI Search</p>
                    </div>
                    <div className="rounded-xl bg-green-50 p-2.5 text-green-600">
                      <TrendingUp size={25} />
                    </div>
                  </div>

                  <div className="flex h-28 items-end gap-2 border-b border-slate-200 px-2">
                    {[30, 45, 38, 62, 55, 80, 95].map((height, i) => (
                      <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-blue-700 to-cyan-400" style={{ height: `${height}%` }} />
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {platforms.slice(0, 4).map((platform) => (
                      <span key={platform} className="rounded-md bg-blue-50 px-2.5 py-1.5 text-[10px] font-bold text-blue-700">{platform}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionLabel>Smarter Digital Growth</SectionLabel>
              <h2 className="text-2xl font-black leading-tight sm:text-3xl lg:text-[38px]">
                Grow Your Business Visibility with AI & GEO SEO
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Your brand deserves to be discovered wherever customers
                search. Digital Solution 360 develops practical AI and GEO
                SEO strategies to improve your website's visibility across
                traditional search engines and modern AI platforms.
              </p>

              <div className="mt-5 space-y-3">
                {[
                  "Improve search and AI discoverability",
                  "Attract relevant local and organic traffic",
                  "Build long-term brand authority",
                  "Strengthen your competitive online presence",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="shrink-0 text-green-600" size={19} />
                    <span className="text-sm font-semibold text-slate-700">{item}</span>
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
      description="Everything you need to know about AI and GEO SEO services in Bangalore."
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
            <SectionLabel>Digital Solution 360</SectionLabel>
            <h2 className="text-xl font-black text-slate-900 sm:text-2xl lg:text-3xl">
              Partner with Digital Solution 360 for Modern Search Growth
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Choosing the right digital marketing partner can shape your
              long-term online success. Digital Solution 360 combines
              established SEO practices with modern AI optimization to help
              businesses improve their digital visibility.
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Visit{" "}
              <Link href="https://www.digitalsolution360.in/" className="font-bold text-blue-700 hover:underline">
                Digital Solution 360
              </Link>{" "}
              to explore our digital marketing solutions. Our team focuses
              on practical strategies, transparent reporting and measurable
              business growth.
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Do not let your competitors take all the opportunities in
              modern search.{" "}
              <Link href="https://www.digitalsolution360.in/contact-us" className="font-bold text-blue-700 hover:underline">
                Contact our specialists today
              </Link>{" "}
              for a consultation and take the first step towards stronger
              search visibility.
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
                Ready to Grow with AI & GEO SEO in Bangalore?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
                Get a customized SEO strategy to improve your visibility,
                attract the right audience and grow your business online.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-center gap-2.5">
              <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-extrabold text-blue-800 shadow-md transition hover:bg-blue-50">
                Get Free Consultation <ArrowRight size={16} />
              </Link>
              <Link href="https://wa.me/919990556217" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-white hover:text-green-700">
                WhatsApp Us <Phone size={16} />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
