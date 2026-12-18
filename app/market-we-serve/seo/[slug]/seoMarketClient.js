
"use client";

import BgLayout from "@/components/layout/bgLayout";
import React, { useState, useEffect, use } from "react";
import { motion } from "motion/react";
import {
  IconCheck,
  IconPhone,
  IconMail,
  IconUser,
  IconArrowRight,
  IconStarFilled,
  IconChecks,
} from "@tabler/icons-react";
import Link from "next/link";
import LocationStructuredData from "@/components/seo/LocationStructuredData";

export default function SEOPage({ params }) {
  const { slug } = use(params);

  const [locationData, setLocationData] = useState(null);
  const [locationType, setLocationType] = useState(null);
  const [serviceType, setServiceType] = useState(null);

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);

  // =====================================
  // FETCH DYNAMIC LOCATION CONTENT
  // =====================================

  useEffect(() => {
    if (slug) {
      fetchLocationData();
    }
  }, [slug]);

  const fetchLocationData = async () => {
    setLoading(true);
    setNotFound(false);

    try {
      const response = await fetch(
        `/api/locations/details/${slug}`,
        {
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error("Location not found");
      }

      const data = await response.json();

      if (data?.location) {
        setLocationData(data.location);
        setLocationType(data.locationType);
        setServiceType(data.serviceType);
      } else {
        setNotFound(true);
      }
    } catch (error) {
      console.error("Error fetching location:", error);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // DYNAMIC LOCATION VALUES
  // =====================================

  const cityName =
    locationData?.city_name ||
    locationData?.city ||
    locationData?.name ||
    slug.replace(/-/g, " ");

  const stateName =
    locationData?.state_name ||
    locationData?.state ||
    "";

  const countryName =
    locationData?.country_name ||
    locationData?.country ||
    "";

  const countrySlug = locationData?.country_slug;
  const stateSlug = locationData?.state_slug;

  const pageTitle =
    locationData?.h1_title ||
    `SEO Services in ${cityName}`;

  const heroImage =
    locationData?.image_path ||
    "/market/seo/hero-image.webp";

  // Admin description contains rich HTML content.
  const description = locationData?.description || "";

  // =====================================
  // CONTACT FORM
  // =====================================

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          country_code: "+91",
          company: null,
          website: null,
          services: `${locationData?.category || "SEO"} - ${cityName}`,
          message: null,
          source: "seo_market_page",
          page_url: window.location.pathname,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      // Email notification
      try {
        await fetch(
          "https://formsubmit.co/globalweb3600@gmail.com",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              Name: formData.name,
              Email: formData.email,
              Phone: formData.phone,
              Service: locationData?.category || "SEO Services",
              Location: cityName,
              "Page URL": window.location.pathname,
              _captcha: false,
              _template: "table",
            }),
          }
        );
      } catch (emailError) {
        console.error("Email notification error:", emailError);
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
      });

      setShowThankYou(true);

      setTimeout(() => {
        setShowThankYou(false);
      }, 5000);

    } catch (error) {
      console.error("Form submission error:", error);
      alert("Failed to submit form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // =====================================
  // LOADING
  // =====================================

  if (loading) {
    return (
      <BgLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
            <p className="mt-4 text-gray-600">Loading page...</p>
          </div>
        </div>
      </BgLayout>
    );
  }

  // =====================================
  // NOT FOUND
  // =====================================

  if (notFound || !locationData) {
    return (
      <BgLayout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Page Not Found
          </h1>

          <p className="text-gray-600 mb-6">
            The requested location page could not be found.
          </p>

          <Link
            href="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </BgLayout>
    );
  }

  // =====================================
  // STRUCTURED DATA
  // =====================================

  const locationId =
    locationType === "city"
      ? locationData?.city_id || locationData?.id || 0
      : locationType === "state"
      ? locationData?.state_id || locationData?.id || 0
      : locationData?.id || 0;

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Digital Solution 360",
    url: "https://www.digitalsolution360.com",
    logo: "https://www.digitalsolution360.com/logo.png",
    description: `${pageTitle} - Digital Solution 360`,
    areaServed: {
      "@type": "City",
      name: cityName,
    },
  };

  return (
    <BgLayout>

      {/* LOCATION STRUCTURED DATA */}

      <LocationStructuredData
        locationData={locationData}
        locationType={locationType}
        serviceType={serviceType}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(reviewSchema),
        }}
      />

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="relative min-h-[55vh] flex items-center px-4 md:px-8 lg:px-16 pt-24 pb-12 overflow-hidden">

        <div className="absolute inset-0 z-0">

          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-800/90 to-purple-900/70 z-10" />

          <img
            src={heroImage}
            alt={pageTitle}
            className="w-full h-full object-cover"
          />

        </div>

        <div className="max-w-7xl mx-auto relative z-20 w-full">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            {/* BREADCRUMB */}

            <nav className="mb-5">

              <ol className="flex flex-wrap items-center gap-2 text-xs md:text-sm">

                <li>
                  <Link
                    href="/"
                    className="text-white hover:text-amber-400"
                  >
                    Home
                  </Link>
                </li>

                {(locationType === "city" || locationType === "state") &&
                  countryName &&
                  countrySlug && (
                    <>
                      <li className="text-white">›</li>

                      <li>
                        <Link
                          href={`/${countrySlug}`}
                          className="text-white hover:text-amber-400"
                        >
                          {countryName}
                        </Link>
                      </li>
                    </>
                  )}

                {locationType === "city" &&
                  stateName &&
                  stateSlug && (
                    <>
                      <li className="text-white">›</li>

                      <li>
                        <Link
                          href={`/${stateSlug}`}
                          className="text-white hover:text-amber-400"
                        >
                          {stateName}
                        </Link>
                      </li>
                    </>
                  )}

                <li className="text-white">›</li>

                <li className="text-amber-400 font-semibold">
                  {cityName}
                </li>

              </ol>

            </nav>

            {/* DYNAMIC H1 */}

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 max-w-5xl">
              {pageTitle}
            </h1>

            {/* DYNAMIC DESCRIPTION PREVIEW */}

            <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-3xl mb-8">
              {locationData?.short_description ||
                `Grow your business with professional ${locationData?.category || "SEO"} services in ${cityName}.`}
            </p>

            {/* CTA */}

            <div className="flex flex-wrap gap-4 mb-8">

              <button
                onClick={() =>
                  window.dispatchEvent(new Event("openFloatPopup"))
                }
                className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl inline-flex items-center gap-2"
              >
                Get Free Consultation
                <IconArrowRight className="w-5 h-5" />
              </button>

            </div>

            {/* STATS */}

            <div className="flex flex-wrap gap-6">

              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg border border-white/20">

                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <IconStarFilled
                      key={i}
                      className="w-4 h-4 text-amber-400"
                    />
                  ))}
                </div>

                <div>
                  <div className="text-2xl font-bold text-white">
                    1640
                  </div>

                  <div className="text-sm text-gray-300">
                    Ratings
                  </div>
                </div>

              </div>

              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg border border-white/20">

                <IconChecks className="w-6 h-6 text-emerald-400" />

                <div>
                  <div className="text-2xl font-bold text-white">
                    253+
                  </div>

                  <div className="text-sm text-gray-300">
                    Projects Done
                  </div>
                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* =====================================
          DYNAMIC ADMIN DESCRIPTION
      ===================================== */}

      <section className="py-10 md:py-14" id="learn-more">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* ADMIN CONTENT */}

            <div className="lg:col-span-2 min-w-0">

              {description ? (

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="
                    text-gray-700 leading-relaxed
                    [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-gray-900 [&_h1]:mb-5
                    [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:font-bold [&_h2]:text-gray-900 [&_h2]:mt-8 [&_h2]:mb-4
                    [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-gray-900 [&_h3]:mt-6 [&_h3]:mb-3
                    [&_p]:mb-4
                    [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-5
                    [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-5
                    [&_li]:mb-2
                    [&_a]:text-blue-600 [&_a]:underline
                    [&_strong]:font-bold
                    [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-xl [&_img]:my-6
                    [&_table]:w-full [&_table]:border-collapse [&_table]:my-6
                    [&_td]:border [&_td]:border-gray-300 [&_td]:p-3
                    [&_th]:border [&_th]:border-gray-300 [&_th]:p-3 [&_th]:bg-gray-100
                  "
                  dangerouslySetInnerHTML={{
                    __html: description,
                  }}
                />

              ) : (

                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    Content Not Added
                  </h2>

                  <p className="text-gray-600">
                    Please add page description from the admin panel.
                  </p>
                </div>

              )}

            </div>

            {/* CONTACT FORM */}

            <div className="lg:col-span-1" id="contact-form">

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-blue-50/90 rounded-2xl shadow-2xl p-6 md:p-8 sticky top-24"
              >

                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Get Your Free SEO Audit
                </h3>

                <p className="text-gray-600 mb-6">
                  Discover how we can boost your rankings in {cityName}!
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >

                  {/* NAME */}

                  <div>

                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Full Name *
                    </label>

                    <div className="relative">

                      <IconUser
                        size={20}
                        className="absolute left-3 top-3 text-gray-400"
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
                        className="w-full pl-10 pr-4 py-3 bg-white rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                      />

                    </div>

                  </div>

                  {/* EMAIL */}

                  <div>

                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Email Address *
                    </label>

                    <div className="relative">

                      <IconMail
                        size={20}
                        className="absolute left-3 top-3 text-gray-400"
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
                        className="w-full pl-10 pr-4 py-3 bg-white rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                      />

                    </div>

                  </div>

                  {/* PHONE */}

                  <div>

                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Phone Number *
                    </label>

                    <div className="relative">

                      <IconPhone
                        size={20}
                        className="absolute left-3 top-3 text-gray-400"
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
                        className="w-full pl-10 pr-4 py-3 bg-white rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                      />

                    </div>

                  </div>

                  {/* SUBMIT */}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:bg-gray-400"
                  >
                    {isSubmitting
                      ? "Sending..."
                      : "Get Free SEO Audit"}
                  </button>

                  {showThankYou && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-green-50 border border-green-200 rounded-lg p-4 text-center"
                    >
                      <IconCheck
                        size={24}
                        className="text-green-600 mx-auto mb-2"
                      />

                      <p className="text-green-800 font-semibold">
                        Thank you! We&apos;ll contact you soon.
                      </p>
                    </motion.div>
                  )}

                </form>

              </motion.div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          BOTTOM CTA
      ===================================== */}

      <section className="py-12 bg-blue-600">

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Ready to Grow Your Business in {cityName}?
          </h2>

          <p className="text-lg text-blue-100 mb-8">
            Get in touch with Digital Solution 360 and start improving your
            online visibility today.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all"
          >
            Start Your SEO Journey
            <IconArrowRight size={20} />
          </Link>

        </div>

      </section>

    </BgLayout>
  );
}
