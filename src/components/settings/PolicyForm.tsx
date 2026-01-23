import { Button } from "@/src/components/ui/button";
import { Textarea } from "@/src/components/ui/textarea";
import { Save, Loader2 } from "lucide-react";
import { useState } from "react";

interface PolicyFormProps {
  title: string;
  content: string;
  placeholder: string;
  onSave: (content: string) => void;
  onChange: (content: string) => void;
}

export const PolicyForm = ({ title, content, placeholder, onSave, onChange }: PolicyFormProps) => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave(content);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <Textarea
        value={content}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-[200px] bg-[#F9F7F6] border-2 border-[#235C47]/20 rounded-xl focus:border-[#235C47] focus:ring-2 focus:ring-[#235C47]/20 transition-all duration-300 resize-none"
      />
      <div className="pb-4">
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className="bg-gradient-to-r from-[#235C47] to-[#1a4a38] hover:shadow-lg hover:shadow-[#235C47]/30 hover:scale-105 active:scale-95 transition-all duration-300 rounded-xl px-6 py-2.5 h-auto"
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