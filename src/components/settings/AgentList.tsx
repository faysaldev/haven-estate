import { Dialog, DialogTrigger } from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { User, Mail, Phone, Pencil, Trash2 } from "lucide-react";

export interface Agent {
  id: string;
  name: string;
  number: string;
  email: string;
}

interface AgentListProps {
  agents: Agent[];
  onEdit: (agent: Agent) => void;
  onDelete: (agent: Agent) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dialogTrigger: React.ReactNode;
  dialogContent: React.ReactNode;
}

export const AgentList = ({
  agents,
  onEdit,
  onDelete,
  open,
  onOpenChange,
  dialogTrigger,
  dialogContent,
}: AgentListProps) => {
  return (
    <div className="space-y-6">
      {/* Header with Add Button */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-haven-navy text-lg">Current Agents</h3>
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
              className="group flex items-center gap-4 p-4 bg-gradient-to-r from-haven-mist to-white rounded-xl border border-haven-navy/10 hover:border-haven-navy/30 hover:shadow-lg hover:shadow-haven-navy/5 transition-all duration-300"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Avatar */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-haven-action to-haven-navy flex items-center justify-center shadow-sm group-hover:shadow-haven-navy/40 transition-all duration-300">
                <User className="w-6 h-6 text-white" />
              </div>

              {/* Agent Info */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-haven-navy text-base truncate">{agent.name}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                  <span className="flex items-center gap-1.5 text-sm text-haven-muted">
                    <Mail className="w-3.5 h-3.5" />
                    <span className="truncate">{agent.email}</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-haven-muted">
                    <Phone className="w-3.5 h-3.5" />
                    {agent.number}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" aria-label={"Edit " + agent.name} onClick={() => onEdit(agent)}>
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" aria-label={"Delete " + agent.name} onClick={() => onDelete(agent)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 px-6 bg-haven-mist rounded-xl border-2 border-dashed border-haven-navy/20 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-haven-deep/10 flex items-center justify-center mb-4">
            <User className="w-8 h-8 text-haven-muted" />
          </div>
          <p className="text-haven-muted text-center font-medium">
            No agents added yet
          </p>
          <p className="text-haven-muted text-sm text-center mt-1">
            Click &quot;Add Agent&quot; to get started
          </p>
        </div>
      )}
    </div>
  );
};
