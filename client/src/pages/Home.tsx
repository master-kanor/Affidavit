import { ArrowRight, FileCheck2, LockKeyhole, Scale, ShieldCheck } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";

export default function Home() {
  const [, setLocation] = useLocation();
  const { user, isLoading } = useAuth();

  return (
    <div className="min-h-screen bg-white text-zinc-900 antialiased">
      <header className="sticky top-0 z-30 border-b border-zinc-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-zinc-900 text-white">
              <Scale className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="text-sm font-semibold tracking-tight text-zinc-900">Master Kanor Case</div>
              <div className="text-xs text-zinc-500">Secure case documentation portal</div>
            </div>
          </div>
          <button
            className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:opacity-60"
            onClick={() => setLocation(user ? "/dashboard" : "/auth")}
            disabled={isLoading}
          >
            {user ? "Open workspace" : "Sign in"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      <main id="main-content">
        <section className="border-b border-zinc-200/70 bg-white px-6 py-24 md:py-32">
          <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-600">
                <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" /> Restricted access
              </div>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight text-zinc-900 md:text-6xl">
                A private portal for controlled case review.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-500">
                Private case materials are not displayed on the public gateway. Authorized reviewers receive only the cases, documents, and actions assigned to their account.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800" onClick={() => setLocation(user ? "/dashboard" : "/auth")}>
                  {user ? "Continue to workspace" : "Sign in securely"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="inline-flex items-center rounded-md border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-500">
                  No public registration
                </span>
              </div>
            </div>

            <aside className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm" aria-label="Security controls">
              <div className="flex items-center gap-3 border-b border-zinc-200 pb-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-base font-semibold text-zinc-900">Controlled disclosure</div>
                  <div className="mt-0.5 text-xs text-zinc-500">Least-privilege access</div>
                </div>
              </div>
              <ul className="mt-5 space-y-4 text-sm leading-6 text-zinc-600">
                <li className="flex gap-3"><FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />Original evidence remains in private storage with provenance and verification metadata.</li>
                <li className="flex gap-3"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />Owner, administrator, and reviewer permissions are enforced independently.</li>
                <li className="flex gap-3"><LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />Public links never grant access to private case files.</li>
              </ul>
            </aside>
          </div>
        </section>
      </main>

      <footer className="px-6 py-8 text-center text-xs text-zinc-500">
        Authorized accounts only · Access and review activity may be recorded for evidentiary integrity.
      </footer>
    </div>
  );
}