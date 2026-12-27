import { format } from "date-fns";

// Deals and payments use BDT. Listing prices and booking advances stay in USD.
export const money = (amount: number) =>
  "BDT " + amount.toLocaleString("en-IN", { minimumFractionDigits: amount % 1 ? 2 : 0, maximumFractionDigits: 2 });
// 1,50,00,000 becomes 1.5Cr.
export const shortMoney = (amount: number) =>
  amount.toLocaleString("en-IN", { notation: "compact", maximumFractionDigits: 1 });

// Due dates are plain days, so read them as local days and never shift them.
export const showDay = (day: string) => format(new Date(day + "T00:00"), "d MMM yyyy");
export const showMonth = (month: string, pattern = "MMM yyyy") => format(new Date(month + "-01T00:00"), pattern);
// The business day in Bangladesh, the same day the server uses.
export const todayKey = () => new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString().slice(0, 10);

export const unitName = (unit?: { title: string; unitNumber?: string; project?: { name: string } | null } | null) =>
  !unit ? "Unit removed" : unit.project ? `${unit.project.name}, ${unit.unitNumber ? "Unit " + unit.unitNumber : unit.title}` : unit.title;

type Row = Record<string, string | number>;
const cell = (value: string | number) => {
  // A spreadsheet would run text that starts like a formula.
  const text = typeof value === "string" && /^[=+\-@\t\r]/.test(value) ? "'" + value : String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};
export const toCsv = (rows: Row[]) =>
  [Object.keys(rows[0]), ...rows.map((row) => Object.values(row))].map((row) => row.map(cell).join(",")).join("\r\n");

export function downloadCsv(name: string, rows: Row[]) {
  // The first character tells Excel the file is UTF-8, so Bangla names stay readable.
  const url = URL.createObjectURL(new Blob(["\ufeff" + toCsv(rows)], { type: "text/csv" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: name });
  link.click();
  URL.revokeObjectURL(url);
}
