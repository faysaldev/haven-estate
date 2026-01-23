import { Bed, Bath, Maximize, Building2, Calendar, TrendingUp } from "lucide-react";
import { Property } from "@/src/utils/properties";

interface PropertyStatsProps {
  property: Property;
}

export const PropertyStats = ({ property }: PropertyStatsProps) => {
  const stats = [
    {
      icon: Bed,
      value: property.bedrooms,
      label: "Bedrooms",
      show: !!property.bedrooms,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      icon: Bath,
      value: property.bathrooms,
      label: "Bathrooms",
      show: !!property.bathrooms,
      color: "from-cyan-500 to-cyan-600",
      bgColor: "bg-cyan-50",
      iconColor: "text-cyan-600",
    },
    {
      icon: Maximize,
      value: property.area?.toLocaleString(),
      label: "Sq Ft",
      show: true,
      color: "from-[#235C47] to-[#1a4a38]",
      bgColor: "bg-[#235C47]/10",
      iconColor: "text-[#235C47]",
    },
    {
      icon: Building2,
      value: property.type,
      label: "Property Type",
      show: true,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
      capitalize: true,
    },
  ];

  const visibleStats = stats.filter((stat) => stat.show);

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-[#235C47] to-[#1a4a38] rounded-xl">
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-serif font-bold text-[#235C47]">
            Property Overview
          </h2>
          <p className="text-sm text-[#235C47]/60">Key specifications at a glance</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {visibleStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="group relative p-5 bg-white rounded-2xl border border-[#235C47]/10 hover:border-[#235C47]/30 hover:shadow-lg transition-all duration-300"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#235C47]/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative flex flex-col items-center text-center space-y-3">
                <div
                  className={`w-14 h-14 ${stat.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-7 h-7 ${stat.iconColor}`} />
                </div>
                <div>
                  <p
                    className={`text-2xl font-bold text-[#235C47] ${
                      stat.capitalize ? "capitalize" : ""
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p className="text-sm text-[#235C47]/60 mt-0.5">{stat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Info Bar */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-gradient-to-r from-[#F9F7F6] to-white rounded-xl border border-[#235C47]/10">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#235C47]/60" />
          <span className="text-sm text-[#235C47]/70">Listed Recently</span>
        </div>
        <div className="w-px h-4 bg-[#235C47]/20 hidden sm:block" />
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              property.status === "sale" ? "bg-[#235C47]" : "bg-amber-500"
            }`}
          />
          <span className="text-sm text-[#235C47]/70">
            For {property.status === "sale" ? "Sale" : "Rent"}
          </span>
        </div>
        {property.impressions && (
          <>
            <div className="w-px h-4 bg-[#235C47]/20 hidden sm:block" />
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#235C47]/60" />
              <span className="text-sm text-[#235C47]/70">
                {property.impressions} views
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
