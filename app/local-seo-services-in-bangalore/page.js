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
  MessageSquareText,
  Code2,
  ChartNoAxesCombined,
  CheckCircle2,
  Phone,
  ChevronDown,
  Bot,
  Target,
  BarChart3,
  Award,
  Users,
  Store,
  Star,
  MapPinned,
  Building2,
  Stethoscope,
  Utensils,
  House,
  Scissors,
  Wrench,
  ClipboardCheck,
  FileSearch,
  Navigation,
  BadgeCheck,
  Smartphone,
  Handshake,
  Wallet,
} from "lucide-react";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const stats = [
  { value: "1640", label: "Ratings" },
  { value: "253+", label: "Projects Done" },
  { value: "Local", label: "Search Expertise" },
];

const benefits = [
  {
    icon: MapPinned,
    title: "Top Google Map Pack Rankings",
    description:
      "Improve your visibility in Google Maps and local search results when nearby customers look for your products and services.",
  },
  {
    icon: Phone,
    title: "Higher Call Volume",
    description:
      "Make it easier for potential customers to discover your business and contact you directly through local search.",
  },
  {
    icon: Navigation,
    title: "Targeted Foot Traffic",
    description:
      "Reach nearby buyers who are actively looking for local stores, clinics, restaurants and professional services.",
  },
  {
    icon: ShieldCheck,
    title: "Stronger Brand Trust",
    description:
      "Build credibility through accurate business information, genuine customer reviews and consistent local visibility.",
  },
];

const services = [
  {
    icon: Store,
    title: "Google Business Profile Optimization",
    description:
      "We optimize your Google Business Profile with accurate business categories, service information, photographs, business hours and regular updates.",
  },
  {
    icon: MapPinned,
    title: "Local Citations and NAP Management",
    description:
      "Maintain consistent Name, Address and Phone number information across trusted Indian business directories and relevant local platforms.",
  },
  {
    icon: Star,
    title: "Customer Review Management",
    description:
      "Build a genuine review strategy using customer feedback requests, QR codes and WhatsApp communication to strengthen your online reputation.",
  },
  {
    icon: MapPin,
    title: "Location-Specific Landing Pages",
    description:
      "Create useful, unique landing pages targeting relevant Bangalore localities, service areas and customer search requirements.",
  },
  {
    icon: Globe,
    title: "Local Link Building",
    description:
      "Strengthen local authority through relevant business associations, local publications, community websites and genuine backlinks.",
  },
  {
    icon: Code2,
    title: "Local Schema Markup",
    description:
      "Implement appropriate LocalBusiness and related structured data to help search engines understand your business information.",
  },
];

const process = [
  {
    number: "01",
    icon: FileSearch,
    title: "Audit and Discover",
    description:
      "We review your Google Business Profile, local keyword rankings, business citations, website performance and nearby competitors.",
  },
  {
    number: "02",
    icon: Target,
    title: "Plan and Strategize",
    description:
      "We identify target localities, high-intent keywords, customer search patterns and measurable monthly SEO goals.",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Execute and Optimize",
    description:
      "We improve your website pages, optimize business listings, strengthen local citations and publish useful local content.",
  },
  {
    number: "04",
    icon: ChartNoAxesCombined,
    title: "Track and Scale",
    description:
      "We monitor local rankings, profile performance, calls, website visits and direction requests to identify future growth opportunities.",
  },
];

const industries = [
  {
    icon: Stethoscope,
    title: "Healthcare and Clinics",
    description:
      "Help doctors, dentists, hospitals and clinics attract nearby patients looking for reliable healthcare services.",
  },
  {
    icon: Utensils,
    title: "Restaurants and Cafes",
    description:
      "Improve local discovery for restaurants, cafes and food businesses when customers search for places to eat nearby.",
  },
  {
    icon: Building2,
    title: "Real Estate Agencies",
    description:
      "Help builders, property dealers and real estate agencies reach buyers searching for properties in specific locations.",
  },
  {
    icon: Scissors,
    title: "Salons and Spas",
    description:
      "Increase local visibility for beauty salons, spas and wellness businesses looking for more appointment bookings.",
  },
  {
    icon: Store,
    title: "Retail and Showrooms",
    description:
      "Connect physical stores, shopping outlets and showrooms with customers searching for nearby products.",
  },
  {
    icon: Wrench,
    title: "Home and Professional Services",
    description:
      "Help plumbers, electricians, tutors, lawyers and other service providers capture relevant local enquiries.",
  },
];

