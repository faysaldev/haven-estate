"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/src/components/Common/Navbar";
import Footer from "@/src/components/Common/Footer";
import { Button } from "@/src/components/ui/button";
import {
  ArrowLeft,
  Share2,
  Heart,
  Printer,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { PropertyImageGallery } from "@/src/components/property-details/PropertyImageGallery";
import { PropertyHeader } from "@/src/components/property-details/PropertyHeader";
import { PropertyStats } from "@/src/components/property-details/PropertyStats";
import { PropertyDescription } from "@/src/components/property-details/PropertyDescription";
import { PropertyFeatures } from "@/src/components/property-details/PropertyFeatures";
import { PropertyAgentCard } from "@/src/components/property-details/PropertyAgentCard";
import { useGetSinglePropertiesQuery } from "@/src/redux/features/Admin/Properties/propertiesApi";

const PropertyDetail = () => {
  const params = useParams();
  const propertyId = params.id as string;

  const {
    data: propertyData,
    isLoading,
    isError,
  } = useGetSinglePropertiesQuery(propertyId);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center pt-32 bg-[#F9F7F6]">
          <div className="text-center animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-[#235C47]/10 flex items-center justify-center">
              <Loader2 className="w-10 h-10 text-[#235C47] animate-spin" />
            </div>
            <h1 className="text-2xl font-serif font-bold text-[#235C47] mb-2">
              Loading Property...
            </h1>
            <p className="text-[#235C47]/60">
              Please wait while we fetch the details
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (isError || !propertyData) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center pt-32 bg-[#F9F7F6]">
          <div className="text-center animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-10 h-10 text-red-500" />
            </div>
            <h1 className="text-2xl font-serif font-bold text-[#235C47] mb-2">
              Property Not Found
            </h1>
            <p className="text-[#235C47]/60 mb-6">
              The property you{`'`}re looking for doesn{`'`}t exist or has been
              removed.
            </p>
            <Button
              asChild
              className="bg-gradient-to-r from-[#235C47] to-[#1a4a38] hover:from-[#1a4a38] hover:to-[#235C47] text-white shadow-lg"
            >
              <Link href="/listings">Back to Listings</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const processedProperty = {
    ...propertyData,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20 bg-[#F9F7F6]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Navigation */}
          <div className="flex items-center justify-between mb-8 animate-fade-in-down">
            <Button
              variant="outline"
              asChild
              className="group border-[#235C47]/20 text-[#235C47] hover:bg-[#235C47] hover:text-white hover:border-[#235C47] rounded-xl transition-all duration-300"
            >
              <Link href="/listings" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                Back to Listings
              </Link>
            </Button>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="w-10 h-10 rounded-xl border-[#235C47]/20 text-[#235C47] hover:bg-[#235C47] hover:text-white hover:border-[#235C47] transition-all duration-300"
                aria-label="Share property"
              >
                <Share2 className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="w-10 h-10 rounded-xl border-[#235C47]/20 text-[#235C47] hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-300"
                aria-label="Add to favorites"
              >
                <Heart className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="w-10 h-10 rounded-xl border-[#235C47]/20 text-[#235C47] hover:bg-[#235C47] hover:text-white hover:border-[#235C47] transition-all duration-300"
                aria-label="Print property details"
              >
                <Printer className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="mb-12 animate-fade-in-up">
            <PropertyImageGallery property={processedProperty} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#235C47]/10 animate-fade-in-up animation-delay-100">
                <PropertyHeader property={processedProperty} />
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#235C47]/10 animate-fade-in-up animation-delay-200">
                <PropertyStats property={processedProperty} />
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#235C47]/10 animate-fade-in-up animation-delay-300">
                <PropertyDescription property={processedProperty} />
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#235C47]/10 animate-fade-in-up animation-delay-400">
                <PropertyFeatures property={processedProperty} />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6 animate-fade-in-right animation-delay-200">
              <PropertyAgentCard property={processedProperty} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PropertyDetail;
