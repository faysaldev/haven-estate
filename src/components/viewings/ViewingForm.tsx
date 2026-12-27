"use client";

import { useState } from "react";
import { toast } from "sonner";
import { field, Picker, type Option } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useAddViewingMutation, useGetViewableListingsQuery } from "@/src/redux/features/Admin/Bookings/bookings";
import { apiError } from "@/src/utils/apiError";

export function ViewingForm({ day, onDone }: { day: string; onDone: () => void }) {
  const [listing, setListing] = useState<Option>();
  const [search, setSearch] = useState("");
  const { data, isFetching } = useGetViewableListingsQuery(search || undefined, { skip: !!listing });
  const [add, { isLoading }] = useAddViewingMutation();

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!listing) return toast.error("Choose a property.");
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    try {
      await add({
        name: text("name"), phone: text("phone"), email: text("email"), property_id: listing.id,
        view_date: text("view_date"), view_time: text("view_time"),
      }).unwrap();
      toast.success("Viewing added");
      onDone();
    } catch (error) {
      toast.error(apiError(error, "Could not add this viewing. Try again."));
    }
  };

  const input = (name: string, label: string, props: React.ComponentProps<"input">) => (
    <div className="space-y-2">
      <Label htmlFor={"viewing-" + name}>{label}{props.required && " *"}</Label>
      <Input id={"viewing-" + name} name={name} className={field} {...props} />
    </div>
  );
  return (
    <form onSubmit={submit} className="space-y-4">
      <Picker
        label="Property" chosen={listing} loading={isFetching} onSearch={setSearch} onChoose={setListing}
        options={(data ?? []).map(({ _id, title, location }) => ({ id: _id, label: title, note: location }))}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {input("view_date", "Date", { type: "date", required: true, defaultValue: day })}
        {input("view_time", "Time", { type: "time", required: true })}
      </div>
      {input("name", "Customer name", { required: true, maxLength: 120 })}
      <div className="grid gap-4 sm:grid-cols-2">
        {input("phone", "Phone number", { type: "tel", required: true, minLength: 7, maxLength: 40 })}
        {input("email", "Email", { type: "email" })}
      </div>
      <p className="text-sm text-haven-muted">The customer is also added to your leads, unless they are there already.</p>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" disabled={isLoading} onClick={onDone}>Cancel</Button>
        <Button type="submit" disabled={isLoading}>{isLoading ? "Saving…" : "Add Viewing"}</Button>
      </div>
    </form>
  );
}
