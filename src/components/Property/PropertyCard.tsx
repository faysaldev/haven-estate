import { memo, useCallback, useMemo } from "react";
import { Property } from "@/src/utils/properties";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import {
  Bed,
  Bath,
  Maximize,
  MapPin,
  Heart,
  Eye,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/src/utils/helpers";

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = memo(({ property }: PropertyCardProps) => {
  const imageUrl = useMemo(() =>
    property.images?.length
      ? property.images[0]
      : property.image || "/placeholder-property.jpg",
    [property.images, property.image]
  );

  const formattedPrice = useMemo(() =>
    formatPrice(property.price, property.status as "sale" | "rent"),
    [property.price, property.status]
  );

  const handleFavoriteClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  return (
    <Link
      href={`/listings/${property._id}`}
      className="block group h-full"
      aria-label={`View details for ${property.title}`}
    >
      <Card className="h-full overflow-hidden bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer relative">
        {/* Image Section */}
        <div className="relative aspect-[4/3] overflow-hidden">
          {/* Image */}
          <Image
            src={imageUrl}
            alt={property.title || "Property image"}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            priority={false}
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Top Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <Badge
              className={`px-3 py-1.5 text-xs font-semibold shadow-lg backdrop-blur-sm ${
                property.status === "sale"
                  ? "bg-[#235C47] text-white"
                  : "bg-amber-500 text-white"
              }`}
            >
              For {property.status === "sale" ? "Sale" : "Rent"}
            </Badge>
            <Badge className="bg-white/90 backdrop-blur-sm text-[#235C47] capitalize text-xs font-medium px-3 py-1.5 shadow-lg">
              {property.type}
            </Badge>
          </div>

          {/* Favorite Button */}
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110"
            onClick={handleFavoriteClick}
            aria-label="Add to favorites"
          >
            <Heart className="w-5 h-5 text-[#235C47] hover:fill-red-500 hover:text-red-500 transition-colors" />
          </button>

          {/* View Details Button - appears on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
            <span className="px-6 py-3 bg-white text-[#235C47] rounded-full font-semibold shadow-xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              View Details
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          {/* Price Tag - positioned at bottom of image */}
          <div className="absolute bottom-4 left-4">
            <div className="px-4 py-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg">
              <p className="text-xl font-serif font-bold text-[#235C47]">
                {formattedPrice}
              </p>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <CardContent className="p-5 space-y-4">
          {/* Title and Location */}
          <div className="space-y-2">
            <h3 className="text-lg font-serif font-bold text-[#235C47] group-hover:text-[#1a4a38] transition-colors line-clamp-1">
              {property.title}
            </h3>
            <div className="flex items-center gap-2 text-[#235C47]/70">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm truncate">{property.location}</span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#235C47]/20 to-transparent" />

          {/* Property Stats */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {property.bedrooms !== undefined && property.bedrooms > 0 && (
                <div className="flex items-center gap-1.5 text-[#235C47]/70">
                  <div className="w-8 h-8 rounded-lg bg-[#235C47]/5 flex items-center justify-center">
                    <Bed className="w-4 h-4 text-[#235C47]" />
                  </div>
                  <span className="text-sm font-medium">{property.bedrooms}</span>
                </div>
              )}
              {property.bathrooms !== undefined && property.bathrooms > 0 && (
                <div className="flex items-center gap-1.5 text-[#235C47]/70">
                  <div className="w-8 h-8 rounded-lg bg-[#235C47]/5 flex items-center justify-center">
                    <Bath className="w-4 h-4 text-[#235C47]" />
                  </div>
                  <span className="text-sm font-medium">{property.bathrooms}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5 text-[#235C47]/70">
                <div className="w-8 h-8 rounded-lg bg-[#235C47]/5 flex items-center justify-center">
                  <Maximize className="w-4 h-4 text-[#235C47]" />
                </div>
                <span className="text-sm font-medium">
                  {property.area.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Views indicator */}
            {property.impressions !== undefined && property.impressions > 0 && (
              <div className="flex items-center gap-1 text-[#235C47]/50 text-xs">
                <Eye className="w-3.5 h-3.5" />
                <span>{property.impressions}</span>
              </div>
            )}
          </div>

          {/* Features */}
          {property.features && property.features.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {property.features.slice(0, 3).map((feature, index) => (
                <span
                  key={index}
                  className="text-xs bg-[#F9F7F6] text-[#235C47]/80 px-3 py-1.5 rounded-full capitalize font-medium"
                >
                  {feature}
                </span>
              ))}
              {property.features.length > 3 && (
                <span className="text-xs bg-[#235C47]/10 text-[#235C47] px-3 py-1.5 rounded-full font-medium">
                  +{property.features.length - 3}
                </span>
              )}
            </div>
          )}
        </CardContent>

        {/* Bottom Accent Line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#235C47] via-[#1a4a38] to-[#235C47] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </Card>
    </Link>
  );
});

PropertyCard.displayName = "PropertyCard";

export default PropertyCard;
