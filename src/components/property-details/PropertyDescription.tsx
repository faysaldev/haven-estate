import { FileText, Quote } from "lucide-react";
import { Property } from "@/src/utils/properties";

interface PropertyDescriptionProps {
  property: Property;
}

export const PropertyDescription = ({ property }: PropertyDescriptionProps) => {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-[#235C47] to-[#1a4a38] rounded-xl">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-serif font-bold text-[#235C47]">
            About This Property
          </h2>
          <p className="text-sm text-[#235C47]/60">Detailed property description</p>
        </div>
      </div>

      {/* Description Content */}
      <div className="relative">
        {/* Decorative quote icon */}
        <div className="absolute -top-2 -left-2 opacity-10">
          <Quote className="w-16 h-16 text-[#235C47]" />
        </div>

        <div className="relative pl-6 border-l-4 border-[#235C47]/20">
          <p className="text-[#235C47]/80 leading-relaxed text-lg whitespace-pre-line">
            {property.description}
          </p>
        </div>
      </div>

      {/* Property Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-[#F9F7F6] to-white rounded-xl border border-[#235C47]/10">
          <div className="w-10 h-10 bg-[#235C47]/10 rounded-xl flex items-center justify-center">
            <span className="text-lg">📍</span>
          </div>
          <div>
            <p className="text-sm text-[#235C47]/60">Location</p>
            <p className="font-medium text-[#235C47]">{property.location}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-[#F9F7F6] to-white rounded-xl border border-[#235C47]/10">
          <div className="w-10 h-10 bg-[#235C47]/10 rounded-xl flex items-center justify-center">
            <span className="text-lg">🏷️</span>
          </div>
          <div>
            <p className="text-sm text-[#235C47]/60">Property Type</p>
            <p className="font-medium text-[#235C47] capitalize">{property.type}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
