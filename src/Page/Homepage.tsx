"use client";
import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/src/components/Common/Navbar";
import Footer from "@/src/components/Common/Footer";
import PropertyCard from "@/src/components/Property/PropertyCard";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
  Search,
  Home,
  Building2,
  TreePine,
  Crown,
  X,
  Play,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
  Users,
  Award,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { Property } from "@/src/utils/properties";
import Link from "next/link";
import { useGetFeaturedPropertiesQuery } from "../redux/features/Admin/Properties/propertiesApi";
import aboutImage from "@/assets/about_image.jpg";
import testimonial1 from "@/assets/testimonial_1.jpg";
import testimonial2 from "@/assets/testimonial_2.jpg";
import testimonial3 from "@/assets/testimonial_3.jpg";
import testimonial4 from "@/assets/testimonial_4.jpg";
import ctaImage from "@/assets/cta.jpg";
import Image from "next/image";

// Move static data outside component to prevent recreation on each render
const TESTIMONIALS = [
  {
    image: testimonial1,
    quote:
      "Haven Estates made my dream of owning a home come true. Their team was professional, responsive, and made the entire process seamless. I couldn't be happier with my new property!",
    name: "Sarah Johnson",
    role: "Homeowner",
    rating: 5,
  },
  {
    image: testimonial2,
    quote:
      "As an investor, I appreciate the transparency and detailed information provided by Haven Estates. Their properties have consistently delivered strong returns.",
    name: "Michael Chen",
    role: "Real Estate Investor",
    rating: 5,
  },
  {
    image: testimonial3,
    quote:
      "The customer service at Haven Estates is exceptional. They went above and beyond to ensure I found the perfect property that met all my requirements.",
    name: "David Williams",
    role: "Property Owner",
    rating: 5,
  },
  {
    image: testimonial4,
    quote:
      "From the initial consultation to the final paperwork, Haven Estates provided a stress-free experience. I highly recommend their services to anyone looking for quality properties.",
    name: "Emma Thompson",
    role: "New Homeowner",
    rating: 5,
  },
] as const;

const STATS = [
  {
    number: "500+",
    label: "Properties Listed",
    icon: Building2,
  },
  { number: "1,200+", label: "Happy Clients", icon: Users },
  { number: "50+", label: "Expert Agents", icon: Award },
  {
    number: "$2.5B+",
    label: "Property Value",
    icon: TrendingUp,
  },
] as const;

const CATEGORIES = [
  {
    icon: Home,
    label: "House",
    type: "house",
    description: "Family homes",
  },
  {
    icon: Building2,
    label: "Condo",
    type: "condo",
    description: "Modern living",
  },
  {
    icon: TreePine,
    label: "Land",
    type: "land",
    description: "Build your dream",
  },
  {
    icon: Crown,
    label: "Apartment",
    type: "apartment",
    description: "Urban lifestyle",
  },
] as const;

