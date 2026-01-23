"use client";

import React from "react";
import Link from "next/link";
import { Home, Building2, Shield, Star, ChevronRight } from "lucide-react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen bg-[#F9F7F6]">
      {/* Left Side - Decorative Panel (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-[#235C47] via-[#1a4a38] to-[#0f2e23]">
        {/* Animated background patterns */}
        <div className="absolute inset-0">
          {/* Gradient orbs */}
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white/3 rounded-full blur-2xl animate-pulse" style={{ animationDelay: "2s" }} />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '60px 60px'
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/20 transition-all duration-300">
              <Home className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-serif font-bold text-white">Haven Estate</span>
          </Link>

          {/* Main content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl xl:text-5xl font-serif font-bold text-white leading-tight">
                Find Your Perfect
                <span className="block text-white/80">Dream Home</span>
              </h1>
              <p className="text-lg text-white/60 max-w-md">
                Join thousands of happy homeowners who found their perfect property through Haven Estate.
              </p>
            </div>

            {/* Features list */}
            <div className="space-y-4">
              {[
                { icon: Building2, text: "Access exclusive property listings" },
                { icon: Shield, text: "Secure and trusted transactions" },
                { icon: Star, text: "Premium customer support" },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 text-white/80 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all duration-300">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom testimonial */}
          <div className="space-y-4">
            <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <p className="text-white/80 text-sm italic leading-relaxed">
                &ldquo;Haven Estate made finding our dream home so easy. The process was smooth and the team was incredibly helpful throughout.&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-semibold">
                  JD
                </div>
                <div>
                  <p className="text-white font-medium text-sm">John & Diana</p>
                  <p className="text-white/50 text-xs">Happy Homeowners</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8">
              {[
                { value: "10K+", label: "Properties" },
                { value: "5K+", label: "Happy Clients" },
                { value: "99%", label: "Satisfaction" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-white/50">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="flex-1 flex flex-col">
        {/* Mobile header */}
        <div className="lg:hidden p-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#235C47] flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-serif font-bold text-[#235C47]">Haven Estate</span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1 text-sm text-[#235C47]/70 hover:text-[#235C47] transition-colors"
          >
            Back to Home
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Form container */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md">
            {/* Card wrapper with animation */}
            <div className="bg-white rounded-2xl shadow-xl shadow-[#235C47]/5 p-8 lg:p-10 border border-[#235C47]/5 animate-[fadeInUp_0.6s_ease-out]">
              {children}
            </div>

            {/* Bottom links - Desktop only */}
            <div className="hidden lg:flex items-center justify-center gap-6 mt-8 text-sm text-[#235C47]/60">
              <Link href="/" className="hover:text-[#235C47] transition-colors">
                Home
              </Link>
              <span className="w-1 h-1 rounded-full bg-[#235C47]/30" />
              <Link href="/properties" className="hover:text-[#235C47] transition-colors">
                Properties
              </Link>
              <span className="w-1 h-1 rounded-full bg-[#235C47]/30" />
              <Link href="/contact" className="hover:text-[#235C47] transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 text-center text-xs text-[#235C47]/50">
          <p>&copy; {new Date().getFullYear()} Haven Estate. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
