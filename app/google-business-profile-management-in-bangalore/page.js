
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  MapPin,
  TrendingUp,
  ShieldCheck,
  Phone,
  ChevronDown,
  BarChart3,
  Store,
  Star,
  MapPinned,
  Building2,
  Stethoscope,
  Utensils,
  Scissors,
  Wrench,
  FileSearch,
  Navigation,
  CheckCircle2,
  Camera,
  Clock,
  MessageSquareText,
  ClipboardCheck,
  Search,
  Target,
  ChartNoAxesCombined,
  Globe,
  BadgeCheck,
  Users,
  Settings,
} from "lucide-react";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const stats = [
  { value: "1640", label: "Ratings" },
  { value: "253+", label: "Projects Done" },
  { value: "Google", label: "Business Profile Expertise" },
];

const benefits = [
  {
    icon: MapPinned,
    title: "Better Google Maps Visibility",
    description:
      "Improve your business visibility on Google Maps so nearby customers can discover your business when searching for relevant products and services.",
  },
  {
    icon: Phone,
    title: "More Customer Calls",
    description:
      "Make it easier for potential customers to contact your business directly through your Google Business Profile.",
  },
  {
    icon: Star,
    title: "Build Customer Trust",
    description:
      "Strengthen your online reputation with accurate business information, genuine customer reviews and professional profile updates.",
  },
  {
    icon: Navigation,
    title: "More Store Visits",
    description:
      "Help customers find your business location, check directions and visit your store, clinic, office or showroom.",
  },
];

const services = [
  {
    icon: ClipboardCheck,
    title: "Google Business Profile Setup",
    description:
      "We create and configure your Google Business Profile with the correct business name, categories, address, contact details and other essential information.",
  },
  {
    icon: Settings,
    title: "Google Business Profile Optimization",
    description:
      "We optimize your business description, primary and secondary categories, services, attributes, opening hours and profile information.",
  },
  {
    icon: Camera,
    title: "Business Photos and Videos",
    description:
      "Showcase your business with relevant photographs, product images, team pictures, interior photos and other visual updates that help customers understand your business.",
  },
  {
    icon: Star,
    title: "Google Review Management",
    description:
      "Build a genuine customer review strategy through review links, QR codes and WhatsApp communication. We help you respond professionally to customer feedback.",
  },
  {
    icon: MessageSquareText,
    title: "Google Posts and Updates",
    description:
      "Keep your profile active with relevant business updates, offers, announcements, events and service-related posts.",
  },
  {
    icon: Search,
    title: "Local Keyword Optimization",
    description:
      "Identify relevant local search terms and optimize your profile content to improve its relevance for customers searching in your service areas.",
  },
  {
    icon: MapPin,
    title: "Business Location and Map Accuracy",
    description:
      "Review your business address, map pin, service areas and location information to help customers reach the correct business location.",
  },
  {
    icon: BarChart3,
    title: "Performance Tracking and Reporting",
    description:
      "Monitor profile interactions, calls, website clicks, direction requests and other available performance insights through regular reports.",
  },
  {
    icon: ShieldCheck,
    title: "Profile Health and Policy Checks",
    description:
      "Review profile information and follow Google's guidelines to reduce avoidable issues and maintain accurate business details.",
  },
];

const process = [
  {
    number: "01",
    icon: FileSearch,
    title: "Profile Audit",
    description:
      "We review your existing Google Business Profile, business details, categories, reviews, photographs and local competitors.",
  },
  {
    number: "02",
    icon: Target,
    title: "Setup and Strategy",
    description:
      "We identify the right business categories, services, local keywords and profile improvements according to your business goals.",
  },
  {
    number: "03",
    icon: Settings,
    title: "Optimization and Management",
    description:
      "We update profile information, publish relevant posts, improve visual content and support your customer review strategy.",
  },
  {
    number: "04",
    icon: ChartNoAxesCombined,
    title: "Monitor and Improve",
    description:
      "We track available profile performance data, identify opportunities and share reports to guide ongoing improvements.",
  },
];

