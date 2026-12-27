import { Button } from "@/src/components/ui/button";
import { Textarea } from "@/src/components/ui/textarea";
import { Save, Loader2 } from "lucide-react";

interface PolicyFormProps {
  title: string;
  content: string;
  placeholder: string;
  isSaving: boolean;
  onSave: () => void;
  onChange: (content: string) => void;
}

export const PolicyForm = ({ title, isSaving, content, placeholder, onSave, onChange }: PolicyFormProps) => {
  return (
    <div className="space-y-6">
      <Textarea
        aria-label={title}
        value={content}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-[200px] bg-haven-mist border-2 border-haven-navy/20 rounded-xl focus:border-glass-blue focus:ring-2 focus:ring-glass-blue/20 transition-all duration-300 resize-none"
      />
      <div className="pb-4">
        <Button
          onClick={onSave}
          disabled={isSaving}
          className="bg-haven-action hover:bg-haven-navy hover:shadow-lg hover:shadow-haven-navy/30 hover:scale-105 active:scale-95 transition-all duration-300 rounded-xl px-6 py-2.5 h-auto"
        >
          {isSaving ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          {isSaving ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  );
};