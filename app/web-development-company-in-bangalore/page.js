
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Globe,
  Smartphone,
  ShieldCheck,
  Search,
  Zap,
  Monitor,
  Database,
  ShoppingCart,
  Layers,
  RefreshCw,
  Settings,
  Palette,
  Rocket,
  ClipboardCheck,
  Headphones,
  ChevronDown,
  Laptop,
  Server,
  Wrench,
  Building2,
  MessageCircle,
} from "lucide-react";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export const metadata = {
  title: "Web Development Company in Bangalore | Digital Solution 360",
  description:
    "Digital Solution 360 is a web development company in Bangalore offering PHP, Laravel, React, full-stack, ecommerce, and responsive website development services.",
  alternates: {
    canonical:
      "https://www.digitalsolution360.in/web-development-company-in-bangalore",
  },
  openGraph: {
    title: "Web Development Company in Bangalore | Digital Solution 360",
    description:
      "Digital Solution 360 is a web development company in Bangalore offering PHP, Laravel, React, full-stack, ecommerce, and responsive website development services.",
    url: "https://www.digitalsolution360.in/web-development-company-in-bangalore",
    type: "website",
  },
};

const benefits = [
  {
    icon: Zap,
    title: "Fast Page Loading",
    text: "Optimized images, scripts, and code deliver a smooth browsing experience.",
  },
  {
    icon: Search,
    title: "SEO-Friendly Structure",
    text: "Clean website architecture helps search engines crawl and understand your pages.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    text: "Responsive layouts provide a consistent experience across smartphones, tablets, and desktops.",
  },
  {
    icon: ShieldCheck,
    title: "Website Security",
    text: "SSL integration and secure coding practices help protect your website and customer information.",
  },
  {
    icon: MessageCircle,
    title: "Lead Generation",
    text: "Strategic layouts and clear calls to action encourage visitors to contact your business.",
  },
];

const technologies = [
  {
    icon: Code2,
    title: "PHP Web Development",
    description:
      "We develop dynamic PHP websites, custom dashboards, database-driven platforms, and business management systems. Our solutions are designed to handle everyday business operations efficiently.",
  },
  {
    icon: Layers,
    title: "Laravel Web Development",
    description:
      "As a dedicated Laravel Development Company in Bangalore, we create scalable web applications, secure authentication systems, custom APIs, and advanced admin panels using Laravel.",
  },
  {
    icon: Monitor,
    title: "React JS Development",
    description:
      "Our React development solutions deliver interactive user interfaces, modern web applications, and smooth browsing experiences. We focus on reusable components and efficient frontend architecture.",
  },
  {
    icon: Globe,
    title: "Full Stack Web Development",
    description:
      "Our full-stack development approach combines frontend interfaces, backend functionality, database management, and API integrations to deliver complete web solutions.",
  },
];

const developmentServices = [
  {
    icon: Palette,
    title: "Frontend Development",
    text: "Responsive and interactive interfaces using HTML, CSS, JavaScript, Bootstrap, and modern frontend technologies.",
  },
  {
    icon: Server,
    title: "Backend Development",
    text: "Secure server-side functionality, database integration, API development, and business logic.",
  },
  {
    icon: Code2,
    title: "Custom Website Development",
    text: "Tailor-made websites designed around your brand identity and business requirements.",
  },
  {
    icon: Monitor,
    title: "WordPress Development",
    text: "Easy-to-manage websites with flexible content management functionality.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Development",
    text: "Online stores with product catalogs, shopping carts, inventory management, and payment gateway integration.",
  },
  {
    icon: Database,
    title: "Web Application Development",
    text: "Custom portals, booking platforms, dashboards, and business automation applications.",
  },
];

const maintenanceServices = [
  {
    icon: Database,
    title: "Regular Website Backups",
    text: "Maintain backup copies of important website files and databases.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    text: "Monitor loading speed and improve website performance.",
  },
  {
    icon: ShieldCheck,
    title: "Security Updates",
    text: "Apply relevant software, plugin, and framework updates.",
  },
  {
    icon: Wrench,
    title: "Bug Fixes",
    text: "Identify and resolve technical issues affecting website functionality.",
  },
  {
    icon: RefreshCw,
    title: "Content Updates",
    text: "Update website pages, images, service information, and other business details.",
  },
];

