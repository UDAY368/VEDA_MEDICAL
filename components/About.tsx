"use client";

import Link from "next/link";

export default function About() {
  const stats = [
    {
      value: "50+",
      label: "Years of Excellence",
      description: "Serving Hyderabad with trusted diagnostic services",
      gradient: "from-primary-600 to-primary-800",
    },
    {
      value: "99.9%",
      label: "Accuracy Rate",
      description: "Guaranteed precision in all test results",
      gradient: "from-green-600 to-emerald-700",
    },
    {
      value: "10k+",
      label: "Happy Patients",
      description: "Trusted by thousands of families",
      gradient: "from-blue-600 to-cyan-700",
    },
  ];

  return (
    <section id="about" className="py-12 md:py-16 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 max-w-7xl">
        {/* Single Row Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left Column - Main Content Card */}
          <div className="lg:col-span-1 animate-fadeInUp">
            <div className="premium-card bg-gradient-to-br from-primary-50 via-white to-blue-50 p-6 md:p-8 rounded-3xl shadow-2xl border border-primary-100 relative overflow-hidden h-full flex flex-col">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-200 rounded-full blur-2xl opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-200 rounded-full blur-2xl opacity-20"></div>
              
              <div className="relative z-10 flex-1 flex flex-col">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
                  Your Trusted Partner for Quality Diagnostics
                </h3>
                <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6 flex-1">
                  Vedha Medical Services is an authorized sample collection center of Dr. Lal PathLabs, India's leading diagnostic chain. We bring world-class pathology testing to your doorstep with the convenience of home collection and guaranteed accuracy.
                </p>
                
                {/* Key Features */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm md:text-base">NABL Accredited Labs</p>
                      <p className="text-gray-600 text-xs md:text-sm">All tests processed at certified laboratories</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm md:text-base">Home Sample Collection</p>
                      <p className="text-gray-600 text-xs md:text-sm">Trained phlebotomists visit your home</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm md:text-base">Quick Turnaround</p>
                      <p className="text-gray-600 text-xs md:text-sm">Reports delivered within 24-48 hours</p>
                    </div>
                  </div>
                </div>

                <Link
                  href="#contact"
                  className="inline-block bg-gradient-to-r from-green-600 to-primary-600 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:from-green-700 hover:to-primary-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 text-center"
                >
                  Contact Us Today
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column - Statistics Cards */}
          <div className="lg:col-span-1 space-y-4 animate-fadeInUp flex flex-col justify-center">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`group premium-card bg-gradient-to-br ${stat.gradient} p-6 rounded-2xl shadow-xl text-white transform hover:scale-105 transition-all duration-300 hover:shadow-2xl`}
              >
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-extrabold mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg md:text-xl font-bold mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm md:text-base opacity-90">
                    {stat.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
