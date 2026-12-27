import { Button } from "@/src/components/ui/button";
import { BookingStatusBadge } from "./BookingStatusBadge";
import { BookingActions } from "./BookingActions";
import { Mail, Phone, Calendar, User, DollarSign, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { Booking } from "./types";

interface BookingCardProps {
  booking: Booking;
  canManage: boolean;
  onStatusChange: (
    id: string,
    status: "pending" | "confirmed" | "completed" | "cancelled"
  ) => void;
  onDelete: (id: string) => void;
}

export const BookingCard = ({
  booking,
  canManage,
  onStatusChange,
  onDelete,
}: BookingCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-200 hover:shadow-md">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-sans font-bold text-haven-navy mb-2">
              {booking.propertyTitle}
            </h3>
            <BookingStatusBadge status={booking.status} />
          </div>
          {canManage && (
          <Button
            variant="outline"
            size="sm"
            className="border-haven-navy/20 text-haven-navy hover:bg-haven-deep/10 hover:text-haven-navy"
            aria-label="Delete booking"
            onClick={() => onDelete(booking.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-haven-navy/80 mb-2 flex items-center gap-2">
                <User className="w-4 h-4" />
                Client Information
              </h4>
              <div className="space-y-2 pl-1">
                <p className="font-medium text-haven-navy">{booking.userName}</p>
                <div className="flex items-center gap-2 text-haven-muted">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <a
                    href={`mailto:${booking.userEmail}`}
                    className="hover:text-haven-navy transition-colors underline break-all"
                  >
                    {booking.userEmail}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-haven-muted">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <a
                    href={`tel:${booking.userPhone}`}
                    className="hover:text-haven-navy transition-colors underline break-all"
                  >
                    {booking.userPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-haven-navy/80 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Booking Details
              </h4>
              <div className="space-y-2 pl-1">
                <div className="flex items-center gap-2 text-haven-muted">
                  <Calendar className="w-4 h-4 flex-shrink-0" />
                  <span>
                    Move-in:{" "}
                    {format(new Date(booking.moveInDate), "MMM dd, yyyy")}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-haven-muted">
                  <DollarSign className="w-4 h-4 flex-shrink-0" />
                  <span className="text-lg font-bold text-haven-navy">
                    ${booking.amount.toLocaleString()}
                  </span>
                </div>
                <p className="text-haven-muted">
                  Booked: {format(new Date(booking.createdAt), "MMM dd, yyyy")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {canManage && (booking.status === "pending" || booking.status === "confirmed") && (
          <BookingActions
            bookingId={booking.id}
            confirmed={booking.status === "confirmed"}
            awaitingPayment={booking.awaitingPayment}
            onStatusChange={onStatusChange}
          />
        )}
      </div>
    </div>
  );
};
