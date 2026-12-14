"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  AppWindow,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  ChevronRight,
  CircleUser,
  FileText,
  Handshake,
  Inbox,
  KeyRound,
  LayoutDashboard,
  LifeBuoy,
  ListChecks,
  LogOut,
  Menu,
  Plug,
  Receipt,
  ScrollText,
  Search,
  Settings,
  ShieldCheck,
  Star,
  UserPlus,
  UserSquare2,
  Users,
  Wallet,
  X,
} from "lucide-react";

const ICONS = {
  overview: LayoutDashboard,
  departments: Building2,
  employees: Users,
  hiring: UserPlus,
  clients: UserSquare2,
  projects: Briefcase,
  tasks: ListChecks,
  app: AppWindow,
  inbox: Inbox,
  tickets: LifeBuoy,
  reviews: Star,
  notifications: Bell,
  finance: Wallet,
  invoices: Receipt,
  contracts: Handshake,
  documents: FileText,
  monitoring: Activity,
  security: ShieldCheck,
  analytics: BarChart3,
  roles: KeyRound,
  integrations: Plug,
  audit: ScrollText,
  settings: Settings,
} as const;
export type IconKey = keyof typeof ICONS;

export type NavLink = {
  label: string;
  href: string;
  icon: IconKey;
  badge?: number;
  /** Small colored dot (used for app status in the Ecosystem group). */
  dot?: "green" | "amber" | "red" | "violet";
};
export type NavGroup = { label?: string; links: NavLink[] };

const DOTS = { green: "bg-emerald-400", amber: "bg-amber-400", red: "bg-red-400", violet: "bg-sky-300" };

const SEGMENT_LABELS: Record<string, string> = {
  departments: "Departments",
  employees: "Employees",
  hiring: "Hiring",
  jobs: "Roles",
  applications: "Applications",
  clients: "Clients",
  projects: "Projects",
  tasks: "Tasks",
  apps: "Ecosystem",
  inbox: "Inbox",
  tickets: "Support Tickets",
  reviews: "Reviews",
  notifications: "Notifications",
  finance: "Finance",
  expenses: "Expenses",
  subscriptions: "Subscriptions",
  invoices: "Invoices",
  contracts: "Contracts",
  documents: "Documents",
  security: "Security Center",
  analytics: "Company Analytics",
  roles: "Users & Roles",
  audit: "Audit Logs",
  integrations: "Integrations",
  settings: "Settings",
  account: "Account",
  search: "Search",
  new: "New Record",
};

function buildBreadcrumbs(pathname: string): { label: string; href: string }[] {
  const parts = pathname.replace(/^\/admin\/?/, "").split("/").filter(Boolean);
  if (parts.length === 0) return [{ label: "Overview", href: "/admin" }];

  const crumbs: { label: string; href: string }[] = [];
  let acc = "/admin";
  for (const part of parts) {
    acc += `/${part}`;
    const known = SEGMENT_LABELS[part];
    const label = known ?? (part.length > 18 ? "Record Detail" : part.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()));
    crumbs.push({ label, href: acc });
  }
  return crumbs;
}

export default function AdminShell({
  groups,
  user,
  organization,
  unread,
  logout,
  children,
}: {
  groups: NavGroup[];
  user: { name: string; roleName: string };
  organization?: { name: string; legalName: string };
  unread: number;
  logout: () => Promise<void>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`));
  const breadcrumbs = buildBreadcrumbs(pathname);

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/admin" onClick={() => setOpen(false)} className="flex items-center gap-3 border-b border-white/10 px-5 pb-4 pt-5">
        <div className="relative shrink-0">
          <div className="absolute inset-0 rounded-full bg-os-lime/35 blur-md" aria-hidden="true" />
          <Image src="/yakimel-icon.png" alt="" width={36} height={36} className="relative h-9 w-9" />
        </div>
        <div className="min-w-0 leading-tight">
          <p className="truncate font-display text-[15px] font-bold tracking-[0.12em] text-white">YAKIMEL OS</p>
          <p className="truncate font-mono text-[10px] uppercase tracking-[0.22em] text-[#9EC4BA]">Command Center</p>
          {organization?.legalName && (
            <p className="mt-0.5 truncate text-[10px] text-[#7AA69C]">{organization.legalName}</p>
          )}
        </div>
      </Link>

      <nav aria-label="YAKIMEL OS" className="flex-1 space-y-5 overflow-y-auto px-3 pb-6 pt-4 [scrollbar-color:#1f5a4c_transparent] [scrollbar-width:thin]">
        {groups.map((group, gi) => (
          <div key={group.label ?? gi}>
            {group.label && (
              <p className="mb-1.5 px-3 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#8DB5AB]">{group.label}</p>
            )}
            <ul className="space-y-0.5">
              {group.links.map((link) => {
                const Icon = ICONS[link.icon];
                const active = isActive(link.href);
                return (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] transition-colors ${
                        active
                          ? "bg-os-lime font-semibold text-os-ink shadow-[0_6px_20px_-8px_rgba(184,226,238,0.6)]"
                          : "text-[#E3F1EE] hover:bg-white/[0.07] hover:text-white"
                      }`}
                    >
                      <Icon size={17} aria-hidden="true" className={active ? "text-os-ink" : ""} />
                      <span className="flex-1 truncate">{link.label}</span>
                      {link.dot && <span className={`h-1.5 w-1.5 rounded-full ${DOTS[link.dot]}`} aria-hidden="true" />}
                      {link.badge ? (
                        <span
                          className={`rounded-full px-1.5 py-px font-mono text-[10px] font-semibold tabular-nums ${
                            active ? "bg-os-ink text-os-lime" : "bg-os-lime text-os-ink"
                          }`}
                        >
                          {link.badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 px-4 py-3.5">
        <div className="flex items-center gap-2 text-[11px] font-medium text-[#CFE5DF]">
          <ShieldCheck size={14} className="shrink-0 text-os-lime" aria-hidden="true" />
          <span className="truncate">{user.roleName}</span>
        </div>
        <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#7AA69C]">Audited Session · RBAC Enforced</p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 print:!hidden bg-os-side lg:block">
        {sidebar}
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-os-ink/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-os-side">
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="absolute right-4 top-6 text-[#E3F1EE]">
              <X size={20} />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:pl-64 print:!pl-0">
        {/* Top bar */}
        <header className="sticky top-0 z-20 print:hidden border-b border-os-ink/10 bg-os-bg/90 backdrop-blur-xl">
          <div className="flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-10">
            <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="text-os-ink lg:hidden">
              <Menu size={22} />
            </button>

            <nav aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-1.5 text-xs text-os-muted xl:flex">
              <Link href="/admin" className="font-mono text-[11px] uppercase tracking-[0.16em] text-os-muted hover:text-os-ink">
                Command Center
              </Link>
              {breadcrumbs.map((crumb, index) => (
                <span key={crumb.href} className="flex min-w-0 items-center gap-1.5">
                  <ChevronRight size={13} className="shrink-0 text-os-faint" aria-hidden="true" />
                  {index === breadcrumbs.length - 1 ? (
                    <span className="truncate font-semibold text-os-ink">{crumb.label}</span>
                  ) : (
                    <Link href={crumb.href} className="truncate hover:text-os-ink">
                      {crumb.label}
                    </Link>
                  )}
                </span>
              ))}
            </nav>

            <form action="/admin/search" className="relative flex-1 sm:max-w-md xl:ml-auto xl:max-w-sm">
              <Search size={15} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-os-muted" />
              <input
                name="q"
                type="search"
                placeholder="Search clients, projects, tasks, people…"
                aria-label="Search YAKIMEL OS"
                className="w-full rounded-xl border border-os-ink/20 bg-white py-2 pl-9 pr-4 text-sm text-os-ink placeholder:text-os-muted/70 focus:border-os-accent focus:outline-none focus:ring-2 focus:ring-os-accent/20"
              />
            </form>

            <div className="ml-auto flex items-center gap-1 sm:gap-2 xl:ml-0">
              <Link
                href="/admin/notifications"
                aria-label={unread ? `Notifications (${unread} unread)` : "Notifications"}
                className="relative rounded-lg p-2 text-os-ink transition-colors hover:bg-os-ink/5"
              >
                <Bell size={19} />
                {unread > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F0533F] px-1 font-mono text-[10px] font-semibold tabular-nums text-white">
                    {unread > 99 ? "99+" : unread}
                  </span>
                )}
              </Link>

              <Link
                href="/admin/account"
                className="hidden items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-os-ink/5 sm:flex"
              >
                <CircleUser size={22} className="text-os-ink" aria-hidden="true" />
                <span className="text-left leading-tight">
                  <span className="block max-w-[10rem] truncate text-sm font-semibold text-os-ink">{user.name}</span>
                  <span className="block text-[11px] text-os-muted">{user.roleName}</span>
                </span>
              </Link>

              <form action={logout}>
                <button
                  type="submit"
                  aria-label="Sign out"
                  title="Sign out"
                  className="rounded-lg p-2 text-os-ink transition-colors hover:bg-os-ink/5"
                >
                  <LogOut size={18} />
                </button>
              </form>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10 print:max-w-none print:p-0">{children}</main>
      </div>
    </>
  );
}
