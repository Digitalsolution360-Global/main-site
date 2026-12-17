"use client";

import BgLayout from '@/components/layout/bgLayout';
import React, { useState, useEffect, use } from 'react';
import { motion } from 'motion/react';
import {
  IconCheck,
  IconStar,
  IconStarFilled,
  IconPhone,
  IconMail,
  IconUser,
  IconCode,
  IconShoppingCart,
  IconRocket,
  IconLock,
  IconBolt,
  IconTrendingUp,
  IconChevronDown,
  IconArrowRight,
  IconChecks,
  IconSearch,
  IconChartBar,
  IconTarget
} from '@tabler/icons-react';
import Link from 'next/link';
import Clients from '@/components/sections/clients';
import LocationStructuredData from '@/components/seo/LocationStructuredData';

export default function SEOPage({ params }) {
  const { slug } = use(params);

  const [locationData, setLocationData] = useState(null);
  const [locationType, setLocationType] = useState(null);
  const [serviceType, setServiceType] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // LOCATION API - ORIGINAL FUNCTIONALITY
  useEffect(() => {
    fetchLocationData();
  }, [slug]);

  const fetchLocationData = async () => {
    try {
      const response = await fetch(`/api/locations/details/${slug}`);
      const data = await response.json();

      if (data.location) {
        setLocationData(data.location);
        setLocationType(data.locationType);
        setServiceType(data.serviceType);
      }
    } catch (error) {
      console.error('Error fetching location:', error);
    } finally {
      setLoading(false);
    }
  };

  // FORM INPUT
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // FORM SUBMISSION - ORIGINAL API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await fetch('/api/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          country_code: '+91',
          company: null,
          website: null,
          services: `SEO Services - ${locationData?.city_name || slug}`,
          message: null,
          source: 'seo_market_page',
          page_url: window.location.pathname
        })
      });

      await fetch('https://formsubmit.co/globalweb3600@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          'Name': formData.name,
          'Email': formData.email,
          'Phone': formData.phone,
          'Service': 'SEO Services',
          'Location': locationData?.city_name || slug,
          'Page URL': window.location.pathname,
          _captcha: false,
          _template: 'table'
        })
      });

      setFormData({
        name: '',
        email: '',
        phone: ''
      });

      setShowThankYou(true);
      setTimeout(() => setShowThankYou(false), 5000);

    } catch (error) {
      console.error('Form submission error:', error);
      alert('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // LOADING
  if (loading) {
    return (
      <BgLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      </BgLayout>
    );
  }

  // DYNAMIC LOCATION DATA
  const cityName = locationType === 'city'
    ? (locationData?.city || locationData?.name)
    : locationType === 'state'
    ? locationData?.name
    : locationData?.name || slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  const stateName = locationData?.state_name || locationData?.state || '';
  const countryName = locationData?.country_name || locationData?.country || '';

  const locationId =
    locationType === 'city' ? locationData?.city_id || locationData?.id || 0 :
    locationType === 'state' ? locationData?.state_id || locationData?.id || 0 :
    locationType === 'country' ? locationData?.id || 0 : 0;

  const revNum = locationId + 1000;

  const countrySlug = locationData?.country_slug;
  const stateSlug = locationData?.state_slug;

  // SEO SERVICES
  const seoServices = [
    {
      icon: <IconSearch size={40} />,
      title: 'Technical SEO',
      description: 'Website audits, speed optimization, mobile-friendliness, and structured data implementation.',
      color: 'blue'
    },
    {
      icon: <IconTrendingUp size={40} />,
      title: 'Local SEO',
      description: `Dominate local search results in ${cityName} with Google Business Profile optimization and local citations.`,
      color: 'green'
    },
    {
      icon: <IconTarget size={40} />,
      title: 'On-Page SEO',
      description: 'Content optimization, meta tags, keyword research, and internal linking strategies.',
      color: 'purple'
    },
    {
      icon: <IconChartBar size={40} />,
      title: 'eCommerce SEO',
      description: 'Product optimization, category pages, and conversion-focused SEO for online stores.',
      color: 'pink'
    },
    {
      icon: <IconStar size={40} />,
      title: 'Link Building',
      description: 'High-quality backlinks from authoritative websites to boost domain authority.',
      color: 'orange'
    },
    {
      icon: <IconCheck size={40} />,
      title: 'Content Marketing',
      description: 'SEO-optimized content creation that ranks well and engages your audience.',
      color: 'red'
    }
  ];

  // WHY CHOOSE US
  const whyChooseUs = [
    'Proven track record with measurable results',
    'Transparent reporting and regular updates',
    'White-hat, ethical SEO techniques',
    'Customized strategies for your business',
    'Expert team with years of experience',
    'Local market knowledge and expertise'
  ];

  // FAQ
  const faqs = [
    {
      question: `How long does SEO take to show results in ${cityName}?`,
      answer: `SEO is a long-term investment. Typically, you'll start seeing improvements in 3-6 months, with significant results in 6-12 months. The timeline varies based on competition, current website status, and industry in ${cityName}.`
    },
    {
      question: 'What is the difference between organic SEO and paid advertising?',
      answer: 'Organic SEO focuses on earning rankings naturally through quality content and optimization, providing long-term sustainable traffic. Paid ads give immediate visibility but stop when you stop paying. SEO builds lasting value for your business.'
    },
    {
      question: 'Do you guarantee first page rankings on Google?',
      answer: `No reputable SEO company can guarantee specific rankings as Google's algorithm is constantly evolving. However, we use proven strategies that significantly improve your visibility and drive qualified traffic to your website in ${cityName}.`
    },
    {
      question: `What is local SEO and why is it important for ${cityName} businesses?`,
      answer: `Local SEO optimizes your online presence for location-based searches. It's crucial for businesses in ${cityName} as it helps you appear when customers search for services "near me" or in ${cityName}, driving foot traffic and local leads.`
    },
    {
      question: 'How do you measure SEO success?',
      answer: `We track multiple metrics including organic traffic growth, keyword rankings, conversion rates, bounce rates, and ROI. You'll receive detailed monthly reports showing progress and the impact on your business goals in ${cityName}.`
    }
  ];

  // FAQ SCHEMA
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  // REVIEW SCHEMA
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Digital Solution 360",
    "image": "https://www.digitalsolution360.com/logo.png",
    "description": `Digital Solution 360 offers professional SEO services in ${cityName}. Get world-class quality at affordable prices. Contact us at +919990556217 for custom solutions tailored to your business needs.`,
    "brand": {
      "@type": "Brand",
      "name": "Digital Solution 360"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": 4.5,
      "reviewCount": revNum
    }
  };

  return (
    <BgLayout>

      {/* STRUCTURED DATA */}
      <LocationStructuredData
        locationData={locationData}
        locationType={locationType}
        serviceType={serviceType}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(reviewSchema)
        }}
      />

      <main className="bg-white text-slate-900 overflow-hidden">

        {/* ================= HERO SECTION ================= */}

        <section className="relative isolate bg-gradient-to-br from-sky-50 via-white to-blue-100 pt-24 sm:pt-28 pb-12 lg:pb-16">

          <div className="absolute inset-y-0 right-0 w-full lg:w-[48%] bg-gradient-to-l from-sky-200/70 to-transparent pointer-events-none" />

          <div className="absolute right-8 top-24 hidden lg:grid grid-cols-8 gap-3 opacity-40">
            {Array.from({ length: 40 }).map((_, i) => (
              <span key={i} className="w-1 h-1 rounded-full bg-blue-500" />
            ))}
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-9 lg:gap-12 items-center">

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >

              {/* BREADCRUMB */}

              <nav className="mb-5 text-xs sm:text-sm font-medium text-slate-500 flex flex-wrap items-center gap-2">

                <Link href="/" className="hover:text-blue-600">
                  Home
                </Link>

                <span>/</span>

                {(locationType === 'city' || locationType === 'state') && countryName && countrySlug && (
                  <>
                    <Link href={`/${countrySlug}`} className="hover:text-blue-600">
                      {countryName}
                    </Link>
                    <span>/</span>
                  </>
                )}

                {locationType === 'city' && stateName && stateSlug && (
                  <>
                    <Link href={`/${stateSlug}`} className="hover:text-blue-600">
                      {stateName}
                    </Link>
                    <span>/</span>
                  </>
                )}

                <span className="text-blue-700">
                  SEO in {cityName}
                </span>

              </nav>

              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                SEO Agency in {cityName}
              </span>

              <h1 className="mt-5 max-w-2xl text-3xl sm:text-4xl lg:text-[48px] leading-[1.12] font-extrabold tracking-tight text-slate-900">
                Grow Your Business with Professional SEO Services in{' '}
                <span className="text-blue-600">{cityName}</span>
              </h1>

              <p className="mt-5 max-w-xl text-sm sm:text-base leading-7 text-slate-600">
                Improve your online visibility, reach the right audience and attract more qualified customers. Digital Solution 360 builds focused SEO strategies that help businesses in {cityName} grow online.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">

                <button
                  onClick={() => window.dispatchEvent(new Event('openFloatPopup'))}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
                >
                  Get Free Consultation
                  <IconArrowRight size={18} />
                </button>

                <a
                  href="#seo-services"
                  className="inline-flex items-center justify-center rounded-lg border border-blue-600 bg-white px-6 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
                >
                  Explore SEO Services
                </a>

              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs sm:text-sm font-semibold text-slate-700">

                {[
                  'Technical SEO',
                  'Local Search Visibility',
                  'Mobile-Friendly Strategy',
                  'Transparent Reporting'
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <IconCheck size={17} className="text-blue-600" />
                    {item}
                  </span>
                ))}

              </div>

              {/* STATS */}

              <div className="mt-8 flex flex-wrap gap-3">

                <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-white/90 px-4 py-3 shadow-sm">

                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <IconStarFilled
                        key={i}
                        size={13}
                        className="text-amber-400"
                      />
                    ))}
                  </div>

                  <div>
                    <p className="text-xl font-extrabold leading-none text-slate-900">
                      1640
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Ratings
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-white/90 px-4 py-3 shadow-sm">

                  <IconChecks size={25} className="text-emerald-600" />

                  <div>
                    <p className="text-xl font-extrabold leading-none text-slate-900">
                      253+
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Projects Done
                    </p>
                  </div>

                </div>

              </div>

            </motion.div>

            {/* HERO IMAGE */}

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75 }}
              className="relative"
            >

              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-300/40 to-cyan-200/30 blur-xl" />

              <div className="relative overflow-hidden rounded-2xl border border-white bg-white p-2 shadow-2xl shadow-blue-900/15">

                <img
                  src="/market/seo/hero-image.webp"
                  alt={`SEO services in ${cityName}`}
                  className="h-[260px] sm:h-[350px] lg:h-[420px] w-full rounded-xl object-cover"
                />

              </div>

              <div className="absolute -bottom-4 left-3 sm:left-8 rounded-xl border border-blue-100 bg-white px-4 py-3 shadow-xl">

                <div className="flex items-center gap-2">

                  <span className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <IconTrendingUp size={22} />
                  </span>

                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Search visibility
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Built for long-term growth
                    </p>
                  </div>

                </div>

              </div>

            </motion.div>

          </div>
        </section>

        {/* ================= BENEFITS SECTION ================= */}

        <section className="py-10 sm:py-14">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-3xl text-center">

              <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">
                Grow locally. Reach more customers.
              </p>

              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
                SEO That Helps {cityName} Businesses Get Found
              </h2>

              <p className="mt-3 text-sm sm:text-base leading-6 text-slate-600">
                Your customers are already searching online. Make it easier for them to discover, trust and contact your business.
              </p>

            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

              {[
                {
                  icon: IconBolt,
                  title: 'Better Website Speed',
                  desc: 'Improve page experience and make your website easier to use.'
                },
                {
                  icon: IconTarget,
                  title: 'Local Keyword Strategy',
                  desc: `Target relevant search terms used by customers in ${cityName}.`
                },
                {
                  icon: IconChecks,
                  title: 'Quality Lead Generation',
                  desc: 'Guide visitors towards calls, enquiries and useful actions.'
                },
                {
                  icon: IconLock,
                  title: 'Trust-Building Presence',
                  desc: 'Build credibility with useful content and a consistent online presence.'
                }
              ].map((item, i) => (

                <div
                  key={item.title}
                  className={`rounded-xl border p-5 ${
                    [
                      'border-sky-100 bg-sky-50/80',
                      'border-violet-100 bg-violet-50/70',
                      'border-emerald-100 bg-emerald-50/70',
                      'border-amber-100 bg-amber-50/70'
                    ][i]
                  }`}
                >

                  <item.icon
                    size={30}
                    className={[
                      'text-sky-600',
                      'text-violet-600',
                      'text-emerald-600',
                      'text-amber-600'
                    ][i]}
                  />

                  <h3 className="mt-3 text-base font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-slate-600">
                    {item.desc}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* ================= SEO SERVICES ================= */}

        <section id="seo-services" className="bg-slate-50 py-11 sm:py-14">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-3xl mx-auto">

              <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">
                What we do
              </p>

              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                Our SEO Services in{' '}
                <span className="text-blue-600">{cityName}</span>
              </h2>

              <p className="mt-3 text-sm sm:text-base text-slate-600">
                A complete range of search engine optimization services designed around your business goals.
              </p>

            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

              {seoServices.map((service, index) => (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: .45, delay: index * .06 }}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    {React.cloneElement(service.icon, { size: 27 })}
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {service.description}
                  </p>

                  <a
                    href="#contact-form"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition group-hover:gap-3"
                  >
                    Discuss your goals
                    <IconArrowRight size={16} />
                  </a>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* ================= LOCAL SEO SECTION ================= */}

        <section className="py-11 sm:py-14">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-8 items-center">

              <div className="relative">

                <div className="absolute -inset-3 rounded-3xl bg-sky-100" />

                <img
                  src="/market/seo/seo-4.png"
                  alt={`Local SEO and Google Business Profile in ${cityName}`}
                  className="relative h-[260px] sm:h-[340px] w-full rounded-2xl object-cover shadow-xl"
                />

              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">
                  Be visible in nearby searches
                </p>

                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                  Local SEO & Google Business Profile in{' '}
                  <span className="text-blue-600">{cityName}</span>
                </h2>

                <p className="mt-3 text-sm sm:text-base leading-6 text-slate-600">
                  Connect with customers who are searching for products and services near them. We strengthen your local search presence through consistent business information, relevant location signals and review management.
                </p>

                <div className="mt-5 grid sm:grid-cols-2 gap-3">

                  {[
                    {
                      title: 'Google Business Profile',
                      desc: 'Optimize business details, categories, services and profile content.'
                    },
                    {
                      title: 'NAP Consistency',
                      desc: 'Keep your name, address and phone details consistent online.'
                    },
                    {
                      title: 'Local Landing Pages',
                      desc: 'Create relevant pages for the locations and services you target.'
                    },
                    {
                      title: 'Review Management',
                      desc: 'Build trust by encouraging and managing genuine customer feedback.'
                    }
                  ].map((x) => (

                    <div
                      key={x.title}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >

                      <h3 className="flex items-center gap-2 text-sm font-extrabold">
                        <IconCheck size={17} className="text-emerald-600" />
                        {x.title}
                      </h3>

                      <p className="mt-1 pl-6 text-xs leading-5 text-slate-600">
                        {x.desc}
                      </p>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* ================= CASE STUDY BANNER ================= */}

        <section className="px-4 sm:px-6 lg:px-8 pb-11 sm:pb-14">

          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#063b78] via-[#0755a5] to-[#087bd1] p-6 sm:p-8 lg:p-10 text-white shadow-xl">

            <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10" />

            <div className="relative grid lg:grid-cols-2 gap-7 items-center">

              <div>

                <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                  Our experience
                </span>

                <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold">
                  Digital Growth Starts with a Strong Search Strategy
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
                  We combine technical improvements, useful content and local search optimization to help businesses build a stronger digital presence in {cityName}.
                </p>

                <a
                  href="#contact-form"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-extrabold text-blue-700 hover:bg-blue-50"
                >
                  Talk to Our SEO Team
                  <IconArrowRight size={17} />
                </a>

              </div>

              <div className="grid grid-cols-2 gap-3">

                {[
                  {
                    value: '1640',
                    label: 'Ratings',
                    icon: IconStar
                  },
                  {
                    value: '253+',
                    label: 'Projects Done',
                    icon: IconChartBar
                  }
                ].map((stat) => (

                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/20 bg-white/10 p-4 sm:p-5 backdrop-blur"
                  >

                    <stat.icon size={25} className="text-cyan-200" />

                    <p className="mt-3 text-2xl sm:text-3xl font-extrabold">
                      {stat.value}
                    </p>

                    <p className="mt-1 text-xs text-blue-100">
                      {stat.label}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>

        {/* ================= INDUSTRIES ================= */}

        <section className="bg-sky-50/70 py-11 sm:py-14">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center">

              <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">
                Industries we support
              </p>

              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                SEO Strategies for Businesses Across {cityName}
              </h2>

              <p className="mt-3 text-sm text-slate-600">
                We adapt our approach to your audience, industry and business objectives.
              </p>

            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

              {[
                {
                  icon: IconChecks,
                  title: 'Healthcare & Wellness',
                  desc: 'Clinics, healthcare providers and wellness businesses.'
                },
                {
                  icon: IconShoppingCart,
                  title: 'Retail & eCommerce',
                  desc: 'Online stores, product brands and local retailers.'
                },
                {
                  icon: IconCode,
                  title: 'Professional Services',
                  desc: 'Consultants, agencies and service professionals.'
                },
                {
                  icon: IconRocket,
                  title: 'Education & Technology',
                  desc: 'Training institutes, technology and education brands.'
                }
              ].map((item) => (

                <div
                  key={item.title}
                  className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <item.icon size={22} />
                  </span>

                  <div>
                    <h3 className="text-sm font-extrabold">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      {item.desc}
                    </p>
                  </div>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* ================= SEO APPROACH + WHY CHOOSE ================= */}

        <section className="py-11 sm:py-14">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 lg:gap-10">

            <div>

              <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">
                A clear process
              </p>

              <h2 className="mt-2 text-2xl font-extrabold">
                A Practical SEO Roadmap for Your Business
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                Our SEO work focuses on the foundations that support sustainable search visibility.
              </p>

              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">

                <div className="grid grid-cols-[1fr_1.4fr] bg-blue-700 px-4 py-3 text-xs font-bold text-white">
                  <span>SEO Focus</span>
                  <span>What We Work On</span>
                </div>

                {[
                  {
                    a: 'Website Audit',
                    b: 'Technical health, speed and indexing checks'
                  },
                  {
                    a: 'Keyword Research',
                    b: 'Search intent and relevant keyword mapping'
                  },
                  {
                    a: 'On-Page SEO',
                    b: 'Content, headings, metadata and internal links'
                  },
                  {
                    a: 'Local SEO',
                    b: 'Business profile and location relevance'
                  },
                  {
                    a: 'Performance Tracking',
                    b: 'Traffic, rankings and enquiry trends'
                  }
                ].map((r, i) => (

                  <div
                    key={r.a}
                    className={`grid grid-cols-[1fr_1.4fr] gap-3 px-4 py-3 text-xs ${
                      i % 2 ? 'bg-slate-50' : 'bg-white'
                    }`}
                  >
                    <span className="font-bold text-slate-800">
                      {r.a}
                    </span>

                    <span className="text-slate-600">
                      {r.b}
                    </span>

                  </div>

                ))}

              </div>

            </div>

            <div>

              <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">
                Why work with us
              </p>

              <h2 className="mt-2 text-2xl font-extrabold">
                Why {cityName} Businesses Choose Digital Solution 360
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                A focused approach, clear communication and SEO work aligned with your business needs.
              </p>

              <div className="mt-5 grid sm:grid-cols-2 gap-3">

                {whyChooseUs.map((item, i) => (

                  <div
                    key={i}
                    className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"
                  >

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                      <IconCheck size={19} />
                    </span>

                    <span className="text-sm font-semibold leading-5 text-slate-700">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

              <div className="mt-4 rounded-xl bg-blue-50 p-4">

                <p className="text-sm font-bold text-blue-900">
                  SEO built around your business goals
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-600">
                  We prioritize relevant traffic, useful website experiences and meaningful enquiries over empty ranking promises.
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* ================= CONTENT IMAGE ROWS ================= */}

        <section className="bg-slate-50 py-11 sm:py-14">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

            {[
              {
                title: 'Organic SEO for Sustainable Growth',
                desc: 'Organic SEO helps your website earn visibility through useful content, technical improvements and relevant authority signals. It is a long-term approach that can continue attracting interested visitors over time.',
                img: '/market/seo/seo-6.png',
                alt: 'Organic SEO strategy'
              },
              {
                title: 'eCommerce SEO to Improve Product Discovery',
                desc: 'eCommerce SEO improves product and category pages, site structure and search experience so shoppers can discover relevant products and navigate your online store more easily.',
                img: '/market/seo/seo-3.png',
                alt: 'eCommerce SEO'
              },
              {
                title: 'Build a Stronger and More Trusted Brand',
                desc: 'Consistent search visibility, helpful information and a well-optimized website can strengthen brand recognition and help potential customers feel confident choosing your business.',
                img: '/market/seo/seo-8.png',
                alt: 'SEO brand building'
              }
            ].map((item, i) => (

              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-6 items-center rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm"
              >

                <div className={`${i % 2 ? 'md:order-2' : ''}`}>

                  <img
                    src={item.img}
                    alt={item.alt}
                    className="h-52 sm:h-64 w-full rounded-xl object-cover"
                  />

                </div>

                <div className={`${i % 2 ? 'md:order-1' : ''}`}>

                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    SEO growth strategy
                  </span>

                  <h3 className="mt-2 text-xl sm:text-2xl font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.desc}
                  </p>

                  <a
                    href="#contact-form"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-600"
                  >
                    Explore your SEO options
                    <IconArrowRight size={16} />
                  </a>

                </div>

              </motion.div>

            ))}

          </div>

        </section>

        {/* ================= CLIENTS ================= */}

        <section className="py-10 sm:py-12">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Clients />
          </div>

        </section>

        {/* ================= FAQ + CONTACT FORM ================= */}

        <section className="bg-sky-50/70 py-11 sm:py-14">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_.9fr] gap-7 lg:gap-10 items-start">

            {/* FAQ */}

            <div>

              <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">
                Have questions?
              </p>

              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                Frequently Asked Questions
              </h2>

              <p className="mt-2 mb-6 text-sm text-slate-600">
                Find answers to common questions about SEO services in {cityName}.
              </p>

              <div className="space-y-3">

                {faqs.map((faq, index) => (

                  <div
                    key={index}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                  >

                    <button
                      onClick={() => setOpenFaqIndex(openFaqIndex === index ? -1 : index)}
                      className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left"
                    >

                      <span className="text-sm font-bold text-slate-900">
                        {faq.question}
                      </span>

                      <IconChevronDown
                        size={19}
                        className={`shrink-0 text-blue-600 transition-transform ${
                          openFaqIndex === index ? 'rotate-180' : ''
                        }`}
                      />

                    </button>

                    <motion.div
                      initial={false}
                      animate={{
                        height: openFaqIndex === index ? 'auto' : 0,
                        opacity: openFaqIndex === index ? 1 : 0
                      }}
                      transition={{ duration: .25 }}
                      className="overflow-hidden"
                    >

                      <p className="px-4 pb-4 text-sm leading-6 text-slate-600">
                        {faq.answer}
                      </p>

                    </motion.div>

                  </div>

                ))}

              </div>

            </div>

            {/* CONTACT FORM */}

            <div id="contact-form" className="lg:sticky lg:top-24">

              <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-xl">

                <div className="bg-gradient-to-r from-blue-700 to-sky-500 p-5 sm:p-6 text-white">

                  <span className="text-xs font-bold uppercase tracking-wider text-blue-100">
                    Let's get started
                  </span>

                  <h2 className="mt-2 text-2xl font-extrabold">
                    Get Your Free SEO Audit
                  </h2>

                  <p className="mt-2 text-sm text-blue-100">
                    Tell us a little about your business. Our team will get in touch.
                  </p>

                </div>

                <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">

                  {/* NAME */}

                  <div>

                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-xs font-bold text-slate-700"
                    >
                      Full Name *
                    </label>

                    <div className="relative">

                      <IconUser
                        size={18}
                        className="absolute left-3 top-3 text-slate-400"
                      />

                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        disabled={isSubmitting}
                        placeholder="Enter your name"
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
                      />

                    </div>

                  </div>

                  {/* EMAIL */}

                  <div>

                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs font-bold text-slate-700"
                    >
                      Email Address *
                    </label>

                    <div className="relative">

                      <IconMail
                        size={18}
                        className="absolute left-3 top-3 text-slate-400"
                      />

                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        disabled={isSubmitting}
                        placeholder="Enter your email"
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
                      />

                    </div>

                  </div>

                  {/* PHONE */}

                  <div>

                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-xs font-bold text-slate-700"
                    >
                      Phone Number *
                    </label>

                    <div className="relative">

                      <IconPhone
                        size={18}
                        className="absolute left-3 top-3 text-slate-400"
                      />

                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        disabled={isSubmitting}
                        placeholder="Enter your phone"
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
                      />

                    </div>

                  </div>

                  {/* SUBMIT */}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                  >
                    {isSubmitting ? 'Sending...' : 'Get Free SEO Audit'}
                    <IconArrowRight size={17} />
                  </button>

                  {showThankYou && (

                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-center text-sm font-semibold text-emerald-800"
                    >

                      <IconCheck size={20} className="mx-auto mb-1" />

                      Thank you! We'll contact you soon.

                    </motion.div>

                  )}

                  <p className="text-center text-[11px] text-slate-500">
                    Your details will only be used to respond to your enquiry.
                  </p>

                </form>

              </div>

            </div>

          </div>

        </section>

        {/* ================= FINAL CTA ================= */}

        <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 py-10 sm:py-12 text-white">

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

            <div>

              <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-100">
                Take the next step
              </p>

              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                Ready to Grow Your Business in {cityName}?
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
                Build a stronger online presence with SEO strategies focused on visibility, relevant traffic and business growth.
              </p>

            </div>

            <button
              onClick={() => window.dispatchEvent(new Event('openFloatPopup'))}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-extrabold text-blue-700 shadow-lg transition hover:bg-blue-50"
            >
              Get Free Consultation
              <IconArrowRight size={18} />
            </button>

          </div>

        </section>

      </main>

    </BgLayout>
  );
}