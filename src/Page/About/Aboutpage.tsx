"use client";
import Navbar from "@/src/components/Common/Navbar";
import Footer from "@/src/components/Common/Footer";
import {
  Building2,
  Users,
  Award,
  TrendingUp,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Mail,
  Target,
  Sparkles,
  Heart,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const About = () => {
  const stats = [
    {
      icon: Building2,
      title: "500+",
      subtitle: "Properties",
      description: "Carefully curated listings",
    },
    {
      icon: Users,
      title: "1,200+",
      subtitle: "Clients",
      description: "Satisfied homeowners",
    },
    {
      icon: Award,
      title: "50+",
      subtitle: "Agents",
      description: "Expert professionals",
    },
    {
      icon: TrendingUp,
      title: "$2.5B+",
      subtitle: "Value",
      description: "Properties managed",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "Integrity",
      description:
        "We believe in honest, transparent dealings with every client and partner. Trust is the foundation of every relationship we build.",
    },
    {
      icon: Sparkles,
      title: "Excellence",
      description:
        "We strive for excellence in every property we list and every service we provide. Quality is never compromised.",
    },
    {
      icon: Target,
      title: "Innovation",
      description:
        "We embrace technology to make property search and management easier than ever. We're always evolving to serve you better.",
    },
  ];

  const team = [
    {
      name: "Faysal Mridha",
      role: "CEO & Founder",
      image: "https://i.ibb.co.com/6cjxd4mG/Pictures.jpg",
      bio: "Visionary leader with 15+ years in real estate",
      socials: [
        { name: "LinkedIn", url: "#", icon: Linkedin },
        { name: "Twitter", url: "#", icon: Twitter },
        { name: "Email", url: "#", icon: Mail },
      ],
    },
    {
      name: "Michael Chen",
      role: "Director of Sales",
      image:
        "https://i.ibb.co.com/yFvsb29R/Men-s-Camp-Collar-Casualshort-Sleeve-Shirt-1-8dfdcc55-bb0e-4c10-8c84-ae9664709c98.png",
      bio: "Expert negotiator with exceptional market insights",
      socials: [
        { name: "LinkedIn", url: "#", icon: Linkedin },
        { name: "Instagram", url: "#", icon: Instagram },
        { name: "Email", url: "#", icon: Mail },
      ],
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Operations",
      image:
        "https://i.ibb.co.com/h1mZwVHz/Whats-App-Image-2025-09-05-at-10-24-44-AM.jpg",
      bio: "Streamlining processes for seamless transactions",
      socials: [
        { name: "LinkedIn", url: "#", icon: Linkedin },
        { name: "Facebook", url: "#", icon: Facebook },
        { name: "Email", url: "#", icon: Mail },
      ],
    },
  ];

  const milestones = [
    { year: "2009", title: "Founded", description: "Edison Group established" },
    { year: "2015", title: "Real Estate", description: "Entered property market" },
    { year: "2018", title: "500 Properties", description: "Major milestone reached" },
    { year: "2024", title: "Industry Leader", description: "Recognized excellence" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-br from-[#235C47] via-[#1a4a38] to-[#235C47] text-white overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white rounded-full translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-white/20 animate-fade-in-down">
                About Haven Estates
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold mb-6 animate-fade-in-up">
                Building Dreams,
                <span className="block mt-2 bg-gradient-to-r from-white via-[#F9F7F6] to-white/80 bg-clip-text text-transparent">
                  Creating Homes
                </span>
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
                Your trusted partner in finding the perfect property since 2010.
                We transform house hunting into a journey of discovery.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Content */}
                <div className="space-y-8">
                  <span className="inline-block px-4 py-1.5 bg-[#235C47]/10 text-[#235C47] rounded-full text-sm font-medium">
                    Our Mission
                  </span>
                  <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#235C47]">
                    Making Real Estate Simple & Accessible
                  </h2>
                  <p className="text-lg text-[#235C47]/80 leading-relaxed">
                    At Haven Estates, we{`'`}re committed to making real estate
                    simple, transparent, and accessible for everyone. We believe
                    that finding your dream property should be an exciting
                    journey, not a stressful process.
                  </p>
                  <ul className="space-y-4">
                    {[
                      "Premium property selection",
                      "Transparent pricing",
                      "Expert guidance at every step",
                      "Post-purchase support",
                    ].map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-3 text-[#235C47]/80"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#235C47] flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300 group"
                  >
                    Get in Touch
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="group p-6 bg-[#F9F7F6] rounded-2xl hover:bg-[#235C47] transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                    >
                      <div className="w-14 h-14 rounded-xl bg-[#235C47]/10 group-hover:bg-white/10 flex items-center justify-center mb-4 transition-colors">
                        <stat.icon className="w-7 h-7 text-[#235C47] group-hover:text-white transition-colors" />
                      </div>
                      <p className="text-3xl font-serif font-bold text-[#235C47] group-hover:text-white mb-1 transition-colors">
                        {stat.title}
                      </p>
                      <p className="text-sm font-semibold text-[#235C47]/70 group-hover:text-white/90 transition-colors">
                        {stat.subtitle}
                      </p>
                      <p className="text-sm text-[#235C47]/60 group-hover:text-white/70 mt-1 transition-colors">
                        {stat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20 bg-[#F9F7F6]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-[#235C47]/10 text-[#235C47] rounded-full text-sm font-medium mb-4">
                Our Journey
              </span>
              <h2 className="text-4xl font-serif font-bold text-[#235C47]">
                Milestones That Define Us
              </h2>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#235C47]/20 -translate-x-1/2 hidden md:block" />

                <div className="space-y-8 md:space-y-0">
                  {milestones.map((milestone, index) => (
                    <div
                      key={index}
                      className={`relative flex flex-col md:flex-row items-center gap-4 md:gap-8 ${
                        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                      }`}
                    >
                      {/* Content */}
                      <div
                        className={`flex-1 ${
                          index % 2 === 0 ? "md:text-right" : "md:text-left"
                        }`}
                      >
                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-[#235C47]/10 hover:shadow-xl transition-shadow">
                          <p className="text-sm font-semibold text-[#235C47]/60 mb-1">
                            {milestone.year}
                          </p>
                          <h3 className="text-xl font-serif font-bold text-[#235C47] mb-2">
                            {milestone.title}
                          </h3>
                          <p className="text-[#235C47]/70">
                            {milestone.description}
                          </p>
                        </div>
                      </div>

                      {/* Dot */}
                      <div className="relative z-10 w-4 h-4 rounded-full bg-[#235C47] border-4 border-[#F9F7F6] hidden md:block" />

                      {/* Spacer */}
                      <div className="flex-1 hidden md:block" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-[#235C47]/10 text-[#235C47] rounded-full text-sm font-medium mb-4">
                Core Values
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#235C47] mb-4">
                What We Stand For
              </h2>
              <p className="text-xl text-[#235C47]/70 max-w-2xl mx-auto">
                Our values guide every decision we make and every relationship
                we build
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="group relative bg-[#F9F7F6] p-8 rounded-2xl hover:bg-[#235C47] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden"
                >
                  {/* Background Decoration */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#235C47]/5 group-hover:bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2 transition-colors" />

                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-[#235C47]/10 group-hover:bg-white/10 flex items-center justify-center mb-6 transition-colors">
                      <value.icon className="w-8 h-8 text-[#235C47] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-[#235C47] group-hover:text-white mb-4 transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-[#235C47]/70 group-hover:text-white/80 leading-relaxed transition-colors">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 bg-[#F9F7F6]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-[#235C47]/10 text-[#235C47] rounded-full text-sm font-medium mb-4">
                Our Team
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#235C47] mb-4">
                Meet the Experts
              </h2>
              <p className="text-xl text-[#235C47]/70 max-w-2xl mx-auto">
                Dedicated professionals committed to helping you find your
                perfect property
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      width={400}
                      height={500}
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#235C47] via-[#235C47]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Social Links */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <div className="flex justify-center gap-3">
                        {member.socials.map((social, idx) => (
                          <a
                            key={idx}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-[#235C47] transition-all duration-300"
                            aria-label={`${member.name} on ${social.name}`}
                          >
                            <social.icon className="w-5 h-5" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-serif font-bold text-[#235C47] mb-1">
                      {member.name}
                    </h3>
                    <p className="text-[#235C47]/60 font-medium mb-2">
                      {member.role}
                    </p>
                    <p className="text-sm text-[#235C47]/50">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-[#235C47] via-[#1a4a38] to-[#235C47] text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-6">
                Ready to Find Your Dream Property?
              </h2>
              <p className="text-xl text-white/80 mb-8">
                Let us help you discover the perfect home. Our team is ready to
                guide you through every step.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/listings"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#235C47] rounded-xl font-semibold hover:bg-[#F9F7F6] transition-all duration-300 group"
                >
                  Browse Properties
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white border border-white/30 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
