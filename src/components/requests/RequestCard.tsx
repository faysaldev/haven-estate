import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Mail, Phone, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { InfoRequest } from "./types";

interface RequestCardProps {
  request: InfoRequest;
  onStatusChange: (id: string, status: "pending" | "responded") => void;
  onDelete?: (id: string) => void;
}

export const RequestCard = ({ request, onStatusChange, onDelete }: RequestCardProps) => {
  return (
    <Card className="border border-haven-navy/20 bg-haven-mist">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-sans font-bold text-haven-navy mb-1">
              {request.propertyTitle}
            </h3>
            <Badge
              className={
                request.status === "responded"
                  ? "bg-green-500/10 text-green-500 border-green-500/20"
                  : "bg-haven-deep/10 text-haven-navy border border-haven-navy/20"
              }
              variant="outline"
            >
              {request.status}
            </Badge>
          </div>
          {onDelete && (
          <Button
            variant="outline"
            size="sm"
            className="border-haven-navy/20 text-haven-navy hover:bg-haven-deep/10"
            aria-label="Delete request"
            onClick={() => onDelete(request.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
          )}
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <p className="font-medium text-haven-navy">Client Information</p>
            <div className="space-y-1 text-sm text-haven-muted">
              <p className="font-medium text-haven-navy">
                {request.userName}
              </p>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a
                  href={`mailto:${request.userEmail}`}
                  className="hover:text-haven-navy"
                >
                  {request.userEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a
                  href={`tel:${request.userPhone}`}
                  className="hover:text-haven-navy"
                >
                  {request.userPhone}
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-medium text-haven-navy">Message</p>
            <p className="text-sm text-haven-muted bg-white/50 p-4 rounded-lg">
              {request.message}
            </p>
            <p className="text-xs text-haven-muted">
              Received: {format(new Date(request.createdAt), 'MMM dd, yyyy')}
            </p>
          </div>

          {(request.status === "pending" || request.status === "read") && (
            <Button
              size="sm"
              className="bg-haven-action text-white hover:bg-haven-deep/90"
              onClick={() =>
                onStatusChange(request.id, "responded")
              }
            >
              Mark as Responded
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};