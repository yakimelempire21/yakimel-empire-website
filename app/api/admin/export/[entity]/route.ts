import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { audit, getCurrentUser } from "@/lib/admin/auth";
import { balance, displayStatus, invoiceNumber } from "@/lib/admin/finance";
import { canAccess, type Area } from "@/lib/admin/roles";
import { databaseConfigured, db, tables as t } from "@/lib/db";

const ENTITIES: Record<string, Area> = {
  clients: "clients",
  invoices: "finance",
  expenses: "finance",
  audit: "security",
};

/** Neutralizes spreadsheet formula injection (=, +, -, @, tab, CR) and quotes CSV cells safely. */
function csvCell(value: unknown): string {
  if (value === null || value === undefined) return "";
  let text = value instanceof Date ? value.toISOString() : String(value);
  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function toCsv(headers: string[], rows: unknown[][]): string {
  const lines = [headers.map(csvCell).join(",")];
  for (const row of rows) {
    lines.push(row.map(csvCell).join(","));
  }
  return `\uFEFF${lines.join("\r\n")}\r\n`;
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ entity: string }> },
) {
  if (!databaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  const { entity } = await context.params;
  const requiredArea = ENTITIES[entity];
  if (!requiredArea) {
    return NextResponse.json({ error: "Unknown export type." }, { status: 404 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canAccess(user.role, requiredArea)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let csv = "";
  let rowCount = 0;

  if (entity === "clients") {
    const rows = await db
      .select()
      .from(t.clients)
      .orderBy(desc(t.clients.createdAt))
      .limit(2000);
    rowCount = rows.length;
    csv = toCsv(
      ["ID", "Full Name", "Email", "Phone", "Company", "Website", "Status", "Source", "Created At"],
      rows.map((c) => [c.id, c.fullName, c.email, c.phone, c.company, c.website, c.status, c.source, c.createdAt]),
    );
  } else if (entity === "invoices") {
    const rows = await db.query.invoices.findMany({
      orderBy: desc(t.invoices.number),
      limit: 2000,
      with: { client: { columns: { fullName: true, email: true, company: true } } },
    });
    rowCount = rows.length;
    csv = toCsv(
      ["Invoice Number", "Client", "Client Email", "Company", "Status", "Issue Date", "Due Date", "Total", "Amount Paid", "Balance Due"],
      rows.map((inv) => [
        invoiceNumber(inv.number),
        inv.client.fullName,
        inv.client.email,
        inv.client.company,
        displayStatus(inv),
        inv.issueDate,
        inv.dueDate,
        inv.total,
        inv.amountPaid,
        balance(inv).toFixed(2),
      ]),
    );
  } else if (entity === "expenses") {
    const rows = await db.query.expenses.findMany({
      orderBy: desc(t.expenses.date),
      limit: 2000,
      with: { department: { columns: { name: true } } },
    });
    rowCount = rows.length;
    csv = toCsv(
      ["Date", "Category", "Vendor", "Department", "Amount", "Description"],
      rows.map((e) => [e.date, e.category, e.vendor, e.department?.name ?? "", e.amount, e.description]),
    );
  } else if (entity === "audit") {
    const rows = await db
      .select({
        id: t.auditLogs.id,
        createdAt: t.auditLogs.createdAt,
        action: t.auditLogs.action,
        resource: t.auditLogs.resource,
        resourceId: t.auditLogs.resourceId,
        ip: t.auditLogs.ipAddress,
        email: t.users.email,
        name: t.employees.fullName,
        metadata: t.auditLogs.metadata,
      })
      .from(t.auditLogs)
      .leftJoin(t.users, eq(t.users.id, t.auditLogs.userId))
      .leftJoin(t.employees, eq(t.employees.userId, t.auditLogs.userId))
      .orderBy(desc(t.auditLogs.createdAt))
      .limit(2000);
    rowCount = rows.length;
    csv = toCsv(
      ["Timestamp (UTC)", "Actor", "Email", "Action", "Resource", "Resource ID", "IP Address", "Metadata"],
      rows.map((r) => [
        r.createdAt,
        r.name ?? "System",
        r.email ?? "",
        r.action,
        r.resource,
        r.resourceId,
        r.ip,
        r.metadata ? JSON.stringify(r.metadata) : "",
      ]),
    );
  }

  await audit(user, "EXPORT", entity, undefined, { format: "csv", rows: rowCount });

  const dateStamp = new Date().toISOString().slice(0, 10);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="yakimel-os-${entity}-${dateStamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