const reasons = [
  {
    icon: Wallet,
    title: "Clear Monthly Pricing",
    description:
      "Get transparent service plans with defined monthly deliverables and no confusing hidden charges.",
  },
  {
    icon: MapPin,
    title: "Deep Local Market Insight",
    description:
      "We understand local search requirements and customer behaviour across Bangalore neighbourhoods.",
  },
  {
    icon: BarChart3,
    title: "Honest Performance Reporting",
    description:
      "Track meaningful metrics such as website clicks, calls, direction requests and local search visibility.",
  },
  {
    icon: Handshake,
    title: "Dedicated Customer Support",
    description:
      "Get clear communication, regular updates and assistance whenever you have questions about your campaign.",
  },
];

const faqs = [
  {
    question: "How is local SEO different from regular SEO?",
    answer:
      "Regular SEO focuses on improving website rankings for broader searches across cities, countries or global audiences. Local SEO focuses on helping businesses appear in Google Maps and location-based search results. It connects your business with nearby customers searching for relevant products and services in specific areas of Bangalore.",
  },
  {
    question: "How much do Local SEO Services in Bangalore cost?",
    answer:
      "Local SEO packages in Bangalore can typically range from ₹7,000 to ₹35,000 per month, depending on competition, target locations, business requirements and campaign scope. Digital Solution 360 offers structured monthly packages with transparent deliverables and pricing based on your business goals.",
  },
  {
    question: "Can you get real Google reviews for my business?",
    answer:
      "We help businesses develop genuine customer review strategies using QR codes, SMS follow-ups and WhatsApp templates. Customers are encouraged to share honest feedback about their experiences. We do not purchase fake reviews or use misleading review practices.",
  },
  {
    question: "Can local SEO help a new business without a strong website?",
    answer:
      "Yes. A new business can start improving its local presence through an accurately completed Google Business Profile, relevant categories, genuine photographs, consistent business information and local citations. A dedicated website and useful locality-specific pages can further strengthen your online presence.",
  },
  {
    question: "Can you manage local SEO for multiple store locations?",
    answer:
      "Yes. We can help manage local SEO strategies for businesses with multiple branches. This includes optimizing eligible individual Google Business Profiles, maintaining consistent directory information and creating useful location-specific landing pages. Performance can be monitored separately for each location.",
  },
];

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

export const metadata = {
  title:
    "Local SEO Services in Bangalore | Local SEO Company & Agency",
  description:
    "Get professional Local SEO Services in Bangalore from Digital Solution 360. Improve Google Maps rankings, optimize Google Business Profile, generate local leads and grow your business.",
  alternates: {
    canonical:
      "https://www.digitalsolution360.com/local-seo-services-in-bangalore",
  },
  openGraph: {
    title:
      "Local SEO Services in Bangalore | Digital Solution 360",
    description:
      "Grow your local business with expert Local SEO Services in Bangalore. Improve Google Maps visibility, customer calls and local search rankings.",
    url:
      "https://www.digitalsolution360.com/local-seo-services-in-bangalore",
    images: [
      {
        url: "/market/seo/hero-image.webp",
        width: 1200,
        height: 630,
        alt: "Local SEO Services in Bangalore",
      },
    ],
  },
};

export default function LocalSEOPage() {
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
                Local SEO
                <span className="text-blue-300">/</span>
                Google Maps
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
                  Local SEO Services in Bangalore
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
                Have you ever wondered why some businesses appear
                at the top of Google while others remain buried
                on later pages? In today's digital world, local
                search visibility can make a real difference.
              </p>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-[15px]">
                Are you struggling to attract local buyers in
                Bengaluru? Customers across Whitefield,
                Indiranagar, Koramangala and Kengeri search
                Google every day for nearby products and services.
                Your business needs to be visible when they search.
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
                  alt="Professional Local SEO Services in Bangalore"
                  width={900}
                  height={650}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-auto w-full object-contain"
                />
              </div>

              <div className="absolute left-0 top-5 hidden items-center gap-2.5 rounded-xl border border-blue-100 bg-white p-3 shadow-lg sm:flex">
                <span className="rounded-lg bg-purple-100 p-2 text-purple-700">
                  <MapPinned size={21} />
                </span>
                <div>
                  <p className="text-xs font-extrabold">
                    Google Maps SEO
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Local Business Visibility
                  </p>
                </div>
              </div>

              <div className="absolute bottom-5 right-0 hidden items-center gap-2.5 rounded-xl border border-blue-100 bg-white p-3 shadow-lg sm:flex">
                <span className="rounded-lg bg-blue-100 p-2 text-blue-700">
                  <TrendingUp size={21} />
                </span>
                <div>
                  <p className="text-xs font-extrabold">
                    Local Growth
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Calls & Customer Visits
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

                  <MapPinned
                    size={88}
                    strokeWidth={1.2}
                    className="text-blue-600"
                  />

                  <div className="absolute -bottom-3 -left-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white shadow-lg">
                    <Navigation size={23} />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionLabel>
                Local Search Optimization
              </SectionLabel>

              <h2 className="text-2xl font-black leading-tight sm:text-3xl">
                Trusted Local SEO Company in Bangalore for More Nearby Customers
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Regular SEO focuses on reaching broader audiences
                across different locations. Local SEO is different.
                It connects your business with customers who are
                actively searching for products and services near
                their current location.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Most customers compare local businesses through
                Google Maps and search results before making a
                decision. A strong local presence makes it easier
                for them to find your address, call your business
                or request directions.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                At{" "}
                <Link
                  href="https://www.digitalsolution360.in/"
                  className="font-bold text-blue-700 hover:underline"
                >
                  Digital Solution 360
                </Link>
                , we provide professional local search engine
                optimization in Bangalore to help businesses
                strengthen their local visibility and attract
                relevant enquiries.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Google Maps SEO",
                  "Google Business Profile",
                  "Local Citations",
                  "Local Rankings",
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
              eyebrow="Why Local SEO Matters"
              title="Why You Need Local SEO Services in Bangalore"
              description="Reach nearby customers, strengthen your Google Maps presence and turn local searches into valuable business enquiries."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="group rounded-xl border border-blue-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg sm:p-5"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-[10px] font-black tracking-widest text-blue-500">
                      0{index + 1}
                    </span>

                    <h3 className="mt-1.5 text-base font-extrabold leading-6 text-slate-900">
                      {benefit.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 p-5 sm:p-6">
              <h3 className="text-base font-extrabold text-slate-900">
                Turn Local Google Searches into Real Business Opportunities
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                When customers search for services near them,
                your business needs accurate information and
                relevant local visibility. Our local SEO
                strategies focus on improving discoverability,
                generating calls and helping customers connect
                with your business.
              </p>
            </div>
          </div>
        </section>

        {/* LOCAL SEO SERVICES */}

        <section className="px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <SectionHeading
              eyebrow="Our Expertise"
              title="Complete Local SEO Services in Bangalore for Real Growth"
              description="As a professional Local SEO Agency in Bangalore, we combine Google Business Profile optimization, local content, technical SEO and genuine authority building to improve your online presence."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="group rounded-xl border border-blue-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg sm:p-5"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-[10px] font-black tracking-widest text-blue-500">
                      0{index + 1}
                    </span>

                    <h3 className="mt-1.5 text-base font-extrabold leading-6 text-slate-900">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                      {service.description}
                    </p>

                    <div className="mt-4 flex items-center text-xs font-bold text-blue-700">
                      Local SEO Solutions
                      <ArrowUpRight
                        size={14}
                        className="ml-1 transition group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6">
              <h3 className="text-base font-extrabold text-slate-900">
                Build Your Complete Local Search Presence
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Every Local SEO Expert in Bangalore on our team
                follows ethical optimization practices. We do not
                buy fake reviews or use spam links. Our approach
                focuses on accurate business information, genuine
                customer feedback, relevant local content and
                sustainable search visibility.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                You can also explore our{" "}
                <Link
                  href="https://www.digitalsolution360.in/seo"
                  className="font-bold text-blue-700 hover:underline"
                >
                  Digital Solution 360 SEO services
                </Link>{" "}
                to combine local search visibility with broader
                organic traffic strategies.
              </p>
            </div>
          </div>
        </section>

        {/* LOCAL SEO PROCESS */}

        <section className="bg-[#f5f9ff] px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <SectionHeading
              eyebrow="Our Approach"
              title="Our Simple Four-Step Process for Local SEO Services in Bangalore"
              description="We follow a clear and transparent workflow. A dedicated Local SEO Consultant in Bangalore focuses on meaningful business outcomes instead of empty vanity metrics."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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

        {/* INDUSTRIES */}

        <section className="px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <SectionHeading
              eyebrow="Industries We Serve"
              title="Local SEO Services Company in Bangalore for Every Industry"
              description="Different industries have different local search requirements. Our Local SEO Specialist in Bangalore develops strategies based on your business type, target customers and service locations."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((industry, index) => {
                const Icon = industry.icon;

                return (
                  <div
                    key={industry.title}
                    className="group flex gap-4 rounded-xl border border-blue-100 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <div>
                      <span className="text-[10px] font-black tracking-widest text-blue-500">
                        0{index + 1}
                      </span>

                      <h3 className="text-base font-extrabold text-slate-900">
                        {industry.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-6 text-slate-600">
                        {industry.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 p-5 sm:p-6">
              <h3 className="text-base font-extrabold text-slate-900">
                Local SEO Strategies for Growing Bangalore Businesses
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Whether you operate a healthcare clinic in
                Indiranagar, a restaurant in Koramangala, a
                showroom in Whitefield or a professional service
                business in HSR Layout, we develop relevant local
                search strategies to help your business connect
                with nearby customers.
              </p>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}

        <section className="bg-[#f5f9ff] px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <div className="mb-7 grid gap-3 lg:grid-cols-[1fr_0.85fr] lg:items-end">
              <div>
                <SectionLabel>
                  Why Digital Solution 360
                </SectionLabel>

                <h2 className="max-w-2xl text-2xl font-black leading-tight sm:text-3xl lg:text-[36px]">
                  Why Choose Digital Solution 360 for Local SEO Services in Bangalore
                </h2>
              </div>

              <p className="text-sm leading-6 text-slate-600 sm:text-[15px]">
                Finding the right marketing partner matters.
                We focus on transparent deliverables, practical
                local search strategies and measurable business
                growth for startups, small shops and established
                brands.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;

                return (
                  <div
                    key={reason.title}
                    className="group flex gap-4 rounded-xl border border-slate-100 bg-white p-5 transition hover:border-blue-200 hover:shadow-md sm:p-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white transition group-hover:bg-blue-800">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {reason.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-6 text-slate-600">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl border border-blue-100 bg-white p-5 sm:p-6">
              <h3 className="text-base font-extrabold text-slate-900">
                Affordable Local SEO Solutions for Long-Term Growth
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Our affordable local SEO services in Bangalore
                are designed around your business requirements.
                You get clear monthly tasks, transparent reporting
                and dedicated support. We build local SEO
                solutions in Bangalore that focus on long-term
                visibility and relevant customer enquiries.
              </p>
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
                    <MapPinned size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      Local SEO Performance
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Google Maps & Search Visibility
                    </p>
                  </div>

                  <span className="ml-auto rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-700">
                    Local Growth
                  </span>
                </div>

                <div className="rounded-xl border border-slate-100 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-400">
                        Local Search Optimization
                      </p>
                      <p className="mt-1 text-xl font-black text-slate-900">
                        Business Reach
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

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {[
                      { icon: Phone, label: "Customer Calls" },
                      { icon: MapPin, label: "Local Discovery" },
                      { icon: Navigation, label: "Direction Requests" },
                      { icon: Star, label: "Customer Reviews" },
                    ].map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.label}
                          className="flex items-center gap-2 rounded-lg bg-blue-50 p-2.5"
                        >
                          <Icon
                            size={15}
                            className="shrink-0 text-blue-700"
                          />
                          <span className="text-[10px] font-bold text-blue-800">
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionLabel>
                Smarter Local Business Growth
              </SectionLabel>

              <h2 className="text-2xl font-black leading-tight sm:text-3xl lg:text-[38px]">
                Get More Local Customers with Professional Local SEO Services in Bangalore
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Your future customers are already searching
                Google for businesses like yours. Digital
                Solution 360 helps you improve your visibility
                through a combination of Google Business Profile
                optimization, local keyword targeting, website
                improvements and genuine local authority building.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                As a professional Local SEO Services provider,
                we focus on connecting your business with relevant
                nearby customers. Our strategies are designed to
                improve your local search presence and create
                more opportunities for calls, enquiries and visits.
              </p>

              <div className="mt-5 space-y-3">
                {[
                  "Improve Google Maps and local search visibility",
                  "Reach customers in targeted Bangalore areas",
                  "Generate more relevant business enquiries",
                  "Build trust with genuine customer reviews",
                  "Track calls, clicks and direction requests",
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
              description="Everything you need to know about Local SEO Services in Bangalore."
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
              Partner with Digital Solution 360 for Local SEO Growth
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Finding the right digital marketing partner can
              make a significant difference to your local
              business growth. Digital Solution 360 combines
              practical SEO strategies, local market knowledge
              and transparent reporting to help businesses
              strengthen their online presence.
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Whether you run a clinic, restaurant, retail store,
              real estate agency or professional service business,
              our local SEO strategies help you connect with
              potential customers searching in your area.
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Explore{" "}
              <Link
                href="https://www.digitalsolution360.in/"
                className="font-bold text-blue-700 hover:underline"
              >
                Digital Solution 360
              </Link>{" "}
              to discover our digital marketing solutions.
              You can also explore our{" "}
              <Link
                href="https://www.digitalsolution360.in/seo"
                className="font-bold text-blue-700 hover:underline"
              >
                SEO services
              </Link>{" "}
              to build a broader search marketing strategy.
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Ready to improve your local search visibility?
              {" "}
              <Link
                href="https://www.digitalsolution360.in/contact-us"
                className="font-bold text-blue-700 hover:underline"
              >
                Contact Digital Solution 360
              </Link>{" "}
              and request your free local SEO audit. Let us
              create a clear growth plan for your Bangalore
              business.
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
                Ready to Rule Local Search in Bangalore?
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
                Your future customers are searching on Google
                right now. Get a customized local SEO strategy
                to improve your Maps visibility, attract nearby
                buyers and grow your business.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-center gap-2.5">
              <Link
                href="https://www.digitalsolution360.in/contact-us"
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
