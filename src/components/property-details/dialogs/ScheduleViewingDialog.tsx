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
import { Calendar, Clock, User, Mail, Phone } from "lucide-react";
import { useAppSelector } from "@/src/redux/hooks";
import { Property } from "@/src/utils/properties";
import { useCreateScheduleViewingMutation } from "@/src/redux/features/Buyer/buyers";
import { toast } from "sonner";
import { apiError } from "@/src/utils/apiError";

interface ScheduleViewingDialogProps {
  property: Property;
  trigger: React.ReactNode;
}

export const ScheduleViewingDialog = ({ property, trigger }: ScheduleViewingDialogProps) => {
  const [createScheduleView, { isLoading }] = useCreateScheduleViewingMutation();
  const showLoginToast = useAppSelector((state) => state.auth.showLoginToast);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    // Extract values from FormData
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const view_date = formData.get("view_date") as string;
    const view_time = formData.get("view_time") as string;

    try {
      // Prepare the data in the required format
      const scheduleData = {
        name,
        email,
        phone,
        view_date,
        view_time,
        property_id: property._id,
      };

      // Call the createScheduleView mutation
      await createScheduleView(scheduleData).unwrap();

      // Show success message
      toast.success("Viewing scheduled successfully!");

      // Reset the form
      form.reset();
    } catch (error) {
      console.error("Error scheduling viewing:", error);
      toast.error(apiError(error, "Failed to schedule viewing. Please try again."));
    }
  };

  // Don't render the dialog if login toast is showing
  if (showLoginToast) {
    return <>{trigger}</>;
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[90dvh] overflow-y-auto rounded-3xl border-0 bg-white text-haven-navy sm:max-w-md"
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-sans text-haven-navy">
            Schedule a Viewing
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-haven-navy">
              Full Name
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
              <Input
                id="name"
                name="name"
                className="pl-10 border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                placeholder="Enter your full name"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-haven-navy">
              Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
              <Input
                id="email"
                name="email"
                type="email"
                className="pl-10 border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-haven-navy">
              Phone Number
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
              <Input
                id="phone"
                name="phone"
                className="pl-10 border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                placeholder="Enter your phone number"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[26rem]:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="view_date" className="text-haven-navy">
                Date
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
                <Input
                  id="view_date"
                  name="view_date"
                  type="date"
                  className="pl-10 border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="view_time" className="text-haven-navy">
                Time
              </Label>
              <div className="relative">
                <Clock className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
                <Input
                  id="view_time"
                  name="view_time"
                  type="time"
                  className="pl-10 border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                  required
                />
              </div>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-haven-action hover:bg-haven-deep/90 text-white mt-4"
          >
            {isLoading ? "Sending…" : "Schedule Viewing"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
