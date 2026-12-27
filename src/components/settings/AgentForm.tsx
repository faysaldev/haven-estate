"use client";

import { Mail, Phone, UserRound, UserRoundPlus, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { FormModal } from "@/src/components/dashboard/FormModal";
import { field } from "@/src/components/leads/fields";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useCreateAgentsMutation, useUpdateAgentMutation } from "@/src/redux/features/Admin/Generals/generalApi";
import type { Agents } from "@/src/types/admin.type";
import { apiError } from "@/src/utils/apiError";

export function AgentForm({ open, agent, onClose }: { open: boolean; agent?: Agents; onClose: () => void }) {
  const [create, { isLoading: creating }] = useCreateAgentsMutation();
  const [update, { isLoading: updating }] = useUpdateAgentMutation();

  const submit = async (form: FormData) => {
    const [name, number, email] = ["name", "number", "email"].map((key) => String(form.get(key)).trim());
    if (!name) return toast.error("Enter the agent's name.");
    if (!/^\+?[\d\s()-]+$/.test(number) || number.length < 10 || number.length > 15)
      return toast.error("Enter a phone number of 10 to 15 characters, using digits.");
    try {
      if (agent) await update({ id: agent._id, name, number, email }).unwrap();
      else await create({ name, number, email }).unwrap();
      toast.success(agent ? "Agent updated" : "Agent added");
      onClose();
    } catch (error) {
      toast.error(apiError(error, "Could not save this agent. Check the details and try again."));
    }
  };

  return (
    <FormModal
      icon={agent ? UserRound : UserRoundPlus} title={agent ? "Edit Agent" : "Add New Agent"} text="Buyers see these details on the agent's properties"
      button={agent ? "Save Changes" : "Add Agent"} busy={creating || updating} open={open} onSubmit={submit} onClose={onClose}
    >
      <Field icon={UserRound} name="name" label="Full name" maxLength={100} placeholder="For example, Rahim Khan" defaultValue={agent?.name} />
      <Field icon={Phone} name="number" label="Phone number" type="tel" minLength={10} maxLength={15} placeholder="For example, 01700000000" defaultValue={agent?.number} />
      <Field icon={Mail} name="email" label="Email" type="email" placeholder="name@example.com" defaultValue={agent?.email} />
    </FormModal>
  );
}

function Field({ icon: Icon, name, label, ...props }: React.ComponentProps<"input"> & { icon: LucideIcon; name: string; label: string }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={"agent-" + name} className="text-haven-navy">{label} *</Label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-haven-muted" />
        <Input id={"agent-" + name} name={name} required autoComplete="off" className={field + " pl-11"} {...props} />
      </div>
    </div>
  );
}
