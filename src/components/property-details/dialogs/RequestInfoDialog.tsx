import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { User, Mail, Phone, MessageSquare } from "lucide-react";
import { useAppSelector } from "@/src/redux/hooks";
import { Property } from "@/src/utils/properties";
import { useCreateRequestViewingMutation } from "@/src/redux/features/Buyer/buyers";
import { toast } from "sonner";
import { apiError } from "@/src/utils/apiError";

interface RequestInfoDialogProps {
  property: Property;
  trigger: React.ReactNode;
}

export const RequestInfoDialog = ({ property, trigger }: RequestInfoDialogProps) => {
  const [createRequestInfo, { isLoading }] = useCreateRequestViewingMutation();
  const showLoginToast = useAppSelector((state) => state.auth.showLoginToast);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    // Extract values from FormData
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const message = formData.get("message") as string;

    try {
      // Prepare the data in the required format
      const requestData = {
        name,
        email,
        phone,
        message,
        property_id: property._id,
      };

      // Call the createRequestInfo mutation
      await createRequestInfo(requestData).unwrap();

      // Show success message
      toast.success("Information request sent successfully!");

      // Reset the form
      form.reset();
    } catch (error) {
      console.error("Error sending request info:", error);
      toast.error(apiError(error, "Failed to send request. Please try again."));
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
            Request Information
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="info-name" className="text-haven-navy">
              Full Name
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
              <Input
                id="info-name"
                name="name"
                className="pl-10 border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                placeholder="Enter your full name"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="info-email" className="text-haven-navy">
              Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
              <Input
                id="info-email"
                name="email"
                type="email"
                className="pl-10 border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="info-phone" className="text-haven-navy">
              Phone Number
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
              <Input
                id="info-phone"
                name="phone"
                className="pl-10 border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                placeholder="Enter your phone number"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-haven-navy">
              Message
            </Label>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-haven-muted" />
              <Textarea
                id="message"
                name="message"
                className="pl-10 min-h-[100px] border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue bg-haven-mist"
                placeholder="Enter your message"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-haven-action hover:bg-haven-deep/90 text-white mt-4"
          >
            {isLoading ? "Sending…" : "Send Request"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
