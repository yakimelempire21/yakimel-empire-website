"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { audit, requireUser } from "@/lib/admin/auth";
import { db, tables as t } from "@/lib/db";

export async function updateOrganization(form: FormData) {
  const user = await requireUser("roles");
  const name = String(form.get("name") ?? "").trim().slice(0, 120);
  const legalName = String(form.get("legalName") ?? "").trim().slice(0, 160);
  if (!name) return;

  const existing = await db.query.companies.findFirst();
  if (existing) {
    await db
      .update(t.companies)
      .set({ name, legalName: legalName || null, updatedAt: new Date() })
      .where(eq(t.companies.id, existing.id));
    await audit(user, "UPDATE", "company", existing.id, { name, legalName });
  } else {
    const [created] = await db
      .insert(t.companies)
      .values({ id: "yakimel-empire-llc", name, legalName: legalName || null })
      .returning({ id: t.companies.id });
    await audit(user, "CREATE", "company", created.id, { name, legalName });
  }

  revalidatePath("/admin", "layout");
  revalidatePath("/admin/settings");
  revalidatePath("/admin/departments");
}
