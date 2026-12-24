
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Smartphone,
  Code2,
  Search,
  MapPin,
  Star,
  ShieldCheck,
  Clock,
  Phone,
  MessageCircle,
  Monitor,
  ShoppingCart,
  Stethoscope,
  Building2,
  GraduationCap,
  Utensils,
  Home,
  ChevronDown,
  Zap,
  CreditCard,
  CalendarCheck,
  Users,
  TrendingUp,
} from "lucide-react";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export const metadata = {
  title:
    "Website Development Company in Marathahalli, Bangalore | Digital Solution 360",
  description:
    "Grow your business with Digital Solution 360, a trusted website development company in Marathahalli. Get responsive, SEO-friendly websites that convert visitors into customers.",
  alternates: {
    canonical:
      "https://www.digitalsolution360.in/website-development-company-marathahalli-bangalore",
  },
  openGraph: {
    title:
      "Website Development Company in Marathahalli, Bangalore | Digital Solution 360",
    description:
      "Grow your business with Digital Solution 360, a trusted website development company in Marathahalli. Get responsive, SEO-friendly websites that convert visitors into customers.",
    url: "https://www.digitalsolution360.in/website-development-company-marathahalli-bangalore",
    type: "website",
  },
};

const services = [
  {
    icon: Stethoscope,
    title: "Business and Clinic Websites",
    description:
      "Service providers and medical clinics need websites that build instant trust. Patients and clients want clear information about your treatments, fees, and location. Our website development company in Marathahalli organizes your service pages clearly, and we make your contact details easy to find.",
    points: [
      {
        title: "Service Breakdowns:",
        text: "Dedicated pages explain each treatment or business service in plain words.",
      },
      {
        title: "Doctor and Team Profiles:",
        text: "Visitors meet your experts online first, and they feel comfortable at your clinic.",
      },
      {
        title: "Click-to-Call Buttons:",
        text: "Mobile users reach your front desk without typing a phone number.",
      },
    ],
  },
  {
    icon: ShoppingCart,
    title: "Ecommerce and Booking Websites",
    description:
      "Retail stores, salons, and gyms in Marathahalli need smooth online sales tools. Shoppers expect easy checkout flows, and they want instant booking confirmations. We integrate secure Indian payment gateways and automated calendar tools into your site.",
    points: [
      {
        title: "UPI and Card Payments:",
        text: "Customers pay easily with Razorpay, PayU, or PhonePe.",
      },
      {
        title: "Real-Time Slot Booking:",
        text: "Clients pick their preferred date and time without phone tag.",
      },
      {
        title: "Simple Inventory Control:",
        text: "You can update product prices and stock levels in minutes.",
      },
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design for Local Search",
    description:
      "Over eighty percent of local searches in Bangalore generally happen on smartphones. Commuters on the Outer Ring Road look up services during their daily travel. We design every page for small screens first, and we ensure buttons are easy to tap.",
    points: [
      {
        title: "Thumb-Friendly Navigation:",
        text: "Menus and links work smoothly on any screen size.",
      },
      {
        title: "Readable Fonts:",
        text: "Clear typography helps users scan your content without zooming in.",
      },
      {
        title: "Low Data Usage:",
        text: "Compressed images load fast even on weak mobile signals.",
      },
    ],
  },
];

const localSeoPoints = [
  {
    title: "NAP Consistency:",
    text: "Your Name, Address, and Phone number match across every online directory.",
  },
  {
    title: "Area-Specific Pages:",
    text: "We target nearby pockets like Kundalahalli, Bellandur, and Whitefield.",
  },
  {
    title: "Local Schema Markup:",
    text: "Hidden code tells search engines your exact street address and hours.",
  },
];

const reviewPoints = [
  {
    title: "Direct Review Links:",
    text: "QR codes and WhatsApp links take customers straight to your review box.",
  },
  {
    title: "Reply Templates:",
    text: "Polite responses show your strong commitment to service quality.",
  },
  {
    title: "Review Widgets:",
    text: "Your best Google reviews display automatically on your website homepage.",
  },
];

const industries = [
  {
    icon: Stethoscope,
    title: "Healthcare and Wellness:",
    text: "Dental clinics, skin specialists, diagnostic labs, and physiotherapy centers.",
  },
  {
    icon: Utensils,
    title: "Food and Hospitality:",
    text: "Cloud kitchens, family restaurants, cafes, and serviced apartments.",
  },
  {
    icon: GraduationCap,
    title: "Education and Training:",
    text: "IT coaching institutes, preschools, music academies, and skill centers.",
  },
  {
    icon: Home,
    title: "Home and Retail Services:",
    text: "Interior designers, fitness gyms, salons, and electronics stores.",
  },
];

const packages = [
  {
    type: "Starter Business Site",
    best: "Clinics, Consultants, Local Shops",
    features: "5–7 Pages, Mobile Design, WhatsApp Chat, Basic SEO",
    price: "₹15,000 – ₹25,000",
  },
  {
    type: "Growth Corporate Site",
    best: "Agencies, Institutes, Multi-Service Brands",
    features: "10–15 Pages, Custom UI, Blog Setup, Local SEO Pack",
    price: "₹25,000 – ₹45,000",
  },
  {
    type: "Ecommerce & Booking",
    best: "Retail Stores, Salons, Gyms",
    features: "Online Store, Payment Gateway, Slot Booking, Admin Panel",
    price: "₹45,000 – ₹80,000+",
  },
];

const reasons = [
  {
    icon: TrendingUp,
    title: "Conversion-Focused Design",
    text: "Every section guides visitors toward calling or booking.",
  },
  {
    icon: Search,
    title: "Built-In SEO Structure",
    text: "Clean URLs, fast speeds, and proper headings come standard.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Post-Launch Support",
    text: "We handle security updates, backups, and technical fixes.",
  },
  {
    icon: CheckCircle2,
    title: "Honest Pricing",
    text: "You own your domain, hosting, and website files completely.",
  },
];

const faqs = [
  {
    question: "How long does it take to build a business website?",
    answer:
      "Most standard business and clinic websites typically take two to three weeks to complete. Ecommerce and custom booking platforms usually take four to six weeks.",
  },
  {
    question: "Will my website show up on Google searches in Marathahalli?",
    answer:
      "Yes, we build every site with strong on-page SEO fundamentals. We also optimize your Google Business Profile to help boost local Map rankings.",
  },
  {
    question: "Can I update text and photos on my website myself?",
    answer:
      "Yes, we build sites on user-friendly platforms like WordPress. We provide a short training session, and you can edit content anytime.",
  },
  {
    question: "Do you provide website hosting and domain registration?",
    answer:
      "We help you register your domain name and set up fast cloud hosting. All accounts stay registered under your own business name.",
  },
  {
    question:
      "Will my new website work properly on all mobile phones and tablets?",
    answer:
      "Yes, we build every website with a responsive mobile-first layout. Your pages automatically adjust to fit smartphones, tablets, and desktop screens smoothly.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function BulletPoints({ items }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item.title} className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
          <p className="text-sm leading-7 text-slate-600">
            <strong className="font-bold text-slate-900">
              {item.title}
            </strong>{" "}
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  );
}

function FAQItem({ question, answer }) {
  return (
    <details className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-blue-200 hover:shadow-md sm:p-6">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-900 sm:text-base">
        {question}
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700 transition-transform group-open:rotate-180">
          <ChevronDown className="h-4 w-4" />
        </span>
      </summary>
      <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
        {answer}
      </p>
    </details>
  );
}

export default function MarathahalliWebsiteDevelopmentPage() {
  return (
    <>
      <Header />

      <main className="overflow-hidden bg-white">
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/80">
          <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />

          <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-24">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold text-blue-700 shadow-sm">
                <MapPin className="h-4 w-4" />
                Marathahalli, Bangalore
              </div>

              <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-950 sm:text-4xl lg:text-5xl xl:text-[54px]">
                Website Development Company in{" "}
                <span className="text-blue-700">Marathahalli</span>, Bangalore
              </h1>

              <div className="mt-6 max-w-2xl space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
                <p>
                  Marathahalli is one of the busiest commercial hubs in
                  Bangalore, and local competition grows every single day.
                </p>
                <p>
                  At{" "}
                  <Link
                    href="https://www.digitalsolution360.in/"
                    className="font-bold text-blue-700 hover:underline"
                  >
                    Digital Solution 360
                  </Link>
                  , we build modern websites that turn local visitors into
                  paying customers. We are a leading website development
                  company in Marathahalli. Our team focuses on clean layouts,
                  fast loading speeds, and clear calls to action.
                </p>
                <p>
                  Your business deserves a strong digital storefront that
                  works around the clock. Let’s build a strong and
                  business-friendly website with the help of experts now!
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="https://wa.me/919990556217"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-1 hover:bg-blue-800"
                >
                  Get a Free Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="tel:+919990556217"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-800 transition hover:border-blue-300 hover:text-blue-700"
                >
                  <Phone className="h-4 w-4" />
                  Call Us Now
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-600">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  Mobile-First Websites
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  SEO-Friendly Structure
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  Local Business Focus
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-blue-200/60 to-indigo-100/40 blur-2xl" />
              <div className="relative rounded-[28px] border border-white bg-white p-5 shadow-2xl shadow-blue-900/10 sm:p-7">
                <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Digital Growth
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                      Your Business Online
                    </h3>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                    <Globe className="h-6 w-6" />
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-950 p-5 text-white sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-300">
                      Website Performance
                    </span>
                    <span className="rounded-full bg-green-400/15 px-3 py-1 text-[10px] font-bold text-green-300">
                      Optimized
                    </span>
                  </div>
                  <div className="mt-7 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white/10 p-4">
                      <Zap className="h-5 w-5 text-yellow-300" />
                      <p className="mt-3 text-xl font-extrabold">Fast</p>
                      <p className="mt-1 text-xs text-slate-300">
                        Page Loading
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/10 p-4">
                      <Smartphone className="h-5 w-5 text-blue-300" />
                      <p className="mt-3 text-xl font-extrabold">Responsive</p>
                      <p className="mt-1 text-xs text-slate-300">
                        Mobile Design
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/10 p-4">
                      <Search className="h-5 w-5 text-green-300" />
                      <p className="mt-3 text-xl font-extrabold">SEO</p>
                      <p className="mt-1 text-xs text-slate-300">
                        Search Friendly
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/10 p-4">
                      <TrendingUp className="h-5 w-5 text-purple-300" />
                      <p className="mt-3 text-xl font-extrabold">Leads</p>
                      <p className="mt-1 text-xs text-slate-300">
                        Business Focused
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Ready to grow your business?
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Make it easy for customers to contact you.
                    </p>
                  </div>
                  <ArrowUpRight className="ml-auto h-5 w-5 text-blue-700" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Local Business Strategy */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-[1250px]">
            <SectionHeading
              eyebrow="Local Business Websites"
              title="Websites for Marathahalli Businesses That Want More Local Customers"
              description="In Marathahalli, thousands of tech workers, families, and shoppers live and work near the Outer Ring Road. These people search online first, and then they visit a clinic, restaurant, or retail store. A slow or outdated website drives potential buyers straight to your competitors."
            />

            <div className="mb-8 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-7">
              <p className="text-sm leading-7 text-slate-700 sm:text-base">
                Our tailored solution drives real growth for your business.
                That’s why our website development company in Marathahalli
                follows the given strategies:
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Zap,
                  title: "Fast Page Speed",
                  text: "Your site loads in under two seconds on most mobile networks.",
                },
                {
                  icon: Search,
                  title: "Local Keyword Targeting",
                  text: "We place Marathahalli and Bangalore search terms in the right spots.",
                },
                {
                  icon: MessageCircle,
                  title: "Clear Lead Forms",
                  text: "Visitors can call, message, or book an appointment with one tap.",
                },
                {
                  icon: ShieldCheck,
                  title: "Trust-Building Layouts",
                  text: "We highlight your real photos, customer reviews, and service assurances.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-[1250px]">
            <SectionHeading
              eyebrow="Our Services"
              title="Our Website Design and Development Services in Marathahalli"
              description="Every local business has unique goals, so we avoid generic templates. We study your target audience and build custom pages for their exact needs. Our developers write clean code, and our designers create simple user journeys."
            />

            <div className="space-y-6">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-[90px_1fr] lg:gap-8"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                      <Icon className="h-8 w-8" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-bold text-blue-700">
                          SERVICE 0{index + 1}
                        </span>
                        <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                          {service.title}
                        </h3>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                        {service.description}
                      </p>
                      <BulletPoints items={service.points} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Local SEO */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-[1250px]">
            <SectionHeading
              eyebrow="Local Search Optimization"
              title="Local SEO and Google Business Profile Setup in Marathahalli"
              description="A great website needs steady traffic to generate real business growth. We combine web development with local search optimization to bring nearby buyers to your site. Our team aligns your website pages with your Google Business Profile for maximum visibility."
            />

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <MapPin className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                  How to Rank on Google Maps for "near me" Searches
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Google Maps displays the top three local businesses for
                  neighborhood searches. Ranking in this top pack brings
                  high-intent callers directly to your business. We optimize
                  your location signals, and we build local relevance across
                  the web.
                </p>
                <BulletPoints items={localSeoPoints} />
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                  <Star className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                  Getting and Managing Google Reviews
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Positive reviews act as modern word-of-mouth referrals for
                  local shoppers. People trust five-star ratings, and Google
                  rewards active profiles with higher rankings. Our website
                  development company in Marathahalli sets up simple review
                  systems for your happy customers to share their feedback.
                </p>
                <BulletPoints items={reviewPoints} />
              </div>
            </div>
          </div>
        </section>

        {/* Case Study */}
        <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto grid max-w-[1250px] items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <span className="inline-flex rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-200">
                Client Success Story
              </span>
              <h2 className="mt-5 text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                Case Study: Dental Clinic Website in Marathahalli
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300 sm:text-base">
                <p>
                  A multi-specialty dental clinic, ‘
                  <Link
                    href="https://www.maxaligndental.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue-300 underline decoration-blue-300/50 underline-offset-4 hover:text-white"
                  >
                    MaxAlign Dental Clinic
                  </Link>
                  ’ near Marathahalli, struggled with low online bookings.
                  Their old site took about eight seconds to load, and the
                  layout broke on mobile phones.
                </p>
                <p>
                  Digital Solution 360 rebuilt their entire website with a
                  clean, patient-friendly design. We created individual pages
                  for root canals, dental implants, and teeth whitening. We
                  also linked their Google Business Profile and added a
                  WhatsApp booking button.
                </p>
                <p>
                  Within ninety days, their organic website traffic grew by
                  about 140 percent. Monthly appointment requests jumped from
                  twelve to over fifty-five confirmed visits.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <TrendingUp className="h-7 w-7 text-green-300" />
                <p className="mt-6 text-3xl font-extrabold text-white sm:text-4xl">
                  140%
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Organic website traffic growth
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <CalendarCheck className="h-7 w-7 text-blue-300" />
                <p className="mt-6 text-3xl font-extrabold text-white sm:text-4xl">
                  55+
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Confirmed monthly visits
                </p>
              </div>
              <div className="col-span-2 rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-amber-300" />
                  <div>
                    <p className="text-lg font-extrabold text-white">
                      90 Days
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      Improvement period mentioned in the case study
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-[1250px]">
            <SectionHeading
              eyebrow="Industries We Serve"
              title="Businesses We Build For Around Marathahalli and the ORR"
              description="Our team serves a wide range of local industries across East Bangalore. We understand the buying habits of both corporate professionals and local families."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              {industries.map((industry) => {
                const Icon = industry.icon;
                return (
                  <div
                    key={industry.title}
                    className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-900">
                        {industry.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {industry.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-[1250px]">
            <SectionHeading
              eyebrow="Website Development Pricing"
              title="How Much Does a Website Cost in Bangalore?"
              description="Website pricing typically depends on your page count, custom features, and design needs. A basic informational site usually costs less than a full ecommerce store with payment gateways. Final quotes vary by scope, and we offer transparent packages with no hidden renewal fees."
            />

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-950 text-white">
                      <th className="px-5 py-5 text-sm font-bold">
                        Website Type
                      </th>
                      <th className="px-5 py-5 text-sm font-bold">
                        Best For
                      </th>
                      <th className="px-5 py-5 text-sm font-bold">
                        Key Features
                      </th>
                      <th className="px-5 py-5 text-sm font-bold">
                        Estimated Price (INR)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {packages.map((item, index) => (
                      <tr
                        key={item.type}
                        className={
                          index % 2 === 0 ? "bg-white" : "bg-slate-50"
                        }
                      >
                        <td className="border-b border-slate-100 px-5 py-5 text-sm font-bold text-slate-900">
                          {item.type}
                        </td>
                        <td className="border-b border-slate-100 px-5 py-5 text-sm text-slate-600">
                          {item.best}
                        </td>
                        <td className="border-b border-slate-100 px-5 py-5 text-sm leading-6 text-slate-600">
                          {item.features}
                        </td>
                        <td className="border-b border-slate-100 px-5 py-5 text-sm font-extrabold text-blue-700">
                          {item.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-4 text-xs leading-6 text-slate-500">
              Final pricing depends on project requirements, page count, and
              custom functionality.
            </p>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-[1250px]">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Why Marathahalli Businesses Choose Digital Solution 360"
              description="We focus on measurable returns, so local business owners trust our team. You work directly with experienced designers and SEO specialists from day one. We deliver projects on schedule, and we train your staff to manage basic updates."
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {reasons.map((reason) => {
                const Icon = reason.icon;
                return (
                  <div
                    key={reason.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/5"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-base font-extrabold text-slate-900">
                      {reason.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {reason.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              eyebrow="FAQs"
              title="Frequently Asked Questions"
              description="Find answers to common questions about website development services in Marathahalli."
            />

            <div className="space-y-4">
              {faqs.map((faq) => (
                <FAQItem
                  key={faq.question}
                  question={faq.question}
                  answer={faq.answer}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 px-6 py-12 text-center text-white shadow-2xl shadow-blue-900/15 sm:px-12 sm:py-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
            <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[35px] border-white/5" />

            <div className="relative mx-auto max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-100">
                <Globe className="h-4 w-4" />
                Let's Build Your Website
              </span>

              <h2 className="mt-6 text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                Get a Free Website Quote for Your Marathahalli Business
              </h2>

              <p className="mt-5 text-sm leading-7 text-blue-100 sm:text-base">
                Your next local customer is searching online right now. Let{" "}
                <Link
                  href="https://www.digitalsolution360.in/"
                  className="font-bold text-white underline underline-offset-4 hover:text-blue-200"
                >
                  Digital Solution 360
                </Link>{" "}
                build a fast, high-converting website to grow your revenue.
                Contact our team today for a free consultation and a custom
                project quote.
              </p>

              <p className="mt-4 text-sm leading-7 text-blue-100">
                We will review your current online presence and share a clear
                action plan.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="https://wa.me/919990556217"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-blue-800 transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  <MessageCircle className="h-5 w-5" />
                  Get Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="tel:+919990556217"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <Phone className="h-4 w-4" />
                  +91 99905 56217
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
