import Image from "next/image";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { ShieldCheck } from "lucide-react";
import { getCurrentUser } from "@/lib/admin/auth";
import { databaseConfigured } from "@/lib/db";
import LoginForm from "./LoginForm";

export const metadata = { title: "Sign in | YAKIMEL OS" };

export default async function LoginPage() {
  // Always render at request time (it reads the session cookie).
  await connection();
  const dbReady = databaseConfigured();
  let signedIn = false;
  if (dbReady) {
    try {
      signedIn = Boolean(await getCurrentUser());
    } catch (error) {
      // Show the form even if the database can't be reached; signing in will explain.
      console.error("Login page: database check failed:", error);
    }
  }
  if (signedIn) redirect("/admin");

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12">
      {/* Mint glass-server scene */}
      <Image
        src="/admin-login-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-[50%_46%]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-white/10" />

      <div className="relative w-full max-w-[440px] rounded-[28px] border border-white/70 bg-white/65 px-8 pb-8 pt-8 shadow-[0_30px_80px_-30px_rgba(14,59,50,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl sm:px-10">
        <div className="flex flex-col items-center text-center">
          <Image src="/yakimel-icon.png" alt="Yakimel Empire LLC" width={2000} height={1541} priority className="h-24 w-auto" />
          <span aria-hidden="true" className="mt-2 block h-px w-10 bg-[#C9962B]/70" />
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.26em] text-os-muted">Yakimel Empire LLC</p>
          <h1 className="mt-1 font-display text-[2rem] font-bold leading-tight text-os-ink">YAKIMEL OS</h1>
          <p className="text-[14px] text-os-ink/80">Enterprise Operations &amp; Control System</p>
        </div>

        <div className="mt-6">
          <LoginForm />
        </div>

        {!dbReady && (
          <div className="mt-5 rounded-xl border border-os-ink/15 bg-white/80 p-3.5 text-left text-xs text-os-ink">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-os-accent">Database Initialization Required</p>
            <p className="mt-1 text-os-muted">Connect PostgreSQL to activate operator authentication:</p>
            <ol className="mt-2 list-decimal space-y-1 pl-4 font-mono text-[11px] text-os-ink">
              <li>Set DATABASE_URL in environment</li>
              <li>Run npm run db:migrate</li>
              <li>Run npm run db:seed</li>
            </ol>
          </div>
        )}

        <div className="mt-6 flex items-center justify-center gap-1.5 border-t border-os-ink/10 pt-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-os-muted">
          <ShieldCheck size={13} className="shrink-0 text-os-accent" aria-hidden="true" />
          <span>Authorized Personnel Only · Audited Portal</span>
        </div>
      </div>
    </main>
  );
}