const processSteps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Requirement Analysis",
    text: "We understand your business, target audience, website goals, and required features.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Planning and Design",
    text: "We prepare the website structure, page layouts, and visual design according to your brand identity.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Development and Integration",
    text: "Our developers build the frontend, backend, database, and required third-party integrations.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Testing and Launch",
    text: "We test responsiveness, functionality, loading performance, and important website elements before deployment.",
  },
  {
    number: "05",
    icon: Headphones,
    title: "Support and Maintenance",
    text: "We help with ongoing updates, improvements, and technical support after launch.",
  },
];

const reasons = [
  {
    icon: Settings,
    title: "Customized Development",
    text: "Every website is planned according to your business requirements and objectives.",
  },
  {
    icon: Code2,
    title: "Modern Technologies",
    text: "We use suitable development technologies to create reliable and scalable websites.",
  },
  {
    icon: Search,
    title: "SEO-Friendly Development",
    text: "We focus on website structure, mobile responsiveness, performance, and technical SEO fundamentals.",
  },
  {
    icon: MessageCircle,
    title: "Transparent Communication",
    text: "You receive clear project updates and information throughout the development process.",
  },
  {
    icon: Building2,
    title: "Business-Focused Solutions",
    text: "We build websites that make it easier for customers to explore your services and contact your business.",
  },
  {
    icon: Headphones,
    title: "Ongoing Support",
    text: "Our team can assist with website maintenance, technical improvements, and future upgrades.",
  },
];

