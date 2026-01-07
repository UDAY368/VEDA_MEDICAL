"use client";

import Link from "next/link";

export default function Services() {
  const services = [
    {
      title: "Blood Tests",
      description: "Complete blood count, blood sugar, lipid profile, liver function, kidney function tests and more.",
      icon: "🩸",
      color: "from-red-500 to-pink-500",
    },
    {
      title: "Cardiac Profiles",
      description: "Comprehensive heart health packages including ECG markers, cardiac enzymes, and cholesterol panels.",
      icon: "❤️",
      color: "from-teal-500 to-cyan-500",
    },
    {
      title: "Diabetes Care",
      description: "HbA1c, fasting glucose, post-meal glucose, and complete diabetic screening packages.",
      icon: "🩺",
      color: "from-blue-500 to-indigo-500",
    },
    {
      title: "Pregnancy Tests",
      description: "Pre-natal screening, pregnancy confirmation, hormone levels, and maternal health packages.",
      icon: "🤰",
      color: "from-pink-500 to-rose-500",
    },
    {
      title: "Bone Health",
      description: "Vitamin D, calcium, phosphorus levels, and complete bone mineral density related tests.",
      icon: "🦴",
      color: "from-amber-500 to-orange-500",
    },
    {
      title: "Pathology",
      description: "Histopathology, cytology, and specialized diagnostic tests for accurate disease detection.",
      icon: "🔬",
      color: "from-purple-500 to-indigo-500",
    },
    {
      title: "Allergy Tests",
      description: "Food allergy panels, environmental allergens, and comprehensive immunoglobulin testing.",
      icon: "🌿",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Full Body Checkup",
      description: "Complete health packages covering 70+ parameters for preventive healthcare screening.",
      icon: "💪",
      color: "from-cyan-500 to-blue-500",
    },
  ];

  return (
    <section id="services" className="py-12 md:py-16 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 max-w-7xl">
        <div className="text-center mb-10 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
            Comprehensive<br />
            <span className="gradient-text">Diagnostic Services</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We offer a wide range of pathology tests powered by Dr. Lal PathLabs' state-of-the-art 
            laboratories with guaranteed accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group premium-card bg-gradient-to-br from-white to-gray-50 p-5 rounded-2xl border border-gray-200 hover:border-primary-300 relative overflow-hidden"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                {/* Icon */}
                <div className={`mb-3 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <span className="text-2xl">{service.icon}</span>
                </div>
                
                {/* Content */}
                <h3 className="text-lg font-bold mb-2 text-gray-800 group-hover:text-primary-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
              
              {/* Hover effect line */}
              <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${service.color} w-0 group-hover:w-full transition-all duration-300`}></div>
            </div>
          ))}
        </div>

        <div className="text-center animate-fadeIn">
          <Link
            href="#contact"
            className="inline-block bg-gradient-to-r from-green-600 to-primary-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-green-700 hover:to-primary-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            View All 500+ Tests
          </Link>
        </div>
      </div>
    </section>
  );
}
