import { Button } from "@/src/components/ui/button";

interface BookingActionsProps {
  bookingId: string;
  awaitingPayment: boolean;
  confirmed: boolean;
  onStatusChange: (
    id: string,
    status: "pending" | "confirmed" | "completed" | "cancelled"
  ) => void;
}

export const BookingActions = ({
  bookingId,
  awaitingPayment,
  confirmed,
  onStatusChange,
}: BookingActionsProps) => {
  return (
    <div className="mt-6 pt-4 border-t border-gray-100 flex gap-3 justify-end">
      <Button
        variant="outline"
        className="border-haven-action text-haven-navy hover:bg-haven-deep/10"
        onClick={() => onStatusChange(bookingId, "cancelled")}
      >
        Cancel Booking
      </Button>
      {awaitingPayment ? (
        <span className="self-center text-sm text-haven-navy">Awaiting payment</span>
      ) : (
        <Button
          className="bg-haven-action text-white hover:bg-haven-deep/90"
          onClick={() => onStatusChange(bookingId, confirmed ? "completed" : "confirmed")}
        >
          {confirmed ? "Mark Completed" : "Confirm Booking"}
        </Button>
      )}
    </div>
  );
};
