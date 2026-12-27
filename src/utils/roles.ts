export const staffRoles = ["admin", "manager", "agent", "accountant"] as const;
export type StaffRole = (typeof staffRoles)[number];
export type Role = "user" | StaffRole;

export const roleLabels: Record<Role, string> = {
  user: "Buyer",
  admin: "Administrator",
  manager: "Manager",
  agent: "Sales agent",
  accountant: "Accountant",
};

// The API enforces the same rules. This decides which pages and menu items to show.
export const adminPages = {
  "/admin": ["admin", "manager"],
  "/admin/leads": ["admin", "manager", "agent"],
  "/admin/follow-ups": ["admin", "manager", "agent"],
  "/admin/customers": ["admin", "manager", "agent"],
  "/admin/deals": ["admin", "manager", "accountant", "agent"],
  "/admin/payments": ["admin", "manager", "accountant"],
  "/admin/finance": ["admin", "manager", "accountant"],
  "/admin/sold-projects": ["admin", "manager", "accountant"],
  "/admin/projects": ["admin", "manager"],
  "/admin/properties": ["admin", "manager"],
  "/admin/viewings": ["admin", "manager", "agent"],
  "/admin/requests": ["admin", "manager", "agent"],
  "/admin/bookings": ["admin", "manager", "accountant"],
  "/admin/staff": ["admin"],
  "/admin/notifications": [...staffRoles],
  "/admin/general": ["admin"],
  "/admin/profile": ["manager", "agent", "accountant"],
} satisfies Record<string, StaffRole[]>;
export type AdminPage = keyof typeof adminPages;

export const canOpen = (role: Role | undefined, page: AdminPage) =>
  (adminPages[page] as Role[]).includes(role ?? "user");
export const isManager = (role?: Role) => role === "admin" || role === "manager";
export const canApprove = (role?: Role) => role === "admin" || role === "accountant";

// Administrators have their profile inside General.
export const profileFor = (role?: Role): AdminPage => (role === "admin" ? "/admin/general" : "/admin/profile");

export function homeFor(role: Role) {
  if (role === "user") return "/buyer";
  if (role === "agent") return "/admin/leads";
  return role === "accountant" ? "/admin/finance" : "/admin";
}
