import { Dialog, DialogTrigger } from "@/src/components/ui/dialog";
import { User, Mail, Phone } from "lucide-react";

interface Agent {
  id: string;
  name: string;
  number: string;
  email: string;
}

interface AgentListProps {
  agents: Agent[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dialogTrigger: React.ReactNode;
  dialogContent: React.ReactNode;
}

export const AgentList = ({
  agents,
  open,
  onOpenChange,
  dialogTrigger,
  dialogContent,
}: AgentListProps) => {
  return (
    <div className="space-y-6">
      {/* Header with Add Button */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-[#235C47] text-lg">Current Agents</h3>
        <Dialog open={open} onOpenChange={onOpenChange}>
          <DialogTrigger asChild>{dialogTrigger}</DialogTrigger>
          {dialogContent}
        </Dialog>
      </div>

      {/* Agents List */}
      {agents.length > 0 ? (
        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 pb-6">
          {agents.map((agent, index) => (
            <div
              key={agent.id}
              className="group flex items-center gap-4 p-4 bg-gradient-to-r from-[#F9F7F6] to-white rounded-xl border border-[#235C47]/10 hover:border-[#235C47]/30 hover:shadow-lg hover:shadow-[#235C47]/5 transition-all duration-300"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Avatar */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#235C47] to-[#1a4a38] flex items-center justify-center shadow-lg shadow-[#235C47]/20 group-hover:shadow-[#235C47]/40 transition-all duration-300">
                <User className="w-6 h-6 text-white" />
              </div>

              {/* Agent Info */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#235C47] text-base truncate">{agent.name}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                  <span className="flex items-center gap-1.5 text-sm text-[#235C47]/70">
                    <Mail className="w-3.5 h-3.5" />
                    <span className="truncate">{agent.email}</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-[#235C47]/70">
                    <Phone className="w-3.5 h-3.5" />
                    {agent.number}
                  </span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-lg">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                <span className="text-xs font-medium text-emerald-700">Active</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 px-6 bg-[#F9F7F6] rounded-xl border-2 border-dashed border-[#235C47]/20 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-[#235C47]/10 flex items-center justify-center mb-4">
            <User className="w-8 h-8 text-[#235C47]/50" />
          </div>
          <p className="text-[#235C47]/70 text-center font-medium">
            No agents added yet
          </p>
          <p className="text-[#235C47]/50 text-sm text-center mt-1">
            Click &quot;Add Agent&quot; to get started
          </p>
        </div>
      )}
    </div>
  );
};