const industries = [
  {
    icon: Stethoscope,
    title: "Healthcare and Clinics",
    description:
      "Help doctors, dentists, hospitals and clinics improve local discovery among patients searching for nearby healthcare services.",
  },
  {
    icon: Utensils,
    title: "Restaurants and Cafes",
    description:
      "Showcase menus, photographs, opening hours and customer reviews to help diners discover your restaurant or cafe.",
  },
  {
    icon: Building2,
    title: "Real Estate and Property",
    description:
      "Improve business profile visibility for real estate agencies, property consultants, builders and property service providers.",
  },
  {
    icon: Scissors,
    title: "Salons and Spas",
    description:
      "Help customers discover your salon, spa or wellness centre and find important details before booking an appointment.",
  },
  {
    icon: Store,
    title: "Retail and Showrooms",
    description:
      "Make your store easier to discover with accurate location details, product information, photographs and customer feedback.",
  },
  {
    icon: Wrench,
    title: "Home and Professional Services",
    description:
      "Help electricians, plumbers, repair services, consultants and other local professionals reach relevant nearby customers.",
  },
];

const reasons = [
  {
    icon: BadgeCheck,
    title: "Experienced SEO Team",
    description:
      "Work with a team that understands Google Business Profile optimization and local search requirements.",
  },
  {
    icon: MapPin,
    title: "Local Market Understanding",
    description:
      "We consider your target locations, customer search behaviour and business competition when planning profile improvements.",
  },
  {
    icon: BarChart3,
    title: "Transparent Reporting",
    description:
      "Receive clear updates about completed work and available performance metrics without misleading ranking promises.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    description:
      "Get regular communication and assistance with profile updates, review management and optimization requirements.",
  },
];

const faqs = [
  {
    question: "What is Google Business Profile Management?",
    answer:
      "Google Business Profile Management involves setting up, optimizing and maintaining your business profile on Google. It includes managing business information, categories, services, photographs, posts, customer reviews and profile performance. A properly maintained profile helps customers discover your business through Google Search and Google Maps.",
  },
  {
    question: "Why does my business need Google Business Profile Management?",
    answer:
      "A well-managed Google Business Profile makes it easier for potential customers to find important business information such as your address, phone number, opening hours, services and customer reviews. It can improve local discovery and create more opportunities for calls, website visits and direction requests.",
  },
  {
    question: "How much do Google Business Profile Management services cost in Bangalore?",
    answer:
      "The cost depends on your business category, current profile condition, competition, number of locations and required services. Digital Solution 360 provides plans based on your business requirements, with clear deliverables and transparent pricing. Contact our team for a suitable quotation.",
  },
  {
    question: "Can you create a Google Business Profile for a new business?",
    answer:
      "Yes. We can help eligible businesses set up a new Google Business Profile with accurate business details, relevant categories, contact information, photographs and other required information. Your business must meet Google's eligibility requirements, and verification may be required before the profile becomes fully active.",
  },
  {
    question: "Can you help improve my existing Google Business Profile?",
    answer:
      "Yes. We can audit your existing profile, identify missing or inaccurate information, improve categories and services, update photographs, support review management and recommend relevant local SEO improvements.",
  },
  {
    question: "Can you manage Google Business Profiles for multiple locations?",
    answer:
      "Yes. We can help businesses manage eligible profiles for multiple physical locations. This includes maintaining accurate location information, updating individual profiles and monitoring available performance insights for each location.",
  },
  {
    question: "Do you provide Google review management services?",
    answer:
      "Yes. We help businesses develop genuine review collection and response processes using review links, QR codes and customer communication. We do not buy fake reviews, offer incentives in violation of Google's policies or create misleading customer feedback.",
  },
  {
    question: "How long does it take to see improvements?",
    answer:
      "The time required depends on your business category, location, competition, profile history and current online presence. Some profile improvements can be made quickly, while stronger local visibility generally requires consistent optimization and monitoring. No agency can guarantee a specific Google ranking.",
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
    "Google Business Profile Management in Bangalore | Digital Solution 360",
  description:
    "Get expert Google Business Profile Management in Bangalore. Optimize your Google listing, improve Maps visibility, manage reviews and attract nearby customers.",
  alternates: {
    canonical:
      "https://www.digitalsolution360.com/google-business-profile-management-in-bangalore",
  },
  openGraph: {
    title:
      "Google Business Profile Management in Bangalore | Digital Solution 360",
    description:
      "Improve your Google Maps visibility with professional Google Business Profile Management in Bangalore. Get more calls, visits and local enquiries.",
    url:
      "https://www.digitalsolution360.com/google-business-profile-management-in-bangalore",
    images: [
      {
        url: "/market/seo/hero-image.webp",
        width: 1200,
        height: 630,
        alt: "Google Business Profile Management in Bangalore",
      },
    ],
  },
};

export default function GoogleBusinessProfilePage() {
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
                Google Business Profile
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
                  Google Business Profile Management in Bangalore
                </span>
              </div>

              <h1 className="max-w-2xl text-[34px] font-black leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[53px]">
                Grow Your Local Business with
                <span className="mt-1 block text-blue-700">
                  Google Business Profile Management in Bangalore
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
                Is your business easy to find on Google? Customers
                regularly use Google Search and Google Maps to
                discover nearby shops, clinics, restaurants and
                service providers. An optimized business profile
                helps your business make a stronger first impression.
              </p>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-[15px]">
                Digital Solution 360 provides professional Google
                Business Profile Management in Bangalore to help
                businesses maintain accurate listings, improve
                local visibility, manage customer reviews and
                connect with potential customers.
              </p>

              <div className="mt-5">
                <ContactButtons />
              </div>

              <div className="mt-7 grid max-w-[520px] grid-cols-3 border-t border-blue-200/70 pt-5">
                {stats.map((item, index) => (
                  <div
                    key={item.label}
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
                  alt="Google Business Profile Management Services in Bangalore"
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
                    Google Maps Visibility
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Local Business Discovery
                  </p>
                </div>
              </div>

              <div className="absolute bottom-5 right-0 hidden items-center gap-2.5 rounded-xl border border-blue-100 bg-white p-3 shadow-lg sm:flex">
                <span className="rounded-lg bg-blue-100 p-2 text-blue-700">
                  <TrendingUp size={21} />
                </span>
                <div>
                  <p className="text-xs font-extrabold">
                    Business Growth
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Calls and Store Visits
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
                    <Star size={27} />
                  </div>

                  <Store
                    size={88}
                    strokeWidth={1.2}
                    className="text-blue-600"
                  />

                  <div className="absolute -bottom-3 -left-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white shadow-lg">
                    <MapPinned size={23} />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionLabel>
                Google Business Profile Optimization
              </SectionLabel>

              <h2 className="text-2xl font-black leading-tight sm:text-3xl">
                Professional Google Business Profile Management Company in Bangalore
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Your Google Business Profile is often one of the
                first things customers see when they search for
                your business. It displays important information
                such as your business address, contact number,
                working hours, photographs, services and customer
                reviews.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                An incomplete or outdated profile can make it
                difficult for customers to understand your
                business. Regular optimization helps keep your
                information accurate and makes your business
                easier to discover through local searches.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                At{" "}
                <Link
                  href="https://www.digitalsolution360.in/"
                  className="font-bold text-blue-700 hover:underline"
                >
                  Digital Solution 360
                </Link>
                , we help businesses improve their Google
                Business Profile through structured optimization,
                relevant updates and ethical local SEO practices.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Profile Setup",
                  "Google Maps",
                  "Review Management",
                  "Local Visibility",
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
              eyebrow="Business Profile Benefits"
              title="Why Your Business Needs Google Business Profile Management"
              description="Make your business easier to discover, build customer confidence and create more opportunities through Google Search and Google Maps."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="group rounded-xl border border-blue-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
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
                Make Every Business Profile Interaction Count
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Customers use business profiles to make quick
                decisions. Accurate details, useful photographs,
                genuine reviews and timely updates help them
                understand what your business offers and how
                they can contact or visit you.
              </p>
            </div>
          </div>
        </section>

        {/* SERVICES */}

        <section className="px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <SectionHeading
              eyebrow="Our Services"
              title="Complete Google Business Profile Management Services in Bangalore"
              description="From initial setup to ongoing optimization, we manage the important parts of your Google Business Profile to support your local online presence."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="group rounded-xl border border-blue-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-[10px] font-black tracking-widest text-blue-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="mt-1.5 text-base font-extrabold leading-6 text-slate-900">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                      {service.description}
                    </p>

                    <div className="mt-4 flex items-center text-xs font-bold text-blue-700">
                      Profile Management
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
                Ethical and Accurate Google Business Profile Management
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                We follow Google's business profile guidelines
                while managing profile information and updates.
                We do not purchase fake reviews, create misleading
                business details or use spam techniques. Our
                focus is on accurate information, genuine
                customer feedback and sustainable local visibility.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                You can also explore our{" "}
                <Link
                  href="https://www.digitalsolution360.in/seo"
                  className="font-bold text-blue-700 hover:underline"
                >
                  SEO services
                </Link>{" "}
                to combine Google Business Profile optimization
                with a broader organic search strategy.
              </p>
            </div>
          </div>
        </section>

        {/* PROCESS */}

        <section className="bg-[#f5f9ff] px-4 py-9 sm:px-7 sm:py-12 lg:px-12">
          <div className="mx-auto max-w-[1350px]">
            <SectionHeading
              eyebrow="Our Working Process"
              title="Our Four-Step Google Business Profile Management Process"
              description="We follow a structured workflow to understand your business, improve your profile and monitor its performance over time."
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
              title="Google Business Profile Management for Different Industries"
              description="Every business has different customers and local search requirements. We tailor profile optimization to your business category, services and target locations."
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
                        {String(index + 1).padStart(2, "0")}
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
                Profile Optimization for Bangalore Businesses
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Whether you run a clinic in Indiranagar, a
                restaurant in Koramangala, a showroom in
                Whitefield or a professional service business
                in HSR Layout, an accurate and useful Google
                Business Profile can help customers find
                essential information about your business.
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
                  Why Choose Digital Solution 360 for Google Business Profile Management in Bangalore
                </h2>
              </div>

              <p className="text-sm leading-6 text-slate-600 sm:text-[15px]">
                Choosing the right profile management partner
                helps keep your business information accurate
                and your local presence consistent. We focus on
                practical improvements, transparent work and
                clear communication.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {reasons.map((reason) => {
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
                Reliable Google Business Profile Support for Your Business
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                From profile setup to regular updates, our
                approach focuses on keeping your business
                information useful, accurate and consistent.
                We help you understand available profile
                performance insights and identify areas for
                improvement.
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
                    <Store size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      Google Business Profile
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Local Business Performance
                    </p>
                  </div>

                  <span className="ml-auto rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-700">
                    Optimization
                  </span>
                </div>

                <div className="rounded-xl border border-slate-100 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-400">
                        Business Profile Insights
                      </p>
                      <p className="mt-1 text-xl font-black text-slate-900">
                        Local Discovery
                      </p>
                    </div>

                    <div className="rounded-xl bg-green-50 p-2.5 text-green-600">
                      <TrendingUp size={25} />
                    </div>
                  </div>

                  <div className="flex h-28 items-end gap-2 border-b border-slate-200 px-2">
                    {[30, 45, 38, 62, 55, 80, 95].map(
                      (height, index) => (
                        <div
                          key={index}
                          className="flex-1 rounded-t-md bg-gradient-to-t from-blue-700 to-cyan-400"
                          style={{ height: `${height}%` }}
                        />
                      )
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {[
                      { icon: Phone, label: "Customer Calls" },
                      { icon: MapPin, label: "Map Discovery" },
                      { icon: Navigation, label: "Directions" },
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
                Grow Your Local Presence
              </SectionLabel>

              <h2 className="text-2xl font-black leading-tight sm:text-3xl lg:text-[38px]">
                Improve Your Google Maps Presence with Expert Profile Management
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Your potential customers are already using
                Google to find local businesses. Digital
                Solution 360 helps you present your business
                professionally through accurate information,
                relevant photographs, regular updates and
                genuine customer feedback.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                Our Google Business Profile Management services
                focus on improving the quality and consistency
                of your business listing. We help you make it
                easier for customers to discover your services,
                understand your business and contact you.
              </p>

              <div className="mt-5 space-y-3">
                {[
                  "Set up and optimize your business profile",
                  "Improve business categories and service details",
                  "Manage photographs, posts and updates",
                  "Build a genuine customer review strategy",
                  "Monitor calls, clicks and direction requests",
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
              description="Find answers to common questions about Google Business Profile Management in Bangalore."
            />

            <div className="space-y-2.5">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:border-blue-300 open:border-blue-300 open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-4 sm:px-5 sm:py-4 marker:hidden [&::-webkit-details-marker]:hidden">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-extrabold text-blue-700 transition group-open:bg-blue-700 group-open:text-white">
                      {String(index + 1).padStart(2, "0")}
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
              Manage Your Google Business Profile with Digital Solution 360
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Your Google Business Profile plays an important
              role in how customers discover and evaluate your
              business online. Keeping your business information
              accurate, updating photographs and responding to
              customer feedback can help create a better
              experience for potential customers.
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
              Whether you operate a clinic, restaurant, retail
              store, real estate agency or professional service
              business, Digital Solution 360 can help you improve
              your business profile and strengthen your local
              online presence.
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
              Ready to improve your Google Business Profile?
              {" "}
              <Link
                href="https://www.digitalsolution360.in/contact-us"
                className="font-bold text-blue-700 hover:underline"
              >
                Contact Digital Solution 360
              </Link>{" "}
              to discuss your business requirements and get a
              customized profile management plan.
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
                Ready to Improve Your Google Business Profile?
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
                Make your business easier to discover on Google.
                Get professional profile management to improve
                your local presence, build customer trust and
                attract more nearby enquiries.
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
