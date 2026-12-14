import Link from "next/link";
import { asc } from "drizzle-orm";
import { CheckCircle2, AlertTriangle, ExternalLink } from "lucide-react";
import { Badge, Card, PageHeader, Table } from "@/components/admin/ui";
import { requireUser } from "@/lib/admin/auth";
import { humanize, statusTone, timeAgo } from "@/lib/admin/format";
import { databaseConfigured, db, tables as t } from "@/lib/db";
import { mailConfigured } from "@/lib/mailer";
import { SITE } from "@/lib/site";
import { storageConfigured } from "@/lib/storage";

type SystemCheck = {
  name: string;
  category: string;
  connected: boolean;
  details: string;
  envVars: string[];
};

export default async function IntegrationsPage() {
  await requireUser("roles");

  const apps = await db.select().from(t.apps).orderBy(asc(t.apps.name));

  const cronConfigured = Boolean(process.env.CRON_SECRET?.trim() || process.env.ECOSYSTEM_SECRET?.trim());

  const systems: SystemCheck[] = [
    {
      name: "PostgreSQL Primary Database",
      category: "Core Data Store",
      connected: databaseConfigured(),
      details: "Stores sessions, RBAC roles, CRM clients, projects, invoices, audit logs, and ecosystem snapshots.",
      envVars: ["DATABASE_URL", "DATABASE_URL_UNPOOLED"],
    },
    {
      name: "Zoho SMTP Mail Dispatch",
      category: "Outbound Communications",
      connected: mailConfigured(),
      details: "Dispatches inbox replies, client invoices, consultation confirmations, and hiring acknowledgments.",
      envVars: ["ZOHO_USER", "ZOHO_APP_PASSWORD"],
    },
    {
      name: "Supabase Private Vault",
      category: "Document & Résumé Storage",
      connected: storageConfigured(),
      details: "Private signed-URL storage for contracts, SOWs, company documents, and applicant résumés.",
      envVars: ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"],
    },
    {
      name: "Ecosystem Telemetry & Cron Scheduler",
      category: "Automated Monitoring",
      connected: cronConfigured,
      details: "Signs app connection tokens (HMAC-SHA256) and runs 15-minute automated health probes.",
      envVars: ["CRON_SECRET"],
    },
    {
      name: "Google Business Reviews Link",
      category: "Public Reputation",
      connected: Boolean(SITE.googleReviewUrl),
      details: "Links public testimonials and post-project review requests directly to Google Business Profile.",
      envVars: ["lib/site.ts → googleReviewUrl"],
    },
  ];

  const readyCount = systems.filter((s) => s.connected).length;

  return (
    <>
      <PageHeader
        title="Integrations & Infrastructure"
        description={`${readyCount} of ${systems.length} core infrastructure channels operational`}
        action={
          <Link href="/admin/apps" className="text-sm font-semibold text-os-accent hover:underline">
            App Monitoring →
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {systems.map((sys) => (
          <Card key={sys.name} className="flex flex-col p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-os-muted">{sys.category}</p>
                <h2 className="mt-1 font-display text-lg font-bold text-os-ink">{sys.name}</h2>
              </div>
              {sys.connected ? (
                <Badge tone="green">
                  <CheckCircle2 size={13} className="mr-1" aria-hidden="true" /> Operational
                </Badge>
              ) : (
                <Badge tone="amber">
                  <AlertTriangle size={13} className="mr-1" aria-hidden="true" /> Needs Setup
                </Badge>
              )}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-os-muted">{sys.details}</p>
            <div className="mt-auto pt-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-os-faint">Configuration keys</p>
              <p className="mt-1 font-mono text-xs text-os-ink">{sys.envVars.join(" · ")}</p>
            </div>
          </Card>
        ))}
      </div>

      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-os-ink">Connected Ecosystem Endpoints</h2>
          <Link href="/admin/apps" className="text-xs font-semibold text-os-accent hover:underline">
            Configure endpoints →
          </Link>
        </div>
        <Table head={["Platform", "Domain", "Lifecycle", "Health Probe", "Last Checked", ""]}>
          {apps.map((app) => (
            <tr key={app.id} className="hover:bg-os-ink/[0.02]">
              <td className="px-5 py-3.5 font-medium text-os-ink">{app.name}</td>
              <td className="px-5 py-3.5 font-mono text-xs text-os-muted">{app.domain ?? "—"}</td>
              <td className="px-5 py-3.5">
                <Badge tone={statusTone(app.status)}>{humanize(app.status)}</Badge>
              </td>
              <td className="px-5 py-3.5">
                {app.health === "UP" ? (
                  <Badge tone="green">Online</Badge>
                ) : app.health === "DOWN" ? (
                  <Badge tone="red">Unreachable</Badge>
                ) : (
                  <Badge tone="gray">Unchecked</Badge>
                )}
              </td>
              <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs tabular-nums text-os-muted">
                {app.checkedAt ? timeAgo(app.checkedAt) : "Never"}
              </td>
              <td className="px-5 py-3.5 text-right">
                <Link
                  href={`/admin/apps/${app.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-os-accent hover:underline"
                >
                  Manage <ExternalLink size={12} aria-hidden="true" />
                </Link>
              </td>
            </tr>
          ))}
        </Table>
      </section>
    </>
  );
}
