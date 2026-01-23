"use client";
import {
  Home,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Linkedin,
  ArrowRight,
  Send,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/listings", label: "Properties" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-conditions", label: "Terms & Conditions" },
  ];

  const propertyTypes = [
    { href: "/listings?type=house", label: "Houses" },
    { href: "/listings?type=apartment", label: "Apartments" },
    { href: "/listings?type=condo", label: "Condos" },
    { href: "/listings?type=land", label: "Land" },
    { href: "/listings?status=sale", label: "For Sale" },
    { href: "/listings?status=rent", label: "For Rent" },
  ];

  const socialLinks = [
    { href: "https://www.facebook.com/faysaldev", icon: Facebook, label: "Facebook" },
    { href: "https://linkedin.com/in/faysaldev", icon: Linkedin, label: "LinkedIn" },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#235C47] to-[#1a4a38] text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

      {/* Newsletter Section */}
      <div className="relative border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-serif font-bold mb-2">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-white/70">
                Get the latest property listings and market updates
              </p>
            </div>
            <div className="w-full md:w-auto">
              <div className="flex gap-2">
                <div className="relative flex-1 md:w-72">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#235C47]" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white text-[#235C47] placeholder:text-[#235C47]/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300"
                  />
                </div>
                <button className="px-6 py-3.5 bg-white text-[#235C47] rounded-xl font-semibold hover:bg-[#F9F7F6] transition-all duration-300 flex items-center gap-2 group shadow-lg hover:shadow-white/20">
                  <span className="hidden sm:inline">Subscribe</span>
                  <Send className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg">
                <Home className="w-7 h-7 text-[#235C47]" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold tracking-tight">
                  Haven
                </span>
                <span className="text-xs font-medium text-white/70 -mt-1 tracking-widest uppercase">
                  Estates
                </span>
              </div>
            </Link>
            <p className="text-white/70 leading-relaxed">
              Your trusted partner in finding the perfect property. Excellence
              in real estate since 2010. We help you discover homes that match
              your dreams.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white hover:text-[#235C47] flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-white/50 rounded-full" />
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-white/70 hover:text-white transition-all duration-300"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-6 relative inline-block">
              Property Types
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-white/50 rounded-full" />
            </h3>
            <ul className="space-y-3">
              {propertyTypes.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-white/70 hover:text-white transition-all duration-300"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-white/50 rounded-full" />
            </h3>
            <ul className="space-y-4">
              <li className="group">
                <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-[#235C47] transition-all duration-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1">Address</p>
                    <p className="text-white/90">
                      123 Estate Avenue, Property District, NY 10001
                    </p>
                  </div>
                </div>
              </li>
              <li className="group">
                <a
                  href="tel:+8801646177169"
                  className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-[#235C47] transition-all duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1">Phone</p>
                    <p className="text-white/90">+880 1646-177169</p>
                  </div>
                </a>
              </li>
              <li className="group">
                <a
                  href="mailto:faysalworkspace@gmail.com"
                  className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-[#235C47] transition-all duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1">Email</p>
                    <p className="text-white/90">faysalworkspace@gmail.com</p>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-white/60 text-sm">
              &copy; {new Date().getFullYear()} Haven Estates. All rights
              reserved.
            </p>
            <p className="text-white/60 text-sm">
              Crafted with passion by{" "}
              <a
                href="https://linkedin.com/in/faysaldev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline transition-colors"
              >
                Faysal Mridha
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
