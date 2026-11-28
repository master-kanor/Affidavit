import { Link, useLocation } from "wouter";
import { SupabaseAuthUI } from "@/components/SupabaseAuthUI";
import { ArrowLeft, Scale, ShieldCheck, Users } from "lucide-react";

type Audience = "default" | "client" | "admin";
const links = {
  default: "/dashboard",
  client: "/client",
  admin: "/admin",
} satisfies Record<Audience, string>;

export function Auth({ audience = "default" }: { audience?: Audience }) {
  const [, setLocation] = useLocation();
  const admin = audience === "admin";
  const Icon = admin ? ShieldCheck : Users;
  return (
    <div className="flex min-h-screen flex-col bg-[#f7f8fa] text-[#151821]">
      <header className="border-b border-[#e4e7ed] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3 text-sm font-semibold">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#172338] text-[#e2c797]">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </span>
            Master Kanor Case
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm text-[#49536b] hover:bg-[#f0f2f6]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Portal
          </Link>
        </div>
      </header>
      <main id="main-content" className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_440px] lg:gap-14 lg:py-20">
        <section className="overflow-hidden rounded-[1.75rem] bg-[#172338] p-7 text-white sm:p-12">
          <Icon className="mb-8 h-8 w-8 text-[#e2c797]" aria-hidden="true" />
          <h1 className="max-w-md font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            {admin ? "Administrator sign in" : "Client sign in"}
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-[#dbe3f0]">
            {admin
              ? "Manage portal access, publishing, and outreach with an authorized Owner or Admin account."
              : "Sign in with your assigned account to review the case materials available to you."}
          </p>
          <Link href={admin ? "/client/login" : "/admin/login"} className="mt-7 inline-flex min-h-11 items-center rounded-lg border border-[#a6b6d1] px-4 text-sm font-medium hover:bg-white/10">
            {admin ? "Go to client sign in" : "Go to administrator sign in"}
          </Link>
        </section>
        <SupabaseAuthUI onSuccess={() => setLocation(links[audience], { replace: true })} />
      </main>
      <footer className="border-t border-[#e4e7ed] px-5 py-5 text-center text-xs text-[#49536b]">
        Authorized accounts only · No public registration
      </footer>
    </div>
  );
}
export default Auth;
