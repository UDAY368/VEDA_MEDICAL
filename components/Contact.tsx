"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      // Create mailto link with form data
      const emailSubject = 'Booking Query';
      const emailBody = `
New Booking Query from Vedha Medical Services Website

Contact Details:
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}

Message/Test Requirements:
${formData.message}

---
This email was sent from the Vedha Medical Services contact form.
      `.trim();

      const mailtoLink = `mailto:vedhamedicalserviceshyd1@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      
      // Open email client with pre-filled email
      window.location.href = mailtoLink;
      
      setSubmitStatus({ 
        type: 'success', 
        message: 'Your email client is opening. Please click send to complete your booking query.' 
      });
      
      // Reset form after a short delay
      setTimeout(() => {
        setFormData({ name: "", phone: "", email: "", message: "" });
      }, 2000);
    } catch (error: any) {
      console.error('Error:', error);
      setSubmitStatus({ 
        type: 'error', 
        message: 'Failed to open email client. Please email us directly at vedhamedicalserviceshyd1@gmail.com' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      title: "Visit Us",
      icon: "📍",
      content: (
        <>
          1-1-30/60/45P/7<br />
          Yellareddy guda, Kapra<br />
          Hyderabad-500062.
        </>
      ),
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Call Us",
      icon: "📞",
      content: (
        <>
          <a href="tel:+917416060022" className="hover:text-primary-600 transition block">
            +91 74160 60022
          </a>
          <a href="tel:+919908930005" className="hover:text-primary-600 transition block">
            +91 99089 30005
          </a>
        </>
      ),
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "Email Us",
      icon: "✉️",
      content: (
        <a
          href="mailto:vedhamedicalserviceshyd1@gmail.com"
          className="hover:text-primary-600 transition"
        >
          vedhamedicalserviceshyd1@gmail.com
        </a>
      ),
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "Working Hours",
      icon: "🕐",
      content: (
        <>
          Mon - Sat: 7:00 AM - 8:00 PM<br />
          Sunday: 7:30 AM - 12:00 PM
        </>
      ),
      gradient: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section id="contact" className="py-12 md:py-16 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 max-w-7xl">
        <div className="text-center mb-10 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
            Book Your<br />
            <span className="gradient-text">Sample Collection</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to get tested? Fill out the form below or contact us directly. 
            We'll arrange a convenient time for sample collection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto mb-8">
          {/* Contact Form */}
          <div className="premium-card bg-white p-6 md:p-8 rounded-3xl shadow-2xl border border-gray-100">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800 flex items-center gap-3">
              <span className="text-3xl">📝</span>
              Request a Callback
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="+91 12345 67890"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                  Message / Tests Required *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                  placeholder="Tell us about the tests you need..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-green-600 to-primary-600 text-white px-6 py-3 rounded-xl font-bold text-base hover:from-green-700 hover:to-primary-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? 'Opening Email...' : 'Send Message'}
              </button>
              {submitStatus.type && (
                <div className={`p-4 rounded-xl ${
                  submitStatus.type === 'success' 
                    ? 'bg-green-50 text-green-800 border border-green-200' 
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                  <p className="text-sm font-medium">{submitStatus.message}</p>
                </div>
              )}
            </form>
          </div>

          {/* Contact Information & Map */}
          <div className="space-y-4">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="premium-card bg-white p-5 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all group"
              >
                <h3 className="text-lg font-bold mb-3 text-gray-800 flex items-center gap-3">
                  <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${info.gradient} text-white text-lg shadow-lg group-hover:scale-110 transition-transform`}>
                    {info.icon}
                  </span>
                  {info.title}
                </h3>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base">{info.content}</p>
              </div>
            ))}

            {/* Google Maps */}
            <div className="premium-card bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="p-5 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 text-white text-lg shadow-lg">
                    🗺️
                  </span>
                  Our Location
                </h3>
              </div>
              <div className="h-56 md:h-64 w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5!2d78.5!3d17.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI3JzAwLjAiTiA3OMKwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin&q=Yellareddy+guda,+Kapra,+Hyderabad"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full rounded-b-2xl"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
