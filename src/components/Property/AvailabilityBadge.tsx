import { Badge } from "@/src/components/ui/badge";
import { availabilityLabels, type Availability } from "@/src/utils/properties";

const colors: Record<Availability, string> = {
  available: "bg-emerald-50 text-emerald-700 border-emerald-200",
  reserved: "bg-amber-50 text-amber-800 border-amber-200",
  sold: "bg-red-50 text-red-700 border-red-200",
  rented: "bg-blue-50 text-blue-700 border-blue-200",
};

export function AvailabilityBadge({ value = "available" }: { value?: Availability }) {
  return (
    <Badge variant="outline" className={colors[value]}>
      {availabilityLabels[value]}
    </Badge>
  );
}
