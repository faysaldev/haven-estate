"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import {
  PlusCircle,
  Settings,
  FileText,
  Users,
  Shield,
  Sparkles,
} from "lucide-react";
import { PolicyForm } from "@/src/components/settings/PolicyForm";
import { AgentList } from "@/src/components/settings/AgentList";
import { AgentForm } from "@/src/components/settings/AgentForm";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import {
  useCreateAgentsMutation,
  useGetAgentsQuery,
  useGetPrivacyPolicyQuery,
  useGetTermsConditionsQuery,
  useUpdatePrivacyPolicyMutation,
  useUpdateTermsConditionsMutation,
} from "@/src/redux/features/Admin/Generals/generalApi";
import { Agents } from "@/src/types/admin.type";
import { toast } from "sonner";

const GeneralSettings = () => {
  const { data: allAgents } = useGetAgentsQuery();
  const { data: privacyPolicyData } = useGetPrivacyPolicyQuery();
  const { data: termsConditionsData } = useGetTermsConditionsQuery();

  const [createAgents, { isLoading: isCreatingAgent }] = useCreateAgentsMutation();
  const [updatePrivacyPolicy, { isLoading: isSavingPrivacy }] = useUpdatePrivacyPolicyMutation();
  const [updateTermsConditions, { isLoading: isSavingTerms }] = useUpdateTermsConditionsMutation();

  const [privacyDraft, setPrivacyPolicy] = useState<string>();
  const [termsDraft, setTermsConditions] = useState<string>();
  const privacyPolicy = privacyDraft ?? privacyPolicyData ?? "";
  const termsConditions = termsDraft ?? termsConditionsData ?? "";

  const [isAgentDialogOpen, setIsAgentDialogOpen] = useState(false);
  const [agentName, setAgentName] = useState("");
  const [agentNumber, setAgentNumber] = useState("");
  const [agentEmail, setAgentEmail] = useState("");

  const agents =
    allAgents?.map((agent: Agents) => ({
      id: agent._id,
      name: agent.name,
      number: agent.number,
      email: agent.email,
    })) ?? [];

  const handleSavePrivacyPolicy = async () => {
    if (!privacyPolicy.trim()) {
      toast.error("Please enter privacy policy content");
      return;
    }

    try {
      await updatePrivacyPolicy({ privacy: privacyPolicy }).unwrap();
      toast.success("Privacy Policy updated successfully");
    } catch {
      toast.error("Failed to update privacy policy");
    }
  };

  const handleSaveTermsConditions = async () => {
    if (!termsConditions.trim()) {
      toast.error("Please enter terms & conditions content");
      return;
    }

    try {
      await updateTermsConditions({ terms: termsConditions }).unwrap();
      toast.success("Terms & Conditions updated successfully");
    } catch {
      toast.error("Failed to update terms & conditions");
    }
  };

  const handleAddAgent = async () => {
    if (!agentName || !agentNumber || !agentEmail) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      await createAgents({
        name: agentName,
        number: agentNumber,
        email: agentEmail,
      }).unwrap();

      toast.success("Agent added successfully");
      handleCancel();
    } catch {
      toast.error("Failed to add agent");
    }
  };

  const handleCancel = () => {
    setAgentName("");
    setAgentNumber("");
    setAgentEmail("");
    setIsAgentDialogOpen(false);
  };

  const agentDialogTrigger = (
    <Button className="flex items-center gap-2 bg-gradient-to-r from-[#235C47] to-[#1a4a38] hover:shadow-lg hover:shadow-[#235C47]/30 text-white rounded-xl px-6 py-3 h-auto transition-all duration-300">
      <PlusCircle className="w-5 h-5" />
      Add Agent
    </Button>
  );

  const agentDialogContent = (
    <DialogContent className="sm:max-w-[425px] rounded-2xl border border-[#235C47]/10">
      <DialogHeader className="border-b border-[#235C47]/10 pb-4">
        <DialogTitle className="text-xl font-sans text-[#235C47]">Add New Agent</DialogTitle>
      </DialogHeader>
      <AgentForm
        isSaving={isCreatingAgent}
        agentName={agentName}
        agentNumber={agentNumber}
        agentEmail={agentEmail}
        onNameChange={setAgentName}
        onNumberChange={setAgentNumber}
        onEmailChange={setAgentEmail}
        onAddAgent={handleAddAgent}
        onCancel={handleCancel}
      />
    </DialogContent>
  );

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#235C47] to-[#1a4a38] rounded-2xl p-8 text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />

        <div className="relative z-10 flex items-center gap-4">
          <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
            <Settings className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-sans font-bold">General Settings</h1>
            <p className="text-white/70 mt-1">Manage site policies and agents</p>
          </div>
        </div>
      </div>

      {/* Privacy Policy */}
      <div className="group relative bg-white rounded-2xl border border-[#235C47]/10 overflow-hidden hover:border-[#235C47]/30 transition-all duration-500 hover:shadow-xl hover:shadow-[#235C47]/5">
        {/* Decorative gradient line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#235C47] via-[#3d8b6e] to-[#235C47] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="p-6 border-b border-[#235C47]/10 bg-gradient-to-br from-[#F9F7F6] to-white">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="p-3 bg-gradient-to-br from-[#235C47] to-[#1a4a38] rounded-2xl shadow-lg shadow-[#235C47]/20 group-hover:shadow-[#235C47]/40 transition-all duration-300">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-sans font-bold text-[#235C47]">Privacy Policy</h2>
                <Sparkles className="w-4 h-4 text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <p className="text-sm text-[#235C47]/60 mt-0.5">Protect your users with clear privacy guidelines</p>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-emerald-700">Active</span>
            </div>
          </div>
        </div>
        <div className="p-6">
          <PolicyForm
            title="Privacy Policy"
            isSaving={isSavingPrivacy}
            content={privacyPolicy}
            placeholder="Enter privacy policy content here..."
            onSave={handleSavePrivacyPolicy}
            onChange={setPrivacyPolicy}
          />
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="group relative bg-white rounded-2xl border border-[#235C47]/10 overflow-hidden hover:border-[#235C47]/30 transition-all duration-500 hover:shadow-xl hover:shadow-[#235C47]/5">
        {/* Decorative gradient line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1a4a38] via-[#235C47] to-[#1a4a38] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="p-6 border-b border-[#235C47]/10 bg-gradient-to-br from-[#F9F7F6] to-white">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="p-3 bg-gradient-to-br from-[#235C47] to-[#1a4a38] rounded-2xl shadow-lg shadow-[#235C47]/20 group-hover:shadow-[#235C47]/40 transition-all duration-300">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-sans font-bold text-[#235C47]">Terms & Conditions</h2>
                <Sparkles className="w-4 h-4 text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <p className="text-sm text-[#235C47]/60 mt-0.5">Define the rules for using your platform</p>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-xl">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-blue-700">Active</span>
            </div>
          </div>
        </div>
        <div className="p-6">
          <PolicyForm
            title="Terms & Conditions"
            isSaving={isSavingTerms}
            content={termsConditions}
            placeholder="Enter terms & conditions content here..."
            onSave={handleSaveTermsConditions}
            onChange={setTermsConditions}
          />
        </div>
      </div>

      {/* Agents */}
      <div className="group relative bg-white rounded-2xl border border-[#235C47]/10 overflow-hidden hover:border-[#235C47]/30 transition-all duration-500 hover:shadow-xl hover:shadow-[#235C47]/5 mb-8">
        {/* Decorative gradient line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-[#235C47] to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="p-6 border-b border-[#235C47]/10 bg-gradient-to-br from-[#F9F7F6] to-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="p-3 bg-gradient-to-br from-[#235C47] to-[#1a4a38] rounded-2xl shadow-lg shadow-[#235C47]/20 group-hover:shadow-[#235C47]/40 transition-all duration-300">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-sans font-bold text-[#235C47]">Agents</h2>
                  <Sparkles className="w-4 h-4 text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <p className="text-sm text-[#235C47]/60 mt-0.5">Manage your property agents</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#235C47]/10 to-[#235C47]/5 border border-[#235C47]/20 rounded-xl">
              <div className="w-2 h-2 bg-[#235C47] rounded-full" />
              <span className="text-sm font-semibold text-[#235C47]">{agents.length} {agents.length === 1 ? 'agent' : 'agents'}</span>
            </div>
          </div>
        </div>
        <div className="p-6 pb-8">
          <AgentList
            agents={agents}
            open={isAgentDialogOpen}
            onOpenChange={(open) => {
              if (open) setIsAgentDialogOpen(true);
              else if (!isCreatingAgent) handleCancel();
            }}
            dialogTrigger={agentDialogTrigger}
            dialogContent={agentDialogContent}
          />
        </div>
      </div>
    </div>
  );
};

export default GeneralSettings;
