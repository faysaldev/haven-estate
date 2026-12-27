"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Choice, field, SearchBox } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { useCreateDealMutation, useGetSaleUnitsQuery, usePreviewScheduleQuery } from "@/src/redux/features/Admin/Finance/financeApi";
import { useGetCustomersQuery, useGetLeadStaffQuery } from "@/src/redux/features/Admin/Leads/leadsApi";
import type { Terms } from "@/src/types/finance.type";
import { apiError } from "@/src/utils/apiError";
import { money, showDay, todayKey, unitName } from "@/src/utils/finance";

interface Option { id: string; label: string; note?: string }

function Picker({ label, chosen, options, loading, onSearch, onChoose }: {
  label: string; chosen?: Option; options: Option[]; loading: boolean; onSearch: (text: string) => void; onChoose: (option?: Option) => void;
}) {
  if (chosen) return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-haven-navy">{label}</p>
      <div className="flex items-center justify-between gap-3 rounded-xl bg-haven-mist p-3 text-sm text-haven-navy">
        <span className="wrap-anywhere">{chosen.label} {chosen.note && <span className="text-haven-muted">· {chosen.note}</span>}</span>
        <Button type="button" size="sm" variant="outline" onClick={() => onChoose(undefined)}>Change</Button>
      </div>
    </div>
  );
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-haven-navy">{label} *</p>
      <SearchBox label={"Search " + label.toLowerCase()} value="" onSearch={onSearch} />
      <ul className="max-h-40 divide-y divide-haven-navy/10 overflow-y-auto rounded-xl border border-haven-navy/10">
        {!options.length && <li className="p-3 text-sm text-haven-muted">{loading ? "Loading…" : "Nothing found."}</li>}
        {options.map((option) => (
          <li key={option.id}>
            <button type="button" className="w-full p-3 text-left text-sm text-haven-navy wrap-anywhere hover:bg-haven-mist" onClick={() => onChoose(option)}>
              {option.label} {option.note && <span className="text-haven-muted">· {option.note}</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const every = { 1: "Every month", 2: "Every 2 months", 3: "Every 3 months", 6: "Every 6 months", 12: "Every year" };
const nextMonth = (day: string) => {
  const [year, month, date] = day.split("-").map(Number);
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(date, last))).toISOString().slice(0, 10);
};
const start = () => ({
  price: "", discount: "", downPayment: "", downPaymentDate: todayKey(), installments: "12", firstDueDate: nextMonth(todayKey()),
  commissionRate: "", lateFee: "", graceDays: "7", notes: "",
});
type Fields = ReturnType<typeof start>;

export function DealForm({ customer: given, onCancel }: { customer?: { _id: string; name: string }; onCancel: () => void }) {
  const router = useRouter();
  const [customer, setCustomer] = useState<Option | undefined>(given && { id: given._id, label: given.name });
  const [unit, setUnit] = useState<Option>();
  const [customerSearch, setCustomerSearch] = useState("");
  const [unitSearch, setUnitSearch] = useState("");
  const [values, setValues] = useState(start);
  const [everyMonths, setEveryMonths] = useState("1");
  const [agent, setAgent] = useState("none");
  const [markSold, setMarkSold] = useState("yes");
  const customers = useGetCustomersQuery({ page: 1, limit: 20, search: customerSearch || undefined }, { skip: !!customer });
  const units = useGetSaleUnitsQuery(unitSearch || undefined, { skip: !!unit });
  const { data: staff } = useGetLeadStaffQuery();
  const [create, { isLoading }] = useCreateDealMutation();

  const terms: Terms = {
    price: Number(values.price), discount: Number(values.discount), downPayment: Number(values.downPayment),
    downPaymentDate: values.downPaymentDate, installments: Number(values.installments), everyMonths: Number(everyMonths),
    ...(Number(values.installments) > 0 && { firstDueDate: values.firstDueDate }),
  };
  // Ask the server for the schedule once typing pauses, so what is shown is what gets saved.
  const wanted = JSON.stringify(terms);
  const [asked, setAsked] = useState(wanted);
  useEffect(() => {
    const timer = setTimeout(() => setAsked(wanted), 400);
    return () => clearTimeout(timer);
  }, [wanted]);
  const ready = !!values.price && !!terms.downPaymentDate;
  const preview = usePreviewScheduleQuery(JSON.parse(asked) as Terms, { skip: !ready || asked !== wanted });

  const input = (name: keyof Fields, label: string, props: React.ComponentProps<typeof Input> = {}) => (
    <div className="space-y-2">
      <Label htmlFor={"deal-" + name}>{label}</Label>
      <Input
        id={"deal-" + name} type="number" min={0} step="0.01" inputMode="decimal" className={field} {...props}
        value={values[name]} onChange={(event) => setValues((old) => ({ ...old, [name]: event.target.value }))}
      />
    </div>
  );

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!customer || !unit) return toast.error(customer ? "Choose a unit." : "Choose a customer.");
    try {
      const deal = await create({
        ...terms, customer: customer.id, property: unit.id, markSold: markSold === "yes", ...(agent !== "none" && { agent }),
        commissionRate: Number(values.commissionRate), lateFee: Number(values.lateFee), graceDays: Number(values.graceDays),
        notes: values.notes.trim(),
      }).unwrap();
      toast.success(`Deal ${deal.number} created`);
      router.push("/admin/deals/" + deal._id);
    } catch (error) {
      toast.error(apiError(error, "Could not create this deal. Try again."));
    }
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <Picker
        label="Customer" chosen={customer} loading={customers.isFetching} onSearch={setCustomerSearch} onChoose={setCustomer}
        options={(customers.currentData?.data ?? []).map((item) => ({ id: item._id, label: item.name, note: item.phone || item.email }))}
      />
      <Picker
        label="Unit" chosen={unit} loading={units.isFetching} onSearch={setUnitSearch} onChoose={setUnit}
        options={(units.currentData ?? []).map((item) => ({
          id: item._id, label: unitName(item), note: "listed at $" + item.price.toLocaleString("en-US"),
        }))}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {input("price", "Price (BDT) *", { required: true, min: 1 })}
        {input("discount", "Discount (BDT)")}
        {input("downPayment", "Down payment (BDT) *", { required: true })}
        {input("downPaymentDate", "Down payment due *", { type: "date", required: true, step: undefined, min: undefined })}
        {input("installments", "Number of installments *", { required: true, step: 1, max: 240 })}
        <div className="space-y-2">
          <Label>Repeat</Label>
          <Choice label="Repeat" value={everyMonths} options={every} onChange={setEveryMonths} className="w-full" />
        </div>
        {terms.installments > 0 && input("firstDueDate", "First installment due *", { type: "date", required: true, step: undefined, min: values.downPaymentDate })}
        <div className="space-y-2">
          <Label>Unit status</Label>
          <Choice label="Unit status" value={markSold} onChange={setMarkSold} className="w-full"
            options={{ yes: "Mark as sold now", no: "Reserve until the first payment" }} />
        </div>
      </div>

      <section aria-label="Schedule" className="rounded-xl bg-haven-mist p-4 text-sm text-haven-navy">
        {!ready ? <p className="text-haven-muted">Enter the price to see the schedule.</p>
          : preview.isError ? <p role="alert" className="text-red-700">{apiError(preview.error, "The schedule could not be calculated.")}</p>
          : !preview.currentData ? <p className="text-haven-muted">Calculating…</p>
          : (
            <>
              <p className="mb-2 font-semibold">Final price {money(preview.currentData.total)}</p>
              <ol className="max-h-44 space-y-1 overflow-y-auto pr-2">
                {preview.currentData.schedule.map((line) => (
                  <li key={line.no} className="flex justify-between gap-3">
                    <span>{line.label} <span className="text-haven-muted">· {showDay(line.dueDate)}</span></span>
                    <span className="tabular-nums">{money(line.amount)}</span>
                  </li>
                ))}
              </ol>
            </>
          )}
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Sold by</Label>
          <Choice label="Sold by" value={agent} onChange={setAgent} className="w-full"
            options={{ none: "No one", ...Object.fromEntries((staff ?? []).map(({ _id, name }) => [_id, name])) }} />
        </div>
        {input("commissionRate", "Commission (%)", { max: 100, disabled: agent === "none" })}
        {input("lateFee", "Late fee per installment (BDT)")}
        {input("graceDays", "Days allowed after the due date", { step: 1, max: 90 })}
      </div>
      <div className="space-y-2">
        <Label htmlFor="deal-notes">Notes for staff</Label>
        <Textarea id="deal-notes" maxLength={5000} className={field} value={values.notes}
          onChange={(event) => setValues((old) => ({ ...old, notes: event.target.value }))} />
      </div>
      <p className="text-sm text-haven-muted">The price and schedule cannot be edited later. To change them, cancel the deal and create a new one.</p>
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" disabled={isLoading} onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={isLoading || !preview.currentData || asked !== wanted}>{isLoading ? "Creating…" : "Create Deal"}</Button>
      </div>
    </form>
  );
}
