"use client";

export default function WhyChooseUs() {
  const features = [
    {
      title: "NABL Accredited",
      description: "All tests processed at nationally accredited laboratories ensuring highest standards.",
      icon: "🏆",
      gradient: "from-yellow-400 to-orange-500",
      bgGradient: "from-yellow-50 to-orange-50",
    },
    {
      title: "Fast Results",
      description: "Get your reports within 24-48 hours via email, SMS, or our online portal.",
      icon: "⚡",
      gradient: "from-blue-400 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
    },
    {
      title: "Expert Team",
      description: "Trained phlebotomists and qualified pathologists for accurate diagnostics.",
      icon: "👨‍⚕️",
      gradient: "from-green-400 to-emerald-500",
      bgGradient: "from-green-50 to-emerald-50",
    },
    {
      title: "Home Collection",
      description: "Free home sample collection across Hyderabad at your convenient time.",
      icon: "🏠",
      gradient: "from-purple-400 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50",
    },
    {
      title: "Affordable Prices",
      description: "Competitive pricing with special discounts on health packages.",
      icon: "💰",
      gradient: "from-amber-400 to-yellow-500",
      bgGradient: "from-amber-50 to-yellow-50",
    },
    {
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your queries and bookings.",
      icon: "📞",
      gradient: "from-indigo-400 to-blue-500",
      bgGradient: "from-indigo-50 to-blue-50",
    },
  ];

  return (
    <section id="why-choose-us" className="py-12 md:py-16 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 max-w-7xl">
        <div className="text-center mb-10 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
            Experience the<br />
            <span className="gradient-text">VMS Difference</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're committed to providing you with the best diagnostic experience with accuracy, 
            convenience, and care at every step.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group premium-card bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                {/* Icon */}
                <div className={`mb-4 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <span className="text-3xl">{feature.icon}</span>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-primary-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {feature.description}
                </p>
              </div>
              
              {/* Decorative corner */}
              <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl ${feature.gradient} opacity-0 group-hover:opacity-10 rounded-tl-full transition-opacity duration-300`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