const faqs = [
  {
    question:
      "1. How long does it take to develop a business website in Bangalore?",
    answer:
      "A basic business website may take one to three weeks, depending on the number of pages and design requirements. Custom web applications and e-commerce platforms can take four to eight weeks or longer based on functionality.",
  },
  {
    question:
      "2. How much does a web development company in Bangalore charge?",
    answer:
      "Website development costs depend on design complexity, features, technology, and project requirements. Basic websites may start around INR 7,999 to INR 25,000, while custom Laravel applications, React platforms, and e-commerce websites generally require a higher budget.",
  },
  {
    question: "3. Will my website work on mobile phones and tablets?",
    answer:
      "Yes. We develop responsive websites that adjust to different screen sizes, including smartphones, tablets, laptops, and desktop computers.",
  },
  {
    question:
      "4. Can you redesign my existing website without affecting SEO?",
    answer:
      "Yes. We follow SEO-conscious redesign practices, including existing URL analysis, appropriate redirects, metadata preservation, and technical checks to help protect your existing organic search visibility.",
  },
  {
    question: "5. Do you provide website maintenance after development?",
    answer:
      "Yes. We can assist with website backups, security updates, bug fixes, performance improvements, and content updates to keep your website running smoothly.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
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

function FAQItem({ question, answer }) {
  return (
    <details className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-blue-200 hover:shadow-md sm:p-6">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold leading-6 text-slate-900 sm:text-base">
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

export default function WebDevelopmentCompanyBangalorePage() {
  return (
    <>
      <Header />

      <main className="overflow-hidden bg-white">
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
          <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />

          <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold text-blue-700 shadow-sm">
                <Globe className="h-4 w-4" />
                Web Development Services in Bangalore
              </span>

              <h1 className="mt-6 max-w-3xl text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-950 sm:text-4xl lg:text-5xl xl:text-[54px]">
                Web Development Company in{" "}
                <span className="text-blue-700">Bangalore</span>
              </h1>

              <div className="mt-6 max-w-2xl space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
                <p>
                  Every growing business in Bangalore needs a fast, secure,
                  and reliable website. Your website introduces your brand to
                  potential customers and turns visitors into paying clients.
                </p>

                <p>
                  At{" "}
                  <Link
                    href="https://www.digitalsolution360.in/"
                    className="font-bold text-blue-700 hover:underline"
                  >
                    Digital Solution 360
                  </Link>
                  , we build professional websites for startups, D2C brands,
                  small businesses, and established companies. Our team
                  combines clean coding, modern design, and SEO-friendly
                  development to create websites that support long-term
                  business growth.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="https://www.digitalsolution360.in/contact-us"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-1 hover:bg-blue-800"
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="https://wa.me/919990556217"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-800 transition hover:border-blue-300 hover:text-blue-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-600">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  Custom Development
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  Responsive Design
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  SEO-Friendly Structure
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-blue-200/60 to-indigo-100/40 blur-2xl" />

              <div className="relative rounded-[28px] border border-white bg-white p-5 shadow-2xl shadow-blue-900/10 sm:p-7">
                <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Digital Solution 360
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                      Complete Web Solutions
                    </h3>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                    <Code2 className="h-6 w-6" />
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-950 p-5 text-white sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-300">
                      Development Solutions
                    </span>
                    <span className="rounded-full bg-green-400/15 px-3 py-1 text-[10px] font-bold text-green-300">
                      Business Ready
                    </span>
                  </div>

                  <div className="mt-7 grid grid-cols-2 gap-3">
                    {[
                      { icon: Code2, title: "PHP & Laravel" },
                      { icon: Layers, title: "React JS" },
                      { icon: Smartphone, title: "Responsive Design" },
                      { icon: Database, title: "Backend & APIs" },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          className="rounded-xl bg-white/10 p-4"
                        >
                          <Icon className="h-5 w-5 text-blue-300" />
                          <p className="mt-4 text-sm font-bold text-white">
                            {item.title}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    <Rocket className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Build Your Digital Presence
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Websites designed around your business goals.
                    </p>
                  </div>
                  <ArrowUpRight className="ml-auto h-5 w-5 text-blue-700" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Business Benefits */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-[1250px]">
            <SectionHeading
              eyebrow="Professional Website Development"
              title="Why Does Your Business Need Professional Website Development?"
              description="A professional website builds trust and helps businesses connect with customers across Koramangala, Indiranagar, HSR Layout, Whitefield, and other Bangalore locations. Choosing the right web development company in bangalore helps your brand establish a strong online presence and stay ahead of competitors."
            />

            <p className="mb-7 text-center text-sm font-semibold text-slate-700">
              Here are the key benefits of professional website development:
            </p>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {benefits.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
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

        {/* Web Development Services */}
        <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-[1250px]">
            <SectionHeading
              eyebrow="Our Development Services"
              title="Web Development Services in Bangalore for Every Business"
              description="Every business has different website requirements. A healthcare clinic may need an appointment booking system, while an online store requires product management and secure payment integration. As an experienced web development company in bangalore, Digital Solution 360 provides development solutions based on your business goals."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              {technologies.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-blue-700">
                          DEVELOPMENT 0{index + 1}
                        </span>
                        <h3 className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-12">
              <h3 className="mb-6 text-center text-xl font-extrabold text-slate-900 sm:text-2xl">
                Our website development solutions include:
              </h3>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {developmentServices.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-7 text-slate-600">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Responsive Development */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto grid max-w-[1250px] items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                <Smartphone className="h-4 w-4" />
                Mobile-First Development
              </span>

              <h2 className="text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
                Responsive Website Design and Development in Bangalore
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
                <p>
                  Most customers browse websites through smartphones and
                  tablets. A website that does not work properly on smaller
                  screens can negatively affect user experience and business
                  inquiries.
                </p>

                <p>
                  Our Responsive Web Development in Bangalore focuses on
                  mobile-friendly layouts, readable content, accessible
                  navigation, and properly optimized images. We test website
                  layouts across different screen sizes to ensure visitors
                  can access important information without difficulty.
                </p>

                <p>
                  Whether you need a new business website or want to upgrade
                  an existing platform, we create responsive solutions that
                  combine functionality with professional design.
                </p>
              </div>
            </div>

            <div className="relative rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 sm:p-9">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <Smartphone className="h-7 w-7 text-blue-700" />
                  <h3 className="mt-4 font-extrabold text-slate-900">
                    Smartphones
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    Mobile-friendly layouts and accessible navigation.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <Monitor className="h-7 w-7 text-blue-700" />
                  <h3 className="mt-4 font-extrabold text-slate-900">
                    Desktop
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    Consistent browsing experience on desktop screens.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <Laptop className="h-7 w-7 text-blue-700" />
                  <h3 className="mt-4 font-extrabold text-slate-900">
                    Laptops
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    Flexible layouts for different laptop screen sizes.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <Globe className="h-7 w-7 text-blue-700" />
                  <h3 className="mt-4 font-extrabold text-slate-900">
                    Tablets
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    Responsive page elements across tablet devices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Redesign and Maintenance */}
        <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-[1250px]">
            <SectionHeading
              eyebrow="Website Support"
              title="Website Redesign and Maintenance Services in Bangalore"
              description="An outdated website can affect your brand credibility, loading speed, and customer experience. As a professional website development partner, we help businesses modernize their existing websites with improved layouts, updated technologies, and better functionality."
            />

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <RefreshCw className="h-7 w-7" />
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-slate-900 sm:text-2xl">
                  Website Redesign Services in Bangalore
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Our Website Redesign Services in Bangalore focus on
                  improving navigation, updating visual elements, optimizing
                  performance, and maintaining important existing URLs
                  through appropriate SEO-friendly redirects.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
                  <Settings className="h-7 w-7" />
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-slate-900 sm:text-2xl">
                  Website Maintenance Services in Bangalore
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  We also provide Website Maintenance Services in Bangalore
                  to keep your website updated, secure, and performing
                  smoothly after launch.
                </p>
              </div>
            </div>

            <h3 className="mb-6 mt-10 text-center text-xl font-extrabold text-slate-900 sm:text-2xl">
              Our website maintenance services include:
            </h3>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {maintenanceServices.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <Icon className="h-6 w-6 text-blue-700" />
                    <h4 className="mt-4 text-sm font-extrabold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Development Process */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-[1250px]">
            <SectionHeading
              eyebrow="Our Work Process"
              title="Our Website Development Process"
              description="At Digital Solution 360, we follow a structured development process to deliver websites that match your business objectives. From initial planning to final deployment, our team keeps communication clear at every stage."
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {processSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className="relative rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-extrabold text-blue-100">
                        {step.number}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-5 text-base font-extrabold text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {step.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-[1250px]">
            <SectionHeading
              eyebrow="Why Digital Solution 360"
              title="Why Choose Digital Solution 360 as Your Web Development Company in Bangalore?"
              description="Selecting the right development partner is important for building a website that supports your business growth. At Digital Solution 360, we focus on practical development solutions, clean coding standards, and user-friendly website experiences."
            />

            <p className="mx-auto mb-8 max-w-3xl text-center text-sm leading-7 text-slate-600 sm:text-base">
              Our team works closely with businesses to understand their
              requirements and deliver websites that combine modern
              technology with business functionality.
            </p>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="mt-5 text-base font-extrabold text-slate-900">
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

        {/* FAQs */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              eyebrow="FAQs"
              title="Frequently Asked Questions"
              description="Find answers to common questions about website development services in Bangalore."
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
        <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-10">
          <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 px-6 py-12 text-white shadow-2xl shadow-blue-900/15 sm:px-12 sm:py-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
            <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[35px] border-white/5" />

            <div className="relative mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-100">
                <Globe className="h-4 w-4" />
                Digital Solution 360
              </span>

              <h2 className="mt-6 text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                Digital Solution 360 – Web Development Company in Bangalore
              </h2>

              <p className="mt-5 text-sm leading-7 text-blue-100 sm:text-base">
                Looking for a reliable web development company in bangalore?
                Digital Solution 360 builds professional, responsive, and
                SEO-friendly websites for startups, clinics, local
                businesses, and growing brands.
              </p>

              <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
                From custom PHP and Laravel development to React applications
                and e-commerce websites, we help businesses establish a
                stronger digital presence with practical web development
                solutions.
              </p>

              <h3 className="mt-8 text-xl font-extrabold text-white sm:text-2xl">
                Start Your Website Development Project Today!
              </h3>

              <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
                Ready to build a professional website for your business?{" "}
                <Link
                  href="https://www.digitalsolution360.in/contact-us"
                  className="font-bold text-white underline underline-offset-4 hover:text-blue-200"
                >
                  Contact Digital Solution 360
                </Link>{" "}
                today to discuss your requirements and get started with your
                website development project.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="https://www.digitalsolution360.in/contact-us"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-blue-800 transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="https://wa.me/919990556217"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  Contact on WhatsApp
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
