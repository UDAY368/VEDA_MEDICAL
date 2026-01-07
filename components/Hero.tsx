"use client";

import Link from "next/link";

export default function Hero() {
  const features = [
    {
      title: "Home Sample Collection",
      description: "Our trained phlebotomists visit your home for safe and hygienic sample collection at your convenience.",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Quick Turnaround",
      description: "Get your test reports within 24-48 hours directly on your phone or email.",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      title: "NABL Accredited Labs",
      description: "All tests are processed at Dr. Lal PathLabs' NABL accredited laboratories ensuring highest accuracy.",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  const stats = [
    {
      value: "5,000+",
      label: "Tests Available",
      gradient: "from-primary-500 to-primary-600",
    },
    {
      value: "10k+",
      label: "Happy Patients",
      gradient: "from-green-500 to-emerald-600",
    },
    {
      value: "24/7",
      label: "Support Available",
      gradient: "from-blue-500 to-cyan-600",
    },
  ];

      return (
        <section id="home" className="relative bg-gradient-to-br from-gray-50 via-white to-blue-50 pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden">
      {/* Background decoration with subtle patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 max-w-7xl overflow-x-hidden">
        {/* Single Row Layout - Hero Content Left, Features Right */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-stretch mb-12">
          {/* Left Column - Hero Content (60% width = 3/5) */}
          <div className="lg:col-span-3 space-y-5 animate-fadeInUp min-w-0 flex flex-col justify-between">
            {/* Badge at top of left column */}
            <div className="w-fit inline-flex items-center gap-2 px-3 py-1.5 rounded-full border-2 border-green-500 bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 font-semibold text-xs shadow-md hover:shadow-lg transition-all">
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="whitespace-nowrap">Authorized Partner of Dr. Lal PathLabs</span>
            </div>

            {/* Main Heading */}
            <div className="min-w-0">
              <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight">
                <span className="block text-gray-900 mb-1">Trusted</span>
                <span className="block bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 bg-clip-text text-transparent mb-1">
                  Diagnostic
                </span>
                <span className="block bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 bg-clip-text text-transparent mb-1">
                  Services
                </span>
                <span className="block text-gray-900 mb-1">at Your</span>
                <span className="block text-gray-900">Doorstep</span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              Vedha Medical Services brings <span className="text-primary-600 font-semibold">world-class pathology testing</span> to Hyderabad. 
              As an authorized sample collection center for Dr. Lal PathLabs, we ensure 
              accurate results with the convenience of home collection.
            </p>

            {/* Compact Statistics - Integrated */}
            <div className="flex flex-nowrap gap-2 pt-2 w-full">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center gap-0.5 px-3 py-2 bg-white rounded-lg border border-gray-200 shadow-sm flex-1 min-w-0"
                >
                  <div className={`text-base md:text-lg font-extrabold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent whitespace-nowrap`}>
                    {stat.value}
                  </div>
                  <div className="text-[10px] md:text-xs text-gray-600 font-medium whitespace-nowrap text-center leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <Link
                href="#contact"
                className="group inline-flex items-center justify-center px-5 py-2.5 bg-gradient-to-r from-green-600 to-primary-600 text-white rounded-xl font-bold text-xs md:text-sm hover:from-green-700 hover:to-primary-700 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 whitespace-nowrap"
              >
                <svg className="w-4 h-4 mr-1.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="truncate">Book Home Collections</span>
                <svg className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center px-5 py-2.5 bg-white text-primary-600 border-2 border-primary-600 rounded-xl font-semibold text-xs md:text-sm hover:bg-primary-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 whitespace-nowrap"
              >
                <svg className="w-4 h-4 mr-1.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span className="truncate">View All Tests</span>
              </Link>
            </div>
          </div>

          {/* Right Column - Features Cards (40% width = 2/5) */}
          <div className="lg:col-span-2 space-y-3 animate-fadeInUp min-w-0 flex flex-col justify-between h-full">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group premium-card bg-white p-4 rounded-xl shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-300 hover:-translate-y-1 w-full flex-1 flex flex-col"
              >
                {/* Icon with gradient background */}
                <div className={`mb-2.5 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-gradient-to-br ${feature.gradient} text-white shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-base md:text-lg font-bold mb-1.5 text-gray-800 group-hover:text-primary-600 transition-colors">
                  <span className="bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                    {feature.title}
                  </span>
                </h3>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed flex-1">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
