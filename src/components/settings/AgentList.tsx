"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2, Users } from "lucide-react";
import { ConfirmDialog, type Confirmation } from "@/src/components/dashboard/ConfirmDialog";
import { PageState } from "@/src/components/dashboard/PageBanner";
import { RowsSkeleton } from "@/src/components/dashboard/skeletons";
import { ContactLinks } from "@/src/components/leads/fields";
import { Section } from "@/src/components/profile/ProfileSections";
import { AgentForm } from "@/src/components/settings/AgentForm";
import { Button } from "@/src/components/ui/button";
import { useDeleteAgentMutation, useGetAgentsQuery } from "@/src/redux/features/Admin/Generals/generalApi";
import type { Agents } from "@/src/types/admin.type";

export function AgentList() {
  const { data: agents, isFetching, refetch } = useGetAgentsQuery();
  const [deleteAgent] = useDeleteAgentMutation();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Agents>();
  const [ask, setAsk] = useState<Confirmation>();
  const edit = (agent?: Agents) => {
    setEditing(agent);
    setOpen(true);
  };

  return (
    <Section
      title="Agents" text={agents?.length ? `${agents.length} ${agents.length === 1 ? "person" : "people"} shown as the contact on your properties` : "The contact people shown on your properties"}
      actions={<Button className="rounded-xl px-6" onClick={() => edit()}><Plus /> Add Agent</Button>}
    >
      {!agents ? <PageState loading={isFetching} skeleton={<RowsSkeleton action />} message="Agents could not be loaded." onRetry={refetch} /> : !agents.length ? (
        <div className="flex flex-col items-center rounded-xl border-2 border-dashed border-haven-navy/20 bg-haven-mist/50 px-6 py-12 text-center">
          <Users className="mb-3 size-10 text-haven-muted" />
          <p className="font-semibold text-haven-navy">No agents yet</p>
          <p className="text-sm text-haven-muted">Add an agent, then choose them when you add a property.</p>
        </div>
      ) : (
        <ul className="divide-y divide-haven-navy/10">
          {agents.map((agent) => (
            <li key={agent._id} className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0">
              <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-haven-navy font-semibold text-white">
                {agent.name.trim().charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1 basis-52 space-y-0.5">
                <p className="font-semibold text-haven-navy wrap-anywhere">{agent.name}</p>
                <ContactLinks email={agent.email} phone={agent.number} />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" aria-label={"Edit " + agent.name} onClick={() => edit(agent)}><Pencil /></Button>
                <Button
                  variant="outline" size="sm" aria-label={"Delete " + agent.name}
                  onClick={() => setAsk({
                    title: "Delete this agent?", text: "They can no longer be chosen for a property. This cannot be undone.",
                    button: "Delete", done: "Agent deleted", about: { name: agent.name, note: agent.email },
                    run: () => deleteAgent(agent._id).unwrap(),
                  })}
                >
                  <Trash2 />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <AgentForm open={open} agent={editing} onClose={() => setOpen(false)} />
      <ConfirmDialog ask={ask} onClose={() => setAsk(undefined)} />
    </Section>
  );
}
