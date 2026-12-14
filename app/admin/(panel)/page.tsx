import Link from "next/link";
import { and, asc, count, desc, eq, gte, inArray, ne, notInArray, sql, sum } from "drizzle-orm";
import { ArrowRight, BarChart3, CircleCheck, Plus, ShieldCheck, TriangleAlert } from "lucide-react";
import AppCard from "@/components/admin/AppCard";
import { Badge, Card, glass } from "@/components/admin/ui";
import { requireUser } from "@/lib/admin/auth";
import { appsWithLatestMetrics, sumMetric } from "@/lib/admin/ecosystem";
import { formatDate, formatMoney, greeting, humanize, SOURCE_LABELS, statusTone } from "@/lib/admin/format";
import { canAccess, EXECUTIVE_VIEW } from "@/lib/admin/roles";
import { db, tables as t } from "@/lib/db";

const CLOSED = ["COMPLETED", "CANCELLED"] as const;

const auditTone = (a: string) =>
  a === "DELETE" || a === "LOGIN_FAILED" ? "red" : a === "PERMISSION_CHANGE" || a === "EXPORT" ? "amber" : a === "CREATE" ? "green" : a === "UPDATE" ? "blue" : "gray";

export default async function Overview({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const user = await requireUser("dashboard");
  const { denied } = await searchParams;
  const can = (a: Parameters<typeof canAccess>[1]) => canAccess(user.role, a);
  const executive = EXECUTIVE_VIEW.includes(user.role);

  const [
    [revenue],
    [activeClients],
    [activeProjects],
    [openTickets],
    [pendingTasks],
    [criticalTickets],
    apps,
    recent,
    myTasks,
    recentAudit,
  ] = await Promise.all([
    db
      .select({ v: sum(t.payments.amount) })
      .from(t.payments)
      .where(gte(t.payments.paidAt, sql`date_trunc('month', now())`)),
    db.select({ n: count() }).from(t.clients).where(eq(t.clients.status, "ACTIVE")),
    db.select({ n: count() }).from(t.projects).where(notInArray(t.projects.status, ["LEAD", ...CLOSED])),
    db.select({ n: count() }).from(t.supportTickets).where(inArray(t.supportTickets.status, ["OPEN", "IN_PROGRESS"])),
    db.select({ n: count() }).from(t.tasks).where(ne(t.tasks.status, "DONE")),
    db
      .select({ n: count() })
      .from(t.supportTickets)
      .where(and(eq(t.supportTickets.priority, "CRITICAL"), inArray(t.supportTickets.status, ["OPEN", "IN_PROGRESS"]))),
    can("apps") || executive ? appsWithLatestMetrics() : Promise.resolve([]),
    can("inbox")
      ? db.query.conversations.findMany({
          orderBy: desc(t.conversations.createdAt),
          limit: 5,
          with: { client: { columns: { fullName: true } } },
        })
      : Promise.resolve([]),
    db.query.tasks.findMany({
      where: and(eq(t.tasks.assigneeId, user.id), ne(t.tasks.status, "DONE")),
      orderBy: [asc(t.tasks.dueDate), desc(t.tasks.createdAt)],
      limit: 6,
      with: { project: { columns: { name: true } } },
    }),
    can("security")
      ? db
          .select({
            id: t.auditLogs.id,
            action: t.auditLogs.action,
            resource: t.auditLogs.resource,
            createdAt: t.auditLogs.createdAt,
            name: t.employees.fullName,
            email: t.users.email,
          })
          .from(t.auditLogs)
          .leftJoin(t.users, eq(t.users.id, t.auditLogs.userId))
          .leftJoin(t.employees, eq(t.employees.userId, t.auditLogs.userId))
          .orderBy(desc(t.auditLogs.createdAt))
          .limit(6)
      : Promise.resolve([]),
  ]);

  // Company status: anything offline, in maintenance, or critical needs attention.
  const offline = apps.filter((a) => a.status === "OFFLINE");
  const maintenance = apps.filter((a) => a.status === "MAINTENANCE");
  const issues = [
    ...offline.map((a) => `${a.name} is offline`),
    ...apps.filter((a) => a.health === "DOWN" && a.status !== "OFFLINE").map((a) => `${a.name} is not answering`),
    ...maintenance.map((a) => `${a.name} is in maintenance`),
    ...(criticalTickets.n > 0 ? [`${criticalTickets.n} critical ticket${criticalTickets.n > 1 ? "s" : ""}`] : []),
  ];
  const appUsers = sumMetric(apps, "users");

  const kpis = [
    { label: "Revenue", value: formatMoney(revenue.v ?? 0), hint: "This month", href: "/admin/finance", show: can("finance") },
    { label: "Active Clients", value: activeClients.n, href: "/admin/clients?status=ACTIVE", show: can("clients") },
    { label: "Active Projects", value: activeProjects.n, href: "/admin/projects", show: can("projects") },
    {
      label: "App Users",
      value: appUsers === null ? "—" : appUsers.toLocaleString("en-US"),
      hint: appUsers === null ? "Connect your apps" : "Across connected apps",
      href: "/admin/apps",
      show: can("apps") || executive,
    },
    { label: "Open Tickets", value: openTickets.n, href: "/admin/tickets", show: can("tickets") },
    { label: "Pending Tasks", value: pendingTasks.n, href: "/admin/tasks", show: can("tasks") && executive },
  ].filter((k) => k.show);

  const quickActions = [
    { label: "New Client", href: "/admin/clients/new", show: can("clients"), icon: "plus" as const },
    { label: "New Project", href: "/admin/projects/new", show: can("projects"), icon: "plus" as const },
    { label: "New Invoice", href: "/admin/invoices/new", show: can("finance"), icon: "plus" as const },
    { label: "New Ticket", href: "/admin/tickets/new", show: can("tickets"), icon: "plus" as const },
    { label: "Company Analytics", href: "/admin/analytics", show: can("dashboard"), icon: "analytics" as const },
    { label: "Security Center", href: "/admin/security", show: can("security"), icon: "security" as const },
  ].filter((a) => a.show);

  const who = executive ? "Yakimel Empire" : user.name.split(" ")[0];

  return (
    <>
      {denied && (
        <p role="alert" className="mb-6 rounded-xl border border-amber-300/60 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Access denied: your assigned clearance role does not permit viewing that module.
        </p>
      )}

      {/* Executive Briefing Header */}
      <section className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-os-muted">
            Executive Command Briefing · {formatDate(new Date())}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-os-ink md:text-5xl">
            {greeting()}, <span className="bg-gradient-to-r from-os-ink to-os-accent bg-clip-text text-transparent">{who}</span>
          </h1>
        </div>

        {executive || can("apps") ? (
          issues.length === 0 ? (
            <Link
              href="/admin/apps"
              className="flex items-center gap-3 rounded-xl border border-emerald-500/25 bg-emerald-50/70 px-4 py-3 transition-colors hover:border-emerald-500/40"
            >
              <span className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-emerald-800">Operational Readiness</p>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-emerald-800">
                  <CircleCheck size={15} aria-hidden="true" /> ALL SYSTEMS OPERATIONAL
                </p>
              </div>
            </Link>
          ) : (
            <Link
              href="/admin/apps"
              className="rounded-xl border border-amber-400/40 bg-amber-50/80 px-4 py-3 transition-colors hover:border-amber-500/60"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-amber-800">Operational Readiness</p>
              <p className="flex items-center gap-1.5 text-sm font-semibold text-amber-800">
                <TriangleAlert size={15} aria-hidden="true" /> ATTENTION REQUIRED
              </p>
              <p className="mt-0.5 text-xs text-amber-900">{issues.join(" · ")}</p>
            </Link>
          )
        ) : null}
      </section>

      {/* Quick Operations Bar */}
      {quickActions.length > 0 && (
        <section aria-label="Quick operations" className="mb-8 flex flex-wrap items-center gap-2">
          {quickActions.map((act) => (
            <Link
              key={act.href}
              href={act.href}
              className="inline-flex items-center gap-1.5 rounded-xl border border-os-ink/15 bg-white px-3.5 py-2 text-xs font-medium text-os-ink transition-colors hover:border-os-accent hover:bg-os-accent/5"
            >
              {act.icon === "plus" && <Plus size={13} className="text-os-accent" aria-hidden="true" />}
              {act.icon === "analytics" && <BarChart3 size={13} className="text-os-accent" aria-hidden="true" />}
              {act.icon === "security" && <ShieldCheck size={13} className="text-os-accent" aria-hidden="true" />}
              {act.label}
            </Link>
          ))}
        </section>
      )}

      {/* KPI row */}
      {kpis.length > 0 && (
        <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {kpis.map((k) => (
            <Link key={k.label} href={k.href} className={`group rounded-2xl p-4 transition-colors hover:border-os-accent/40 ${glass}`}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-os-muted">{k.label}</p>
              <p className="mt-2 font-display text-2xl font-bold tabular-nums text-os-ink md:text-3xl">{k.value}</p>
              {k.hint && <p className="mt-1 text-[11px] text-os-faint">{k.hint}</p>}
            </Link>
          ))}
        </section>
      )}

      {/* Ecosystem */}
      {apps.length > 0 && (
        <section className="mt-10">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="font-mono text-xs uppercase tracking-[0.28em] text-os-muted">Connected Ecosystem</h2>
            <Link href="/admin/apps" className="inline-flex items-center gap-1 text-sm text-os-muted hover:text-os-ink">
              App monitoring <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {apps.map((a) => (
              <AppCard key={a.id} app={a} />
            ))}
          </div>
        </section>
      )}

      <section className={`mt-10 grid gap-6 ${can("inbox") ? "xl:grid-cols-2" : ""}`}>
        {can("inbox") && (
          <Card>
            <div className="flex items-center justify-between border-b border-os-ink/10 px-5 py-4">
              <h2 className="font-display font-bold">Latest messages</h2>
              <Link href="/admin/inbox" className="inline-flex items-center gap-1 text-sm text-os-muted hover:text-os-ink">
                Inbox <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            {recent.length === 0 ? (
              <p className="px-5 py-10 text-center text-sm text-os-muted">No messages recorded yet. Inbound website and app inquiries appear here automatically.</p>
            ) : (
              <ul className="divide-y divide-os-ink/10">
                {recent.map((c) => (
                  <li key={c.id}>
                    <Link href={`/admin/inbox/${c.id}`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-os-ink/[0.03]">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{c.client?.fullName ?? "Unknown sender"}</p>
                        <p className="truncate text-xs text-os-muted">
                          {SOURCE_LABELS[c.source]} · {c.subject}
                        </p>
                      </div>
                      <Badge tone={statusTone(c.status)}>{humanize(c.status)}</Badge>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        )}

        <Card>
          <div className="flex items-center justify-between border-b border-os-ink/10 px-5 py-4">
            <h2 className="font-display font-bold">Assigned tasks</h2>
            <Link href="/admin/tasks?view=mine" className="inline-flex items-center gap-1 text-sm text-os-muted hover:text-os-ink">
              All tasks <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          {myTasks.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-os-muted">No open tasks currently assigned to your account.</p>
          ) : (
            <ul className="divide-y divide-os-ink/10">
              {myTasks.map((task) => (
                <li key={task.id} className="flex items-center gap-4 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{task.title}</p>
                    <p className="truncate text-xs text-os-muted">
                      {task.project?.name ?? "General"}
                      {task.dueDate ? ` · Due ${formatDate(task.dueDate)}` : ""}
                    </p>
                  </div>
                  <Badge tone={statusTone(task.status)}>{humanize(task.status)}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </section>

      {can("security") && recentAudit.length > 0 && (
        <section className="mt-6">
          <Card>
            <div className="flex items-center justify-between border-b border-os-ink/10 px-5 py-4">
              <div>
                <h2 className="font-display font-bold">Recent Governance &amp; Audit Activity</h2>
                <p className="text-xs text-os-muted">Immutable trail of operator actions, exports, and permission changes</p>
              </div>
              <Link href="/admin/audit" className="inline-flex items-center gap-1 text-sm text-os-muted hover:text-os-ink">
                Full audit log <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <ul className="divide-y divide-os-ink/10">
              {recentAudit.map((entry) => (
                <li key={entry.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm">
                  <div className="flex min-w-0 items-center gap-3">
                    <Badge tone={auditTone(entry.action)}>{humanize(entry.action)}</Badge>
                    <span className="truncate font-medium text-os-ink">{entry.name ?? entry.email ?? "System"}</span>
                    <span className="truncate text-xs text-os-muted">{humanize(entry.resource)}</span>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-os-muted">{formatDate(entry.createdAt, true)}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      )}
    </>
  );
}
