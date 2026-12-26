"use client";

import { Property } from "@/src/utils/properties";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Grid3X3,
  Expand,
} from "lucide-react";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

interface PropertyImageGalleryProps {
  property: Property;
}

// Full Page Carousel Modal Component
const ImageCarouselModal = ({
  isOpen,
  onClose,
  images,
  currentIndex,
  setCurrentIndex,
  title,
}: {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
  title: string;
}) => {
  const goToPrevious = useCallback(() => {
    setCurrentIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  }, [currentIndex, images.length, setCurrentIndex]);

  const goToNext = useCallback(() => {
    setCurrentIndex(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
  }, [currentIndex, images.length, setCurrentIndex]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case "Escape":
          onClose();
          break;
        case "ArrowLeft":
          goToPrevious();
          break;
        case "ArrowRight":
          goToNext();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, goToPrevious, goToNext]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black animate-[fadeIn_0.2s_ease-out]">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-3 sm:p-4 md:p-6 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
        <div className="flex items-center gap-2 sm:gap-4">
          <span className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-xs sm:text-sm font-medium">
            {currentIndex + 1} / {images.length}
          </span>
          <h3 className="hidden sm:block text-white/90 font-medium truncate max-w-[200px] md:max-w-md text-sm md:text-base">
            {title}
          </h3>
        </div>
        <button
          onClick={onClose}
          className="p-2 sm:p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all duration-300 group"
          aria-label="Close gallery"
        >
          <X className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </div>

      {/* Main Image Container */}
      <div className="absolute inset-0 flex items-center justify-center p-4 pt-16 pb-24 sm:pt-20 sm:pb-28 md:pt-24 md:pb-32">
        <div className="relative w-full h-full max-w-6xl">
          <Image
            src={images[currentIndex]}
            alt={`${title} - Image ${currentIndex + 1}`}
            fill
            className="object-contain animate-[fadeIn_0.3s_ease-out]"
            priority
            sizes="100vw"
          />
        </div>
      </div>

      {/* Navigation Arrows */}
      {images.length > 1 && (
        <>
          {/* Previous Button */}
          <button
            onClick={goToPrevious}
            className="absolute left-2 sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 md:p-4 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/25 hover:scale-110 transition-all duration-300 group"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="absolute right-2 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 md:p-4 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/25 hover:scale-110 transition-all duration-300 group"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </>
      )}

      {/* Thumbnail Strip */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-3 sm:p-4 md:p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
        <div className="flex justify-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 px-2 scrollbar-hide max-w-full">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`relative flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-lg overflow-hidden transition-all duration-300 ${
                index === currentIndex
                  ? "ring-2 ring-white scale-105 opacity-100"
                  : "opacity-40 hover:opacity-80"
              }`}
            >
              <Image
                src={image}
                alt={`Thumbnail ${index + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Touch Navigation Hints (Mobile) */}
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 sm:hidden text-white/50 text-xs">
        Swipe or tap arrows to navigate
      </div>
    </div>
  );
};

export const PropertyImageGallery = ({
  property,
}: PropertyImageGalleryProps) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedMainImage, setSelectedMainImage] = useState(0);

  const images = property.images?.length > 0 ? property.images : [property.image || "/cta.jpg"];

  const openModal = (index: number) => {
    setCurrentImageIndex(index);
    setModalOpen(true);
  };

  return (
    <>
      {/* Desktop & Tablet Layout */}
      <div className="hidden sm:grid sm:grid-cols-4 gap-3 md:gap-4">
        {/* Main Image */}
        <div className="sm:col-span-3 relative group">
          <div
            className="relative h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] xl:h-[550px] rounded-xl md:rounded-2xl overflow-hidden bg-[#F9F7F6] cursor-pointer shadow-xl"
            onClick={() => openModal(selectedMainImage)}
          >
            <Image
              src={images[selectedMainImage]}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
              sizes="(max-width: 768px) 100vw, 75vw"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Zoom Icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="p-3 md:p-4 bg-white/20 backdrop-blur-sm rounded-full">
                <ZoomIn className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
            </div>

            {/* Image Counter Badge */}
            <div className="absolute top-3 left-3 md:top-4 md:left-4 flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-black/50 backdrop-blur-sm rounded-full text-white">
              <Grid3X3 className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span className="text-xs md:text-sm font-medium">
                {selectedMainImage + 1} / {images.length}
              </span>
            </div>

            {/* View All Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                openModal(0);
              }}
              className="absolute bottom-3 right-3 md:bottom-4 md:right-4 flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 bg-white/95 backdrop-blur-sm rounded-lg md:rounded-xl text-[#235C47] text-sm md:text-base font-medium hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Expand className="w-4 h-4" />
              <span className="hidden md:inline">View All Photos</span>
              <span className="md:hidden">View All</span>
            </button>

            {/* Property Type Badge */}
            <div className="absolute top-3 right-3 md:top-4 md:right-4 px-3 py-1.5 md:px-4 md:py-2 bg-[#235C47] text-white rounded-full text-xs md:text-sm font-medium capitalize shadow-lg">
              {property.type}
            </div>
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div className="sm:col-span-1 grid grid-cols-2 sm:grid-cols-1 gap-2 md:gap-3">
          {images.slice(0, 4).map((image, index) => (
            <div
              key={index}
              className={`relative h-16 sm:h-[90px] md:h-[105px] lg:h-[115px] xl:h-[127px] rounded-lg md:rounded-xl overflow-hidden cursor-pointer group transition-all duration-300 ${
                selectedMainImage === index
                  ? "ring-2 md:ring-3 ring-[#235C47] ring-offset-1 md:ring-offset-2"
                  : "hover:ring-2 hover:ring-[#235C47]/50"
              }`}
              onClick={() => setSelectedMainImage(index)}
            >
              <Image
                src={image}
                alt={`${property.title} - ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 25vw, 20vw"
              />

              {/* Hover Overlay */}
              <div
                className={`absolute inset-0 transition-all duration-300 ${
                  selectedMainImage === index
                    ? "bg-[#235C47]/10"
                    : "bg-black/0 group-hover:bg-black/20"
                }`}
              />

              {/* More Images Indicator */}
              {index === 3 && images.length > 4 && (
                <div
                  className="absolute inset-0 bg-black/60 flex items-center justify-center cursor-pointer hover:bg-black/70 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    openModal(4);
                  }}
                >
                  <span className="text-white font-bold text-base md:text-lg">
                    +{images.length - 4}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="sm:hidden">
        {/* Main Image */}
        <div
          className="relative h-[280px] rounded-xl overflow-hidden bg-[#F9F7F6] cursor-pointer shadow-lg mb-3"
          onClick={() => openModal(selectedMainImage)}
        >
          <Image
            src={images[selectedMainImage]}
            alt={property.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {/* Image Counter Badge */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-full text-white">
            <Grid3X3 className="w-3.5 h-3.5" />
            <span className="text-xs font-medium">
              {selectedMainImage + 1} / {images.length}
            </span>
          </div>

          {/* Property Type Badge */}
          <div className="absolute top-3 right-3 px-3 py-1.5 bg-[#235C47] text-white rounded-full text-xs font-medium capitalize shadow-lg">
            {property.type}
          </div>

          {/* View All Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              openModal(0);
            }}
            className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-2 bg-white/95 backdrop-blur-sm rounded-lg text-[#235C47] text-sm font-medium shadow-lg"
          >
            <Expand className="w-4 h-4" />
            View All
          </button>

          {/* Tap to View Hint */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-2 bg-black/40 backdrop-blur-sm rounded-lg text-white/90 text-xs">
            <ZoomIn className="w-3.5 h-3.5" />
            Tap to view
          </div>
        </div>

        {/* Mobile Thumbnail Strip */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {images.slice(0, 6).map((image, index) => (
            <div
              key={index}
              className={`relative flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                selectedMainImage === index
                  ? "ring-2 ring-[#235C47] ring-offset-1"
                  : "opacity-70"
              }`}
              onClick={() => setSelectedMainImage(index)}
            >
              <Image
                src={image}
                alt={`${property.title} - ${index + 1}`}
                fill
                className="object-cover"
                sizes="64px"
              />

              {/* More Images Indicator */}
              {index === 5 && images.length > 6 && (
                <div
                  className="absolute inset-0 bg-black/60 flex items-center justify-center"
                  onClick={(e) => {
                    e.stopPropagation();
                    openModal(6);
                  }}
                >
                  <span className="text-white font-bold text-sm">
                    +{images.length - 6}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Full Page Carousel Modal */}
      <ImageCarouselModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        images={images}
        currentIndex={currentImageIndex}
        setCurrentIndex={setCurrentImageIndex}
        title={property.title}
      />
    </>
  );
};
