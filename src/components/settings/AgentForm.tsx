import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";

interface AgentFormProps {
  isSaving: boolean;
  isEditing: boolean;
  agentName: string;
  agentNumber: string;
  agentEmail: string;
  onNameChange: (value: string) => void;
  onNumberChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onAddAgent: () => void;
  onCancel: () => void;
}

export const AgentForm = ({ isSaving, isEditing, agentName, agentNumber, agentEmail, onNameChange, onNumberChange, onEmailChange, onAddAgent, onCancel }: AgentFormProps) => {
  const isFormValid = agentName.trim() && agentNumber.length >= 10 && agentNumber.length <= 15 && agentEmail.trim();
  
  return (
    <div className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="agentName">Agent Name</Label>
        <Input
          id="agentName"
          value={agentName}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="Enter agent name"
          className="bg-haven-mist"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="agentNumber">Phone Number</Label>
        <Input
          id="agentNumber"
          value={agentNumber}
          onChange={(e) => onNumberChange(e.target.value)}
          placeholder="Enter phone number"
          className="bg-haven-mist"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="agentEmail">Email</Label>
        <Input
          id="agentEmail"
          type="email"
          value={agentEmail}
          onChange={(e) => onEmailChange(e.target.value)}
          placeholder="Enter email address"
          className="bg-haven-mist"
        />
      </div>
      <div className="flex justify-end space-x-3 pt-2">
        <Button
          variant="outline"
          disabled={isSaving}
          onClick={onCancel}
          className="border-haven-action text-haven-navy"
        >
          Cancel
        </Button>
        <Button
          onClick={onAddAgent}
          className="bg-haven-action hover:bg-haven-deep/90"
          disabled={!isFormValid || isSaving}
        >
          {isSaving ? "Saving…" : isEditing ? "Save Changes" : "Add Agent"}
        </Button>
      </div>
    </div>
  );
};