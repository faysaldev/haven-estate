"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Pencil, Plus, UserCheck } from "lucide-react";
import { toast } from "sonner";
import { DealForm } from "@/src/components/finance/DealForm";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { CardListSkeleton } from "@/src/components/dashboard/skeletons";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { ContactLinks, field, FormDialog, fresh, LeadLink, panel, SearchBox } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { useGetCustomersQuery, useUpdateCustomerMutation } from "@/src/redux/features/Admin/Leads/leadsApi";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import type { Customer } from "@/src/types/lead.type";
import { apiError } from "@/src/utils/apiError";
import { isManager } from "@/src/utils/roles";

export default function CustomersManagement() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Customer>();
  const { currentData, isFetching, refetch } = useGetCustomersQuery({ page, limit: 10, search: search || undefined }, fresh);
  const [selling, setSelling] = useState<Customer>();
  const manages = isManager(useAppSelector(selectCurrentUser)?.role);
  const close = () => setEditing(undefined);

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={UserCheck}
        title="Customers"
        description="People who bought or rented through you"
        count={{ label: "Total Customers", value: currentData?.pagination.totalItems }} loading={isFetching}
      />
      <SearchBox
        label="Search name, phone or email" value=""
        onSearch={(text) => {
          setSearch(text);
          setPage(1);
        }}
      />
      {!currentData ? (
        <PageState loading={isFetching} skeleton={<CardListSkeleton />} message="Customers could not be loaded." onRetry={refetch} />
      ) : !currentData.data.length ? (
        <p className={panel + " p-16 text-center text-haven-muted"}>
          {search ? "No customers match." : "No customers yet. Convert a lead to add the first one."}
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-4">
          {currentData.data.map((customer) => (
            <li key={customer._id} className={panel + " flex flex-col gap-4 p-5 xl:flex-row xl:items-center"}>
              <div className="min-w-0 flex-1 space-y-1">
                <h2 className="font-semibold text-haven-navy wrap-anywhere">{customer.name}</h2>
                <ContactLinks phone={customer.phone} email={customer.email} />
                {customer.address && <p className="text-sm text-haven-muted wrap-anywhere">{customer.address}</p>}
                {customer.notes && <p className="whitespace-pre-line text-sm text-haven-navy wrap-anywhere">{customer.notes}</p>}
              </div>
              <div className="space-y-1 text-sm text-haven-muted xl:w-64">
                <p>Customer since {format(new Date(customer.createdAt), "d MMM yyyy")}</p>
                {customer.leads.map((lead) => (
                  <p key={lead._id}>
                    <LeadLink id={lead._id}>{lead.property?.title ?? "Lead history"}</LeadLink>
                    {lead.assignedTo && " · " + lead.assignedTo.name}
                  </p>
                ))}
              </div>
              <div className="flex gap-2">
                {manages && (
                  <Button size="sm" aria-label={"New deal for " + customer.name} onClick={() => setSelling(customer)}><Plus /> New Deal</Button>
                )}
                <Button variant="outline" size="sm" aria-label={"Edit " + customer.name} onClick={() => setEditing(customer)}>
                  <Pencil /> Edit
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <PageControls page={page} totalPages={currentData?.pagination.totalPages ?? 0} onChange={setPage} />
      <FormDialog title="Edit Customer" open={!!editing} onClose={close}>
        {editing && <CustomerForm customer={editing} onDone={close} />}
      </FormDialog>
      <FormDialog title="New Deal" open={!!selling} onClose={() => setSelling(undefined)} wide>
        {selling && <DealForm customer={selling} onCancel={() => setSelling(undefined)} />}
      </FormDialog>
    </div>
  );
}

function CustomerForm({ customer, onDone }: { customer: Customer; onDone: () => void }) {
  const [save, { isLoading }] = useUpdateCustomerMutation();
  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
        try {
          await save({ id: customer._id, data }).unwrap();
          toast.success("Customer updated");
          onDone();
        } catch (error) {
          toast.error(apiError(error, "Could not save this customer. Try again."));
        }
      }}
    >
      {([
        ["name", "Full name *", { required: true, maxLength: 120 }],
        ["phone", "Phone number", { type: "tel", minLength: 7, maxLength: 40 }],
        ["email", "Email", { type: "email" }],
        ["address", "Address", { maxLength: 500 }],
      ] as const).map(([name, label, props]) => (
        <div key={name} className="space-y-2">
          <Label htmlFor={"customer-" + name}>{label}</Label>
          <Input id={"customer-" + name} name={name} defaultValue={customer[name]} className={field} {...props} />
        </div>
      ))}
      <div className="space-y-2">
        <Label htmlFor="customer-notes">Notes</Label>
        <Textarea id="customer-notes" name="notes" defaultValue={customer.notes} maxLength={5000} className={field} />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" disabled={isLoading} onClick={onDone}>Cancel</Button>
        <Button type="submit" disabled={isLoading}>{isLoading ? "Saving…" : "Save Changes"}</Button>
      </div>
    </form>
  );
}
