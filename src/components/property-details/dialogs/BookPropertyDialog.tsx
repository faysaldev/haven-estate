import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { CircleAlert, User, Mail, Phone, DollarSign } from "lucide-react";
import { baseApi } from "@/src/redux/baseApi/baseApi";
import { useAppDispatch, useAppSelector } from "@/src/redux/hooks";
import { apiError } from "@/src/utils/apiError";
import { Property } from "@/src/utils/properties";
import { useCreateBookingRequestMutation } from "@/src/redux/features/Buyer/buyers";

interface BookPropertyDialogProps {
  property: Property;
  trigger: React.ReactNode;
}

export const BookPropertyDialog = ({ property, trigger }: BookPropertyDialogProps) => {
  const [createBooking, { isLoading }] = useCreateBookingRequestMutation();
  const dispatch = useAppDispatch();
  const [problem, setProblem] = useState("");
  const [leaving, setLeaving] = useState(false);
  const showLoginToast = useAppSelector((state) => state.auth.showLoginToast);

  const formatPrice = (price: number) => {
    if (property.status === "rent") {
      return `$${price.toLocaleString("en-US")}/month`;
    }
    return `$${price.toLocaleString("en-US")}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProblem("");

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    // Extract values from FormData
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const amount = formData.get("amount") as string;

    // Validate that amount doesn't exceed property price
    const amountValue = parseFloat(amount);
    if (!Number.isFinite(amountValue) || amountValue < 1 || amountValue > property.price) {
      setProblem(`Enter an advance between $1 and $${property.price.toLocaleString("en-US")}`);
      return;
    }

    try {
      // Prepare the data in the required format
      const bookingData = {
        name,
        email,
        phone,
        property: property._id,
        amount: amountValue,
      };

      // Call the createBooking mutation
      const result = await createBooking(bookingData).unwrap();

      const checkout = new URL(result.data.url);
      if (checkout.origin !== "https://checkout.stripe.com") {
        setProblem("Could not open the payment page. Try again.");
        return;
      }
      setLeaving(true);
      window.location.assign(checkout.href);
    } catch (error) {
      setProblem(apiError(error, "Could not book this property. Check your connection and try again."));
    }
  };

  // Don't render the dialog if login toast is showing
  if (showLoginToast) {
    return <>{trigger}</>;
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        // Someone else may have booked it, so show the listing as it is now.
        if (!open && problem) dispatch(baseApi.util.invalidateTags(["properties"]));
        setProblem("");
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[90dvh] overflow-y-auto rounded-3xl border-0 bg-white text-haven-navy sm:max-w-md"
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-sans text-haven-navy">Book Property</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="book-name" className="text-haven-navy">
              Full Name
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
              <Input
                id="book-name"
                name="name"
                className="pl-10 border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                placeholder="Enter your full name"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="book-email" className="text-haven-navy">
              Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
              <Input
                id="book-email"
                name="email"
                type="email"
                className="pl-10 border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="book-phone" className="text-haven-navy">
              Phone Number
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
              <Input
                id="book-phone"
                name="phone"
                className="pl-10 border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                placeholder="Enter your phone number"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="book-amount" className="text-haven-navy">
              Advanced Amount
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
              <Input
                id="book-amount"
                name="amount"
                type="number"
                className="pl-10 border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                placeholder="Enter amount"
                min="1"
                step="0.01"
                max={Math.min(property.price, 999999.99)}
                required
              />
            </div>
            <p className="text-sm text-haven-muted">
              Property price: {formatPrice(property.price)}
            </p>
          </div>

          {problem && (
            <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              <CircleAlert className="mt-0.5 size-4 shrink-0" /> {problem}
            </p>
          )}
          <Button
            type="submit"
            disabled={isLoading || leaving}
            className="w-full bg-haven-action hover:bg-haven-deep/90 text-white mt-4"
          >
            {isLoading || leaving ? "Opening payment…" : "Book Property"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
