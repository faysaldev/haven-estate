"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import {
  PlusCircle,
  Settings,
  FileText,
  Users,
  Save,
  Loader2,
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
  const { data: allAgents } = useGetAgentsQuery({});
  const { data: privacyPolicyData } = useGetPrivacyPolicyQuery({});
  const { data: termsConditionsData } = useGetTermsConditionsQuery({});

  const [createAgents, { isLoading: isCreatingAgent }] = useCreateAgentsMutation();
  const [updatePrivacyPolicy, { isLoading: isSavingPrivacy }] = useUpdatePrivacyPolicyMutation();
  const [updateTermsConditions, { isLoading: isSavingTerms }] = useUpdateTermsConditionsMutation();

  const [privacyPolicy, setPrivacyPolicy] = useState(
    privacyPolicyData?.privacy ?? ""
  );
  const [termsConditions, setTermsConditions] = useState(
    termsConditionsData?.terms ?? ""
  );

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
        <DialogTitle className="text-xl font-serif text-[#235C47]">Add New Agent</DialogTitle>
      </DialogHeader>
      <AgentForm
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
            <h1 className="text-3xl md:text-4xl font-serif font-bold">General Settings</h1>
            <p className="text-white/70 mt-1">Manage site policies and agents</p>
          </div>
        </div>
      </div>

      {/* Privacy Policy */}
      <div className="bg-white rounded-2xl border border-[#235C47]/10 overflow-hidden">
        <div className="p-6 border-b border-[#235C47]/10 bg-[#F9F7F6]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#235C47]/10 rounded-xl">
                <FileText className="w-5 h-5 text-[#235C47]" />
              </div>
              <div>
                <h2 className="text-xl font-serif font-bold text-[#235C47]">Privacy Policy</h2>
                <p className="text-sm text-[#235C47]/60">Manage your site&apos;s privacy policy</p>
              </div>
            </div>
            <button
              onClick={handleSavePrivacyPolicy}
              disabled={isSavingPrivacy}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300 disabled:opacity-50"
            >
              {isSavingPrivacy ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {isSavingPrivacy ? "Saving..." : "Save Policy"}
            </button>
          </div>
        </div>
        <div className="p-6">
          <PolicyForm
            title=""
            content={privacyPolicy}
            placeholder="Enter privacy policy content here..."
            onSave={handleSavePrivacyPolicy}
            onChange={setPrivacyPolicy}
          />
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="bg-white rounded-2xl border border-[#235C47]/10 overflow-hidden">
        <div className="p-6 border-b border-[#235C47]/10 bg-[#F9F7F6]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#235C47]/10 rounded-xl">
                <FileText className="w-5 h-5 text-[#235C47]" />
              </div>
              <div>
                <h2 className="text-xl font-serif font-bold text-[#235C47]">Terms & Conditions</h2>
                <p className="text-sm text-[#235C47]/60">Manage your site&apos;s terms of service</p>
              </div>
            </div>
            <button
              onClick={handleSaveTermsConditions}
              disabled={isSavingTerms}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300 disabled:opacity-50"
            >
              {isSavingTerms ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {isSavingTerms ? "Saving..." : "Save Terms"}
            </button>
          </div>
        </div>
        <div className="p-6">
          <PolicyForm
            title=""
            content={termsConditions}
            placeholder="Enter terms & conditions content here..."
            onSave={handleSaveTermsConditions}
            onChange={setTermsConditions}
          />
        </div>
      </div>

      {/* Agents */}
      <div className="bg-white rounded-2xl border border-[#235C47]/10 overflow-hidden">
        <div className="p-6 border-b border-[#235C47]/10 bg-[#F9F7F6]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#235C47]/10 rounded-xl">
                <Users className="w-5 h-5 text-[#235C47]" />
              </div>
              <div>
                <h2 className="text-xl font-serif font-bold text-[#235C47]">Agents</h2>
                <p className="text-sm text-[#235C47]/60">Manage your property agents</p>
              </div>
            </div>
            <div className="px-3 py-1 bg-[#235C47]/10 rounded-full">
              <span className="text-sm font-medium text-[#235C47]">{agents.length} agents</span>
            </div>
          </div>
        </div>
        <div className="p-6">
          <AgentList
            agents={agents}
            onAddAgent={() => setIsAgentDialogOpen(true)}
            dialogTrigger={agentDialogTrigger}
            dialogContent={agentDialogContent}
          />
        </div>
      </div>
    </div>
  );
};

export default GeneralSettings;
