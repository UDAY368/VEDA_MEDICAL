"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white py-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-white to-primary-200 bg-clip-text text-transparent">
              Vedha Medical Services
            </h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Authorized sample collection center of Dr. Lal PathLabs, providing 
              trusted diagnostic services in Hyderabad.
            </p>
            <p className="text-gray-400">
              Kapra, Hyderabad-500062
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#home" className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#why-choose-us" className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block">
                  Why Choose us
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Our services</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block">
                  Blood Tests
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block">
                  Full Body Checkup
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block">
                  Diabetes Screening
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block">
                  Cardiac Profile
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block">
                  Home Collection
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+917416060022"
                  className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block"
                >
                  +91 74160 60022
                </a>
              </li>
              <li>
                <a
                  href="tel:+919908930005"
                  className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block"
                >
                  +91 99089 30005
                </a>
              </li>
              <li>
                <a
                  href="mailto:vedhamedicalservices@gmail.com"
                  className="text-gray-400 hover:text-white transition-all hover:translate-x-2 inline-block break-all"
                >
                  vedhamedicalservices@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 mb-2">
            © 2026 Vedha Medical Services. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Authorized Sample Collection Center of Dr. Lal PathLabs
          </p>
        </div>
      </div>
    </footer>
  );
}
