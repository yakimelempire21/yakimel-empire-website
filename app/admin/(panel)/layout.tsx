import { redirect } from "next/navigation";
import { and, asc, count, eq, isNull } from "drizzle-orm";
import AdminShell, { type NavGroup, type NavLink } from "@/components/admin/AdminShell";
import { requireUser, signOut } from "@/lib/admin/auth";
import { canAccess, type Area } from "@/lib/admin/roles";
import { db, tables as t } from "@/lib/db";

async function logout() {
  "use server";
  await signOut();
  redirect("/admin/login");
}

const appDot = { LIVE: "green", DEVELOPMENT: "violet", MAINTENANCE: "amber", OFFLINE: "red" } as const;

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const can = (a: Area) => canAccess(user.role, a);

  const [[openInbox], [openTickets], [unread], apps, [pendingReviews], [newApplicants], company] = await Promise.all([
    can("inbox") ? db.select({ n: count() }).from(t.conversations).where(eq(t.conversations.status, "OPEN")) : [{ n: 0 }],
    can("tickets") ? db.select({ n: count() }).from(t.supportTickets).where(eq(t.supportTickets.status, "OPEN")) : [{ n: 0 }],
    db
      .select({ n: count() })
      .from(t.notifications)
      .where(and(eq(t.notifications.userId, user.id), isNull(t.notifications.readAt))),
    can("apps")
      ? db.select({ name: t.apps.name, slug: t.apps.slug, status: t.apps.status }).from(t.apps).orderBy(asc(t.apps.name))
      : [],
    // Never let the reviews badge break the panel (e.g. before `npm run db:migrate`).
    can("clients")
      ? db.select({ n: count() }).from(t.reviews).where(eq(t.reviews.status, "PENDING")).catch(() => [{ n: 0 }])
      : [{ n: 0 }],
    can("employees")
      ? db.select({ n: count() }).from(t.jobApplications).where(eq(t.jobApplications.status, "NEW")).catch(() => [{ n: 0 }])
      : [{ n: 0 }],
    db.query.companies.findFirst({ columns: { name: true, legalName: true } }).catch(() => null),
  ]);

  const groups: { label?: string; links: (NavLink & { area?: Area })[] }[] = [
    { links: [{ label: "Overview", href: "/admin", icon: "overview", area: "dashboard" }] },
    {
      label: "Company",
      links: [
        { label: "Departments", href: "/admin/departments", icon: "departments", area: "departments" },
        { label: "Employees", href: "/admin/employees", icon: "employees", area: "employees" },
        { label: "Hiring", href: "/admin/hiring", icon: "hiring", area: "employees", badge: newApplicants.n },
        { label: "Clients", href: "/admin/clients", icon: "clients", area: "clients" },
        { label: "Projects", href: "/admin/projects", icon: "projects", area: "projects" },
        { label: "Tasks", href: "/admin/tasks", icon: "tasks", area: "tasks" },
      ],
    },
    {
      label: "Ecosystem",
      links: apps.map((a) => ({
        label: a.name,
        href: `/admin/apps/${a.slug}`,
        icon: "app" as const,
        dot: appDot[a.status],
        area: "apps" as Area,
      })),
    },
    {
      label: "Communication",
      links: [
        { label: "Inbox", href: "/admin/inbox", icon: "inbox", area: "inbox", badge: openInbox.n },
        { label: "Support Tickets", href: "/admin/tickets", icon: "tickets", area: "tickets", badge: openTickets.n },
        { label: "Reviews", href: "/admin/reviews", icon: "reviews", area: "clients", badge: pendingReviews.n },
        { label: "Notifications", href: "/admin/notifications", icon: "notifications", area: "notifications", badge: unread.n },
      ],
    },
    {
      label: "Business",
      links: [
        { label: "Finance", href: "/admin/finance", icon: "finance", area: "finance" },
        { label: "Invoices", href: "/admin/invoices", icon: "invoices", area: "finance" },
        { label: "Contracts", href: "/admin/contracts", icon: "contracts", area: "documents" },
        { label: "Documents", href: "/admin/documents", icon: "documents", area: "documents" },
      ],
    },
    {
      label: "Technology",
      links: [
        { label: "App Monitoring", href: "/admin/apps", icon: "monitoring", area: "apps" },
        { label: "Security Center", href: "/admin/security", icon: "security", area: "security" },
      ],
    },
    {
      label: "Intelligence",
      links: [{ label: "Company Analytics", href: "/admin/analytics", icon: "analytics", area: "dashboard" }],
    },
    {
      label: "System",
      links: [
        { label: "Users & Roles", href: "/admin/roles", icon: "roles", area: "roles" },
        { label: "Audit Logs", href: "/admin/audit", icon: "audit", area: "security" },
        { label: "Integrations", href: "/admin/integrations", icon: "integrations", area: "roles" },
        { label: "Settings", href: "/admin/settings", icon: "settings", area: "roles" },
      ],
    },
  ];

  const visible: NavGroup[] = groups
    .map((g) => ({ label: g.label, links: g.links.filter((l) => !l.area || can(l.area)).map(({ area, ...l }) => (void area, l)) }))
    .filter((g) => g.links.length > 0);

  return (
    <AdminShell
      groups={visible}
      user={{ name: user.name, roleName: user.roleName }}
      organization={{ name: company?.name ?? "YAKIMEL", legalName: company?.legalName ?? "Yakimel Empire LLC" }}
      unread={unread.n}
      logout={logout}
    >
      {children}
    </AdminShell>
  );
}
