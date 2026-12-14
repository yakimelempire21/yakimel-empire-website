import Link from "next/link";
import { count, eq, gte, sql } from "drizzle-orm";
import { Badge, Card, ExportCsvButton, PageHeader, Table } from "@/components/admin/ui";
import { requireUser } from "@/lib/admin/auth";
import { monthly } from "@/lib/admin/finance";
import { formatMoney, humanize } from "@/lib/admin/format";
import { canAccess } from "@/lib/admin/roles";
import { db, tables as t } from "@/lib/db";

export default async function AnalyticsPage() {
  const user = await requireUser("dashboard");
  const canFinance = canAccess(user.role, "finance");
  const canClients = canAccess(user.role, "clients");
  const now = new Date();
  const yearStart = new Date(now.getFullYear(), 0, 1);

  const [
    clientsByStatus,
    projectsByStatus,
    ticketsByStatus,
    appsList,
    deptHeadcount,
    deptProjects,
    jobsSummary,
    [ytdRevenue],
    [ytdExpenses],
    activeSubs,
    pipelineBudget,
  ] = await Promise.all([
    db.select({ status: t.clients.status, n: count() }).from(t.clients).groupBy(t.clients.status),
    db.select({ status: t.projects.status, n: count() }).from(t.projects).groupBy(t.projects.status),
    db.select({ status: t.supportTickets.status, n: count() }).from(t.supportTickets).groupBy(t.supportTickets.status),
    db.select({ id: t.apps.id, name: t.apps.name, status: t.apps.status, health: t.apps.health }).from(t.apps),
    db
      .select({ id: t.departments.id, name: t.departments.name, people: count(t.employees.id) })
      .from(t.departments)
      .leftJoin(t.employees, eq(t.employees.departmentId, t.departments.id))
      .groupBy(t.departments.id, t.departments.name),
    db
      .select({ departmentId: t.projects.departmentId, projects: count() })
      .from(t.projects)
      .groupBy(t.projects.departmentId),
    db.select({ status: t.jobApplications.status, n: count() }).from(t.jobApplications).groupBy(t.jobApplications.status),
    canFinance
      ? db.select({ v: sql<string>`coalesce(sum(${t.payments.amount}),0)` }).from(t.payments).where(gte(t.payments.paidAt, yearStart))
      : Promise.resolve([{ v: "0" }]),
    canFinance
      ? db.select({ v: sql<string>`coalesce(sum(${t.expenses.amount}),0)` }).from(t.expenses).where(gte(t.expenses.date, yearStart))
      : Promise.resolve([{ v: "0" }]),
    canFinance
      ? db.select().from(t.subscriptions).where(eq(t.subscriptions.status, "ACTIVE"))
      : Promise.resolve([]),
    db
      .select({ v: sql<string>`coalesce(sum(${t.projects.budget}),0)` })
      .from(t.projects)
      .where(sql`${t.projects.status} not in ('COMPLETED', 'CANCELLED')`),
  ]);

  const totalClients = clientsByStatus.reduce((s, r) => s + r.n, 0);
  const activeClients = clientsByStatus.find((r) => r.status === "ACTIVE")?.n ?? 0;
  const leadsCount = clientsByStatus.find((r) => r.status === "LEAD")?.n ?? 0;
  const conversionRate = totalClients > 0 ? Math.round((activeClients / totalClients) * 100) : 0;

  const totalTickets = ticketsByStatus.reduce((s, r) => s + r.n, 0);
  const resolvedTickets = ticketsByStatus
    .filter((r) => r.status === "RESOLVED" || r.status === "CLOSED")
    .reduce((s, r) => s + r.n, 0);
  const ticketResolutionRate = totalTickets > 0 ? Math.round((resolvedTickets / totalTickets) * 100) : 100;

  const totalProjects = projectsByStatus.reduce((s, r) => s + r.n, 0);
  const completedProjects = projectsByStatus.find((r) => r.status === "COMPLETED")?.n ?? 0;

  const mrr = activeSubs
    .filter((s) => s.kind === "INCOME")
    .reduce((sum, s) => sum + monthly(s.amount, s.interval), 0);
  const netYtd = Number(ytdRevenue.v) - Number(ytdExpenses.v);

  const projectMap = new Map(deptProjects.map((d) => [d.departmentId, d.projects]));
  const totalApplicants = jobsSummary.reduce((s, r) => s + r.n, 0);

  return (
    <>
      <PageHeader
        title="Company Analytics"
        description={`Executive performance brief · Fiscal Year ${now.getFullYear()}`}
        action={
          <div className="flex flex-wrap gap-2">
            {canClients && <ExportCsvButton entity="clients" label="Export Clients CSV" />}
            {canFinance && <ExportCsvButton entity="invoices" label="Export Invoices CSV" />}
          </div>
        }
      />

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {canFinance ? (
          <>
            <Card className="p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-os-muted">YTD Collected Revenue</p>
              <p className="mt-2 font-display text-3xl font-bold tabular-nums text-os-ink">{formatMoney(ytdRevenue.v)}</p>
              <p className="mt-1 text-xs tabular-nums text-os-muted">Net YTD: {formatMoney(netYtd)}</p>
            </Card>
            <Card className="p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-os-muted">Monthly Recurring (MRR)</p>
              <p className="mt-2 font-display text-3xl font-bold tabular-nums text-emerald-700">{formatMoney(mrr)}</p>
              <p className="mt-1 text-xs tabular-nums text-os-muted">Annualized: {formatMoney(mrr * 12)}</p>
            </Card>
          </>
        ) : null}
        <Card className="p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-os-muted">Open Pipeline Value</p>
          <p className="mt-2 font-display text-3xl font-bold tabular-nums text-os-ink">{formatMoney(pipelineBudget[0]?.v ?? 0)}</p>
          <p className="mt-1 text-xs tabular-nums text-os-muted">
            {totalProjects} total projects · {completedProjects} completed
          </p>
        </Card>
        <Card className="p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-os-muted">Client Conversion</p>
          <p className="mt-2 font-display text-3xl font-bold tabular-nums text-os-ink">{conversionRate}%</p>
          <p className="mt-1 text-xs tabular-nums text-os-muted">
            {activeClients} active · {leadsCount} leads
          </p>
        </Card>
        {!canFinance && (
          <>
            <Card className="p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-os-muted">Ticket Resolution Rate</p>
              <p className="mt-2 font-display text-3xl font-bold tabular-nums text-os-ink">{ticketResolutionRate}%</p>
              <p className="mt-1 text-xs tabular-nums text-os-muted">
                {resolvedTickets} of {totalTickets} tickets closed
              </p>
            </Card>
            <Card className="p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-os-muted">Ecosystem Platforms</p>
              <p className="mt-2 font-display text-3xl font-bold tabular-nums text-os-ink">{appsList.length}</p>
              <p className="mt-1 text-xs tabular-nums text-os-muted">
                {appsList.filter((a) => a.status === "LIVE").length} live · {appsList.filter((a) => a.health === "UP").length} online
              </p>
            </Card>
          </>
        )}
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-os-ink">Project Pipeline Distribution</h2>
            <Link href="/admin/projects" className="text-xs font-semibold text-os-accent hover:underline">
              Open projects →
            </Link>
          </div>
          {projectsByStatus.length === 0 ? (
            <p className="py-8 text-center text-sm text-os-muted">No projects recorded yet.</p>
          ) : (
            <ul className="space-y-3">
              {projectsByStatus.map((row) => {
                const pct = totalProjects > 0 ? Math.round((row.n / totalProjects) * 100) : 0;
                return (
                  <li key={row.status}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="font-medium text-os-ink">{humanize(row.status)}</span>
                      <span className="font-mono text-xs tabular-nums text-os-muted">
                        {row.n} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-os-ink/10">
                      <div className="h-full rounded-full bg-os-accent" style={{ width: `${Math.max(pct, 3)}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-os-ink">Support &amp; Hiring Throughput</h2>
            <Link href="/admin/tickets" className="text-xs font-semibold text-os-accent hover:underline">
              Open tickets →
            </Link>
          </div>
          <dl className="divide-y divide-os-ink/10 text-sm">
            <div className="flex items-center justify-between py-3">
              <dt className="text-os-muted">Ticket resolution rate</dt>
              <dd className="font-mono font-semibold tabular-nums text-os-ink">
                {ticketResolutionRate}% ({resolvedTickets}/{totalTickets})
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-os-muted">Ecosystem apps monitored</dt>
              <dd className="font-mono font-semibold tabular-nums text-os-ink">
                {appsList.length} total · {appsList.filter((a) => a.status === "LIVE").length} live
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-os-muted">Total job applicants</dt>
              <dd className="font-mono font-semibold tabular-nums text-os-ink">{totalApplicants}</dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-os-muted">Active client ratio</dt>
              <dd className="font-mono font-semibold tabular-nums text-os-ink">
                {activeClients} / {totalClients} accounts
              </dd>
            </div>
          </dl>
        </Card>
      </div>

      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-os-ink">Department Capacity &amp; Allocation</h2>
          <Link href="/admin/departments" className="text-xs font-semibold text-os-accent hover:underline">
            Org chart →
          </Link>
        </div>
        <Table head={["Department", "Assigned Personnel", "Linked Projects", "Status"]}>
          {deptHeadcount.map((d) => (
            <tr key={d.id}>
              <td className="px-5 py-3.5 font-medium text-os-ink">{d.name}</td>
              <td className="px-5 py-3.5 font-mono tabular-nums text-os-muted">{d.people}</td>
              <td className="px-5 py-3.5 font-mono tabular-nums text-os-muted">{projectMap.get(d.id) ?? 0}</td>
              <td className="px-5 py-3.5">
                <Badge tone="green">Active Division</Badge>
              </td>
            </tr>
          ))}
        </Table>
      </section>
    </>
  );
}
