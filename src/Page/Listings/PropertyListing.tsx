"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/src/components/Common/Navbar";
import Footer from "@/src/components/Common/Footer";
import PropertyCard from "@/src/components/Property/PropertyCard";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { Slider } from "@/src/components/ui/slider";
import { Property } from "@/src/utils/properties";
import {
  Search,
  SlidersHorizontal,
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight,
  X,
  Home,
  Building2,
  TreePine,
  Crown,
  RefreshCw,
} from "lucide-react";
import { useGetPropertiesQuery } from "@/src/redux/features/Admin/Properties/propertiesApi";

const Listings = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit] = useState(9);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || ""
  );
  const [propertyType, setPropertyType] = useState(
    searchParams.get("type") || "all"
  );
  const [propertyStatus, setPropertyStatus] = useState(
    searchParams.get("status") || "all"
  );
  const [priceRange, setPriceRange] = useState([0, 5000000]);

  const {
    data: propertiesData,
    isLoading,
    isError,
  } = useGetPropertiesQuery({
    page,
    limit,
    search: searchQuery || undefined,
    type: propertyType !== "all" ? propertyType : undefined,
    status: propertyStatus !== "all" ? propertyStatus : undefined,
    minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
    maxPrice: priceRange[1] < 5000000 ? priceRange[1] : undefined,
  });

  const apiProperties = propertiesData?.data || [];

  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("search", searchQuery);
    if (propertyType !== "all") params.set("type", propertyType);
    if (propertyStatus !== "all") params.set("status", propertyStatus);

    const queryString = params.toString();
    const newUrl = queryString ? `/listings?${queryString}` : "/listings";
    router.push(newUrl, { scroll: false });
  }, [searchQuery, propertyType, propertyStatus, router]);

  const resetFilters = () => {
    setSearchQuery("");
    setPropertyType("all");
    setPropertyStatus("all");
    setPriceRange([0, 5000000]);
    setPage(1);
  };

  const propertyTypes = [
    { value: "all", label: "All Types", icon: Grid3X3 },
    { value: "house", label: "House", icon: Home },
    { value: "condo", label: "Condo", icon: Building2 },
    { value: "apartment", label: "Apartment", icon: Crown },
    { value: "land", label: "Land", icon: TreePine },
  ];

  const getPageNumbers = () => {
    const totalPages = propertiesData?.pagination?.totalPages || 1;
    const delta = 2;

    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages: number[] = [];
    pages.push(1);

    if (page - delta > 2) {
      pages.push(-1);
    }

    for (
      let i = Math.max(2, page - delta);
      i <= Math.min(totalPages - 1, page + delta);
      i++
    ) {
      pages.push(i);
    }

    if (page + delta < totalPages - 1) {
      pages.push(-1);
    }

    if (pages[pages.length - 1] !== totalPages) {
      pages.push(totalPages);
    }

    return pages;
  };

  const hasActiveFilters =
    searchQuery ||
    propertyType !== "all" ||
    propertyStatus !== "all" ||
    priceRange[0] > 0 ||
    priceRange[1] < 5000000;

  const filterSidebar = (
    <div className="space-y-6">
      {/* Search */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold text-[#235C47]">Search</Label>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#235C47]/50" />
          <Input
            placeholder="Location or keyword..."
            className="pl-11 h-12 border-[#235C47]/20 focus:border-[#235C47] focus:ring-[#235C47]/20 rounded-xl bg-white"
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setPage(1);
              }
            }}
          />
        </div>
      </div>

      {/* Property Type */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold text-[#235C47]">
          Property Type
        </Label>
        <div className="grid grid-cols-2 gap-2">
          {propertyTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => {
                setPropertyType(type.value);
                setPage(1);
              }}
              className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all duration-300 ${
                propertyType === type.value
                  ? "border-[#235C47] bg-[#235C47]/10 text-[#235C47]"
                  : "border-[#235C47]/10 hover:border-[#235C47]/30 text-[#235C47]/70"
              }`}
            >
              <type.icon className="w-4 h-4" />
              <span className="text-sm font-medium">{type.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Property Status */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold text-[#235C47]">Status</Label>
        <Select value={propertyStatus} onValueChange={(val) => {
          setPropertyStatus(val);
          setPage(1);
        }}>
          <SelectTrigger className="h-12 border-[#235C47]/20 rounded-xl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="sale">For Sale</SelectItem>
            <SelectItem value="rent">For Rent</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <Label className="text-sm font-semibold text-[#235C47]">
          Price Range
        </Label>
        <div className="px-2">
          <Slider
            min={0}
            max={5000000}
            step={100000}
            value={priceRange}
            onValueChange={(val) => {
              setPriceRange(val);
              setPage(1);
            }}
            className="w-full"
          />
        </div>
        <div className="flex items-center justify-between">
          <div className="px-3 py-2 bg-[#F9F7F6] rounded-lg">
            <span className="text-sm font-medium text-[#235C47]">
              ${(priceRange[0] / 1000000).toFixed(1)}M
            </span>
          </div>
          <div className="h-px flex-1 mx-3 bg-[#235C47]/20" />
          <div className="px-3 py-2 bg-[#F9F7F6] rounded-lg">
            <span className="text-sm font-medium text-[#235C47]">
              ${(priceRange[1] / 1000000).toFixed(1)}M
            </span>
          </div>
        </div>
      </div>

      {/* Reset Button */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          onClick={resetFilters}
          className="w-full h-12 border-[#235C47]/20 text-[#235C47] hover:bg-[#235C47]/10 rounded-xl"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Reset Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F6]">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[#235C47] via-[#1a4a38] to-[#235C47] text-white py-16 mb-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold mb-4 animate-fade-in-up">
                Property Listings
              </h1>
              <p className="text-xl text-white/80 animate-fade-in-up animation-delay-100">
                Browse our collection of exceptional properties and find your
                perfect match
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Filter Button */}
          <div className="lg:hidden mb-6">
            <Button
              onClick={() => setShowMobileFilters(true)}
              className="w-full h-12 bg-white text-[#235C47] border-2 border-[#235C47]/20 hover:bg-[#235C47]/5 rounded-xl"
            >
              <SlidersHorizontal className="w-5 h-5 mr-2" />
              Filters
              {hasActiveFilters && (
                <span className="ml-2 w-5 h-5 bg-[#235C47] text-white text-xs rounded-full flex items-center justify-center">
                  !
                </span>
              )}
            </Button>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Filters Sidebar */}
            <aside className="hidden lg:block lg:w-80 flex-shrink-0">
              <div className="sticky top-28 bg-white p-6 rounded-2xl shadow-lg border border-[#235C47]/10">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-sans font-bold flex items-center gap-2 text-[#235C47]">
                    <SlidersHorizontal className="w-5 h-5" />
                    Filters
                  </h2>
                </div>
                {filterSidebar}
              </div>
            </aside>

            {/* Mobile Filters Modal */}
            {showMobileFilters && (
              <div className="fixed inset-0 z-50 lg:hidden">
                <div
                  className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                  onClick={() => setShowMobileFilters(false)}
                />
                <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white p-6 overflow-y-auto animate-fade-in-right">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-sans font-bold text-[#235C47]">
                      Filters
                    </h2>
                    <button
                      onClick={() => setShowMobileFilters(false)}
                      className="w-10 h-10 rounded-xl bg-[#235C47]/10 flex items-center justify-center text-[#235C47]"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  {filterSidebar}
                  <Button
                    onClick={() => setShowMobileFilters(false)}
                    className="w-full mt-6 h-12 bg-[#235C47] hover:bg-[#1a4a38] text-white rounded-xl"
                  >
                    Apply Filters
                  </Button>
                </div>
              </div>
            )}

            {/* Property Grid */}
            <div className="flex-1">
              {/* Results Header */}
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#235C47]/10 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#235C47]">
                      Showing{" "}
                      <span className="font-bold text-[#235C47]">
                        {apiProperties.length}
                      </span>{" "}
                      {apiProperties.length === 1 ? "property" : "properties"}
                      {propertiesData?.pagination?.total && (
                        <span className="text-[#235C47]/60">
                          {" "}
                          of {propertiesData.pagination.total}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        viewMode === "grid"
                          ? "bg-[#235C47] text-white"
                          : "bg-[#235C47]/10 text-[#235C47] hover:bg-[#235C47]/20"
                      }`}
                    >
                      <Grid3X3 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        viewMode === "list"
                          ? "bg-[#235C47] text-white"
                          : "bg-[#235C47]/10 text-[#235C47] hover:bg-[#235C47]/20"
                      }`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Loading State */}
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-2xl overflow-hidden shadow-lg animate-pulse"
                    >
                      <div className="aspect-[4/3] bg-[#235C47]/10" />
                      <div className="p-5 space-y-4">
                        <div className="h-6 bg-[#235C47]/10 rounded-lg w-3/4" />
                        <div className="h-4 bg-[#235C47]/10 rounded-lg w-1/2" />
                        <div className="flex gap-4">
                          <div className="h-8 w-16 bg-[#235C47]/10 rounded-lg" />
                          <div className="h-8 w-16 bg-[#235C47]/10 rounded-lg" />
                          <div className="h-8 w-16 bg-[#235C47]/10 rounded-lg" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : isError ? (
                <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
                    <X className="w-8 h-8 text-red-500" />
                  </div>
                  <h3 className="text-xl font-sans font-bold text-[#235C47] mb-2">
                    Error Loading Properties
                  </h3>
                  <p className="text-[#235C47]/60 mb-6">
                    Something went wrong. Please try again.
                  </p>
                  <Button
                    onClick={() => window.location.reload()}
                    className="bg-[#235C47] hover:bg-[#1a4a38] text-white rounded-xl"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Retry
                  </Button>
                </div>
              ) : apiProperties.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#235C47]/10 flex items-center justify-center">
                    <Search className="w-8 h-8 text-[#235C47]" />
                  </div>
                  <h3 className="text-xl font-sans font-bold text-[#235C47] mb-2">
                    No Properties Found
                  </h3>
                  <p className="text-[#235C47]/60 mb-6">
                    Try adjusting your filters to find more properties
                  </p>
                  <Button
                    onClick={resetFilters}
                    className="bg-[#235C47] hover:bg-[#1a4a38] text-white rounded-xl"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Reset Filters
                  </Button>
                </div>
              ) : (
                <div
                  className={`grid gap-6 ${
                    viewMode === "grid"
                      ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                      : "grid-cols-1"
                  }`}
                >
                  {apiProperties.map((property: Property, index: number) => (
                    <div
                      key={property._id}
                      className="animate-fade-in-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <PropertyCard property={property} />
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {propertiesData?.pagination &&
                propertiesData.pagination.totalPages > 1 && (
                  <div className="mt-12 flex items-center justify-center">
                    <div className="bg-white px-4 py-3 rounded-2xl shadow-lg border border-[#235C47]/10 flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setPage(Math.max(1, page - 1))}
                        disabled={page <= 1}
                        className="w-10 h-10 p-0 rounded-xl text-[#235C47] hover:bg-[#235C47]/10 disabled:opacity-50"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </Button>

                      <div className="flex items-center gap-1">
                        {getPageNumbers().map((pageNum, index) =>
                          pageNum === -1 ? (
                            <span
                              key={`ellipsis-${index}`}
                              className="px-2 text-[#235C47]/50"
                            >
                              ...
                            </span>
                          ) : (
                            <Button
                              key={pageNum}
                              variant="ghost"
                              size="sm"
                              onClick={() => setPage(pageNum)}
                              className={`w-10 h-10 p-0 rounded-xl transition-colors ${
                                page === pageNum
                                  ? "bg-[#235C47] text-white hover:bg-[#1a4a38]"
                                  : "text-[#235C47] hover:bg-[#235C47]/10"
                              }`}
                            >
                              {pageNum}
                            </Button>
                          )
                        )}
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setPage(
                            Math.min(
                              propertiesData.pagination.totalPages,
                              page + 1
                            )
                          )
                        }
                        disabled={page >= propertiesData.pagination.totalPages}
                        className="w-10 h-10 p-0 rounded-xl text-[#235C47] hover:bg-[#235C47]/10 disabled:opacity-50"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Listings;