const Homepage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || "",
  );
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentVideoSrc, setCurrentVideoSrc] = useState("");
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const { data: featuredPropertiesData } = useGetFeaturedPropertiesQuery({});

  const openVideoModal = useCallback((videoSrc: string) => {
    setCurrentVideoSrc(videoSrc);
    setIsVideoModalOpen(true);
  }, []);

  const closeVideoModal = useCallback(() => {
    setIsVideoModalOpen(false);
    setCurrentVideoSrc("");
  }, []);

  const nextTestimonial = useCallback(() => {
    setCurrentTestimonialIndex((prevIndex) =>
      prevIndex === TESTIMONIALS.length - 1 ? 0 : prevIndex + 1,
    );
  }, []);

  const prevTestimonial = useCallback(() => {
    setCurrentTestimonialIndex((prevIndex) =>
      prevIndex === 0 ? TESTIMONIALS.length - 1 : prevIndex - 1,
    );
  }, []);

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, [nextTestimonial]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    if (searchQuery) {
      params.set("search", searchQuery);
    } else {
      params.delete("search");
    }

    const queryString = params.toString();
    const newUrl = queryString ? `/?${queryString}` : "/";
    router.push(newUrl, { scroll: false });
  }, [searchQuery, router, searchParams]);

  const handleSearch = useCallback(() => {
    if (searchQuery.trim()) {
      router.push(`/listings?search=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push("/listings");
    }
  }, [searchQuery, router]);

  const handleCategoryClick = useCallback(
    (type: string) => {
      setActiveCategory(type);
      router.push(`/listings?type=${type}`);
    },
    [router],
  );

  const handleSearchInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(e.target.value);
    },
    [],
  );

  const handleSearchKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") {
        handleSearch();
      }
    },
    [handleSearch],
  );

  const handleTestimonialIndicatorClick = useCallback((index: number) => {
    setCurrentTestimonialIndex(index);
  }, []);

  const handleModalBackdropClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105"
          >
            <source src="/bg_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#235C47]/80 via-[#235C47]/50 to-[#235C47]/70" />
          {/* Pattern Overlay */}
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.4%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            {/* Badge */}
            <div className="animate-fade-in-down">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-sm font-medium border border-white/20">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Over 500+ Premium Properties Available
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold text-white leading-tight animate-fade-in-up">
              Find Your
              <span className="block mt-2 bg-gradient-to-r from-white via-[#F9F7F6] to-white/80 bg-clip-text text-transparent">
                Dream Property
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
              Discover exceptional homes and investment opportunities in the
              most sought-after locations worldwide
            </p>

            {/* Search Bar */}
            <div className="max-w-3xl mx-auto animate-fade-in-up animation-delay-300">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-white/30 to-white/10 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative flex gap-2 bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-2xl border border-white/30">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#235C47]/60" />
                    <Input
                      type="text"
                      placeholder="Search by location, property type, or keyword..."
                      className="pl-12 h-14 border-0 focus-visible:ring-0 text-base text-[#235C47] bg-transparent placeholder:text-[#235C47]/50"
                      value={searchQuery}
                      onChange={handleSearchInputChange}
                      onKeyDown={handleSearchKeyDown}
                    />
                  </div>
                  <Button
                    size="lg"
                    className="h-14 px-8 bg-gradient-to-r from-[#235C47] to-[#1a4a38] hover:from-[#1a4a38] hover:to-[#235C47] text-white rounded-xl shadow-lg transition-all duration-300 hover:shadow-[#235C47]/30"
                    onClick={handleSearch}
                  >
                    <Search className="w-5 h-5 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </div>

            {/* Category Buttons */}
            <div className="flex flex-wrap justify-center gap-4 pt-6 animate-fade-in-up animation-delay-400">
              {CATEGORIES.map((category) => (
                <button
                  key={category.type}
                  onClick={() => handleCategoryClick(category.type)}
                  className={`group relative overflow-hidden px-6 py-4 rounded-2xl transition-all duration-500 ${
                    activeCategory === category.type
                      ? "bg-white text-[#235C47] shadow-xl scale-105"
                      : "bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                        activeCategory === category.type
                          ? "bg-[#235C47]/10"
                          : "bg-white/10 group-hover:bg-white/20"
                      }`}
                    >
                      <category.icon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold">{category.label}</p>
                      <p
                        className={`text-xs ${
                          activeCategory === category.type
                            ? "text-[#235C47]/70"
                            : "text-white/70"
                        }`}
                      >
                        {category.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Scroll Indicator */}
            <div className="absolute -bottom-[60px] left-1/2 -translate-x-1/2 animate-bounce">
              <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
                <div className="w-1.5 h-3 bg-white rounded-full animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-gradient-to-b from-white to-[#F9F7F6]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#235C47]/10 text-[#235C47] rounded-full text-sm font-medium mb-4 animate-fade-in">
              Featured Listings
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mb-6 text-[#235C47] animate-fade-in-up">
              Discover Premium Properties
            </h2>
            <p className="text-xl text-[#235C47]/70 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Handpicked selection of our finest properties, carefully curated
              for discerning buyers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredPropertiesData?.data?.map(
              (property: Property, index: number) => (
                <div
                  key={property._id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <PropertyCard property={property} />
                </div>
              ),
            )}
          </div>

          <div className="text-center animate-fade-in-up">
            <Button
              size="lg"
              asChild
              className="group px-8 py-6 bg-gradient-to-r from-[#235C47] to-[#1a4a38] hover:from-[#1a4a38] hover:to-[#235C47] text-white shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300"
            >
              <Link href="/listings" className="flex items-center gap-2">
                View All Properties
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-24 bg-[#F9F7F6] overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div className="space-y-8 animate-fade-in-left">
              <span className="inline-block px-4 py-1.5 bg-[#235C47]/10 text-[#235C47] rounded-full text-sm font-medium">
                About Us
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#235C47] leading-tight">
                Redefining Your Standard of Living
              </h2>
              <div className="space-y-4">
                <p className="text-lg text-[#235C47]/80 leading-relaxed">
                  Edison Group was founded in 2009 with the aim to enhance
                  aspects of life for people by providing powerful brands,
                  reliable products and a wide range of services. It ventured
                  into the real estate sector in 2015 with its {`"`}dream team
                  {`"`} dedicated to merge value and innovation in the evolving
                  real estate sector of Bangladesh.
                </p>
                <p className="text-lg text-[#235C47]/80 leading-relaxed">
                  Through considerable focus on design, structural dimension,
                  and feasibility in the sense of space and resource
                  conservation; as well as environmental soundness; we deliver
                  you optimum support in residential and commercial
                  accommodation.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300 group"
              >
                Learn More About Us
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Video Section */}
            <div className="relative animate-fade-in-right">
              <div className="relative group">
                {/* Decorative Elements */}
                <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-[#235C47]/20 rounded-2xl" />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#235C47]/10 rounded-2xl" />

                {/* Video Thumbnail */}
                <div
                  className="relative cursor-pointer overflow-hidden rounded-2xl shadow-2xl"
                  onClick={() =>
                    openVideoModal("https://www.youtube.com/embed/BU_s5NhMLvc")
                  }
                >
                  <Image
                    width={600}
                    height={400}
                    src={aboutImage}
                    alt="About Haven Estates"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#235C47]/60 via-transparent to-transparent" />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-white/30 rounded-full animate-ping" />
                      <div className="relative w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                        <Play className="w-8 h-8 text-[#235C47] ml-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-[#235C47] via-[#1a4a38] to-[#235C47] text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, index) => (
              <div
                key={index}
                className="text-center group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm mb-4 group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300">
                  <stat.icon className="w-8 h-8" />
                </div>
                <p className="text-4xl sm:text-5xl font-serif font-bold mb-2 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                  {stat.number}
                </p>
                <p className="text-white/70 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#235C47]/10 text-[#235C47] rounded-full text-sm font-medium mb-4">
              Testimonials
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-4 text-[#235C47]">
              What Our Clients Say
            </h2>
            <p className="text-xl text-[#235C47]/70">
              Trusted by thousands of happy customers worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Video Testimonial */}
            <div className="relative group animate-fade-in-left">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#235C47]/20 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div
                className="relative cursor-pointer overflow-hidden rounded-2xl shadow-2xl"
                onClick={() =>
                  openVideoModal("https://www.youtube.com/embed/8Io_q6Bgijg")
                }
              >
                <Image
                  width={500}
                  height={400}
                  src={TESTIMONIALS[currentTestimonialIndex].image}
                  alt={`Customer ${TESTIMONIALS[currentTestimonialIndex].name}`}
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#235C47]/80 via-transparent to-transparent" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:bg-white">
                    <Play className="w-7 h-7 text-[#235C47] ml-1" />
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="relative animate-fade-in-right">
              <Quote className="absolute -top-4 -left-4 w-16 h-16 text-[#235C47]/10" />

              <div className="bg-[#F9F7F6] p-8 md:p-10 rounded-2xl shadow-lg relative">
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(TESTIMONIALS[currentTestimonialIndex].rating)].map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ),
                  )}
                </div>

                {/* Quote */}
                <p className="text-lg md:text-xl text-[#235C47]/80 italic leading-relaxed mb-8">
                  {`"`}
                  {TESTIMONIALS[currentTestimonialIndex].quote}
                  {`"`}
                </p>

                {/* Author */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-serif font-bold text-xl text-[#235C47]">
                      {TESTIMONIALS[currentTestimonialIndex].name}
                    </p>
                    <p className="text-[#235C47]/60">
                      {TESTIMONIALS[currentTestimonialIndex].role}
                    </p>
                  </div>

                  {/* Navigation */}
                  <div className="flex gap-2">
                    <button
                      onClick={prevTestimonial}
                      className="w-10 h-10 rounded-full border-2 border-[#235C47]/20 flex items-center justify-center text-[#235C47] hover:bg-[#235C47] hover:text-white hover:border-[#235C47] transition-all duration-300"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextTestimonial}
                      className="w-10 h-10 rounded-full border-2 border-[#235C47]/20 flex items-center justify-center text-[#235C47] hover:bg-[#235C47] hover:text-white hover:border-[#235C47] transition-all duration-300"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Indicators */}
                <div className="flex justify-center gap-2 mt-6">
                  {TESTIMONIALS.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => handleTestimonialIndicatorClick(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentTestimonialIndex
                          ? "w-8 bg-[#235C47]"
                          : "w-2 bg-[#235C47]/30 hover:bg-[#235C47]/50"
                      }`}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#F9F7F6]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative max-w-5xl mx-auto">
            {/* Decorative Elements */}
            <div className="absolute -top-8 -left-8 w-40 h-40 bg-[#235C47]/5 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -right-8 w-56 h-56 bg-[#235C47]/5 rounded-full blur-2xl" />

            <div className="relative text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-[#235C47]/10 text-[#235C47] rounded-full text-sm font-medium mb-4">
                Virtual Tour
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-6 text-[#235C47]">
                Experience Our Premium Properties
              </h2>
              <p className="text-xl text-[#235C47]/70 max-w-3xl mx-auto">
                Watch our latest property showcase to see what makes Haven
                Estates the premier choice for luxury living
              </p>
            </div>

            <div
              className="relative cursor-pointer group"
              onClick={() =>
                openVideoModal("https://www.youtube.com/embed/qTQF9q21kOw")
              }
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-[#235C47]/20 via-[#235C47]/10 to-[#235C47]/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  width={1000}
                  height={500}
                  src={ctaImage}
                  alt="Haven Estates Property Showcase"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#235C47]/70 via-[#235C47]/20 to-transparent" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-white/30 rounded-full animate-ping" />
                    <div className="relative w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110">
                      <Play className="w-10 h-10 text-[#235C47] ml-1" />
                    </div>
                  </div>
                </div>

                {/* Bottom Text */}
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-white text-xl font-semibold">
                    Take a Virtual Tour
                  </p>
                  <p className="text-white/70">
                    Explore our properties from the comfort of your home
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={closeVideoModal}
        >
          <div
            className="relative w-full max-w-5xl bg-[#235C47] rounded-2xl overflow-hidden shadow-2xl animate-scale-in"
            onClick={handleModalBackdropClick}
          >
            <button
              onClick={closeVideoModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative pb-[56.25%] h-0">
              <iframe
                src={currentVideoSrc}
                title="Video Player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Homepage;
