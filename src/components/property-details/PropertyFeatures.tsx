import { Check, Sparkles, Star } from "lucide-react";
import { Property } from "@/src/utils/properties";

interface PropertyFeaturesProps {
  property: Property;
}

export const PropertyFeatures = ({ property }: PropertyFeaturesProps) => {
  // Split features into two columns for better display
  const midpoint = Math.ceil(property.features.length / 2);
  const leftFeatures = property.features.slice(0, midpoint);
  const rightFeatures = property.features.slice(midpoint);

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-[#235C47] to-[#1a4a38] rounded-xl">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold text-[#235C47]">
              Features & Amenities
            </h2>
            <p className="text-sm text-[#235C47]/60">
              What this property offers
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#235C47]/10 rounded-full">
          <Star className="w-4 h-4 text-[#235C47]" />
          <span className="text-sm font-medium text-[#235C47]">
            {property.features.length} Features
          </span>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
        {/* Left Column */}
        <div className="space-y-3">
          {leftFeatures.map((feature, index) => (
            <div
              key={index}
              className="group flex items-center gap-3 p-3 rounded-xl hover:bg-[#F9F7F6] transition-all duration-300"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-[#235C47] to-[#1a4a38] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <Check className="w-4 h-4 text-white" />
              </div>
              <span className="text-[#235C47] font-medium capitalize">
                {feature}
              </span>
            </div>
          ))}
        </div>

        {/* Right Column */}
        <div className="space-y-3">
          {rightFeatures.map((feature, index) => (
            <div
              key={index}
              className="group flex items-center gap-3 p-3 rounded-xl hover:bg-[#F9F7F6] transition-all duration-300"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-[#235C47] to-[#1a4a38] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <Check className="w-4 h-4 text-white" />
              </div>
              <span className="text-[#235C47] font-medium capitalize">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Premium Badge */}
      {property.features.length > 5 && (
        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-amber-50 to-amber-100/50 rounded-xl border border-amber-200">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
            <Star className="w-5 h-5 text-white fill-white" />
          </div>
          <div>
            <p className="font-semibold text-amber-800">Premium Property</p>
            <p className="text-sm text-amber-700/70">
              This property comes with exceptional amenities
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
