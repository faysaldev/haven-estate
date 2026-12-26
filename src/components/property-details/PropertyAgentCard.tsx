import { Card, CardContent } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import {
  Mail,
  Phone,
  User,
  Calendar,
  Info,
  CreditCard,
  ArrowRight,
  Shield,
} from "lucide-react";
import { ScheduleViewingDialog } from "./dialogs/ScheduleViewingDialog";
import { RequestInfoDialog } from "./dialogs/RequestInfoDialog";
import { BookPropertyDialog } from "./dialogs/BookPropertyDialog";
import { useAppSelector, useAppDispatch } from "@/src/redux/hooks";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { showLoginToast } from "@/src/redux/features/auth/authSlice";
import { Property } from "@/src/utils/properties";

interface PropertyAgentCardProps {
  property: Property;
}

export const PropertyAgentCard = ({ property }: PropertyAgentCardProps) => {
  const user = useAppSelector(selectCurrentUser);
  const dispatch = useAppDispatch();

  const handleScheduleViewing = () => {
    if (!user) {
      dispatch(showLoginToast("schedule a viewing"));
    }
  };

  const handleRequestInfo = () => {
    if (!user) {
      dispatch(showLoginToast("request information"));
    }
  };

  const handleBookProperty = () => {
    if (!user) {
      dispatch(showLoginToast("book this property"));
    }
  };

  return (
    <Card className="sticky top-28 border-[#235C47]/10 shadow-xl rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#235C47] to-[#1a4a38] p-6 text-white">
        <h3 className="text-xl font-sans font-bold mb-1">Contact Agent</h3>
        <p className="text-white/70 text-sm">
          Get in touch with our expert agent
        </p>
      </div>

      <CardContent className="p-6 space-y-6">
        {/* Agent Info */}
        {property.agent && <div className="flex items-start gap-4 p-4 bg-[#F9F7F6] rounded-xl">
          <div className="w-14 h-14 rounded-xl bg-[#235C47]/10 flex items-center justify-center flex-shrink-0">
            <User className="w-7 h-7 text-[#235C47]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-sans font-bold text-lg text-[#235C47] mb-2">
              {property.agent.name}
            </p>
            <a
              href={`tel:${property.agent.number}`}
              className="flex items-center gap-2 text-[#235C47]/70 hover:text-[#235C47] transition-colors group mb-1.5"
            >
              <Phone className="w-4 h-4 text-[#235C47]" />
              <span className="text-sm group-hover:underline">
                {property.agent.number}
              </span>
            </a>
            <a
              href={`mailto:${property.agent.email}`}
              className="flex items-center gap-2 text-[#235C47]/70 hover:text-[#235C47] transition-colors group"
            >
              <Mail className="w-4 h-4 text-[#235C47]" />
              <span className="text-sm truncate group-hover:underline">
                {property.agent.email}
              </span>
            </a>
          </div>
        </div>}

        {/* Action Buttons */}
        <div className="space-y-3">
          <ScheduleViewingDialog
            property={property}
            trigger={
              <Button
                className="w-full h-12 bg-gradient-to-r from-[#235C47] to-[#1a4a38] hover:from-[#1a4a38] hover:to-[#235C47] text-white rounded-xl shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300 group"
                onClick={handleScheduleViewing}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Viewing
                <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </Button>
            }
          />

          <RequestInfoDialog
            property={property}
            trigger={
              <Button
                variant="outline"
                className="w-full h-12 border-2 border-[#235C47]/20 text-[#235C47] hover:bg-[#235C47] hover:text-white hover:border-[#235C47] rounded-xl transition-all duration-300 group"
                onClick={handleRequestInfo}
              >
                <Info className="w-4 h-4 mr-2" />
                Request Info
                <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </Button>
            }
          />

          <BookPropertyDialog
            property={property}
            trigger={
              <Button
                className="w-full h-12 bg-[#235C47] hover:bg-[#1a4a38] text-white rounded-xl shadow-lg transition-all duration-300 group"
                onClick={handleBookProperty}
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Book Property
                <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </Button>
            }
          />
        </div>

        {/* Trust Badge */}
        <div className="flex items-center gap-3 p-4 bg-[#F9F7F6] rounded-xl">
          <Shield className="w-8 h-8 text-[#235C47]" />
          <div className="text-sm">
            <p className="font-semibold text-[#235C47]">Verified Agent</p>
            <p className="text-[#235C47]/60">
              Trusted by 500+ happy customers
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
