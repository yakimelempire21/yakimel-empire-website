import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Card, ExportCsvButton, PageHeader, inputClass, labelClass, primaryButton } from "@/components/admin/ui";
import { requireUser } from "@/lib/admin/auth";
import { db } from "@/lib/db";
import { SITE } from "@/lib/site";
import { updateOrganization } from "./actions";

export default async function SettingsPage() {
  const user = await requireUser("roles");
  const company = await db.query.companies.findFirst();

  return (
    <>
      <PageHeader
        title="System Settings & Governance"
        description="Institutional identity, security posture, and audited records export."
      />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <Card className="p-6">
          <h2 className="font-display text-lg font-bold text-os-ink">Organization Registry</h2>
          <p className="mt-1 text-sm text-os-muted">
            Displayed across YAKIMEL OS headers, department charts, and official records.
          </p>
          <form action={updateOrganization} className="mt-5 space-y-4">
            <label className="block">
              <span className={labelClass}>Operating Name</span>
              <input
                name="name"
                required
                defaultValue={company?.name ?? "Yakimel Empire"}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Registered Legal Entity</span>
              <input
                name="legalName"
                defaultValue={company?.legalName ?? SITE.name}
                className={inputClass}
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className={labelClass}>Jurisdiction / HQ</p>
                <p className="rounded-xl border border-os-ink/10 bg-os-bg px-3.5 py-2.5 text-sm text-os-muted">
                  {SITE.location}
                </p>
              </div>
              <div>
                <p className={labelClass}>Primary Domain</p>
                <p className="rounded-xl border border-os-ink/10 bg-os-bg px-3.5 py-2.5 font-mono text-xs text-os-muted">
                  {SITE.url}
                </p>
              </div>
            </div>
            <button type="submit" className={primaryButton}>
              Save Organization Record
            </button>
          </form>
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-os-accent" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-os-ink">Security &amp; Access Policy</h2>
            </div>
            <dl className="mt-4 divide-y divide-os-ink/10 text-sm">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-os-muted">Session lifetime</dt>
                <dd className="font-mono font-semibold tabular-nums text-os-ink">7 days (HTTP-only)</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-os-muted">Brute-force lockout</dt>
                <dd className="font-mono font-semibold tabular-nums text-os-ink">5 failures → 15 min lock</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-os-muted">Password hashing</dt>
                <dd className="font-mono font-semibold text-os-ink">bcrypt (cost 12)</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-os-muted">Active administrator</dt>
                <dd className="font-medium text-os-ink">{user.email}</dd>
              </div>
            </dl>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
              <Link href="/admin/security" className="text-os-accent hover:underline">
                Security Center →
              </Link>
              <Link href="/admin/roles" className="text-os-accent hover:underline">
                Access Control Matrix →
              </Link>
              <Link href="/admin/audit" className="text-os-accent hover:underline">
                Immutable Audit Log →
              </Link>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-display text-lg font-bold text-os-ink">Audited Data Exports</h2>
            <p className="mt-1 text-sm text-os-muted">
              Download CSV ledgers for accounting, legal compliance, or offline backup. Every export is logged in Audit Logs.
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <ExportCsvButton entity="clients" label="Clients Ledger" className="w-full" />
              <ExportCsvButton entity="invoices" label="Invoices Ledger" className="w-full" />
              <ExportCsvButton entity="expenses" label="Expenses Ledger" className="w-full" />
              <ExportCsvButton entity="audit" label="Audit Log CSV" className="w-full" />
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
