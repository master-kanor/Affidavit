import { useState, type FormEvent } from "react";
import { ArrowDown, ArrowUp, Bot, ChevronDown, Database, FileSearch, GitBranch, Mail, Plug, Timer } from "lucide-react";
import { Link } from "wouter";
import { ProviderManager } from "@/components/ProviderManager";
import { useAuth } from "@/hooks/useAuth";
import { useAuthorization } from "@/hooks/useAuthorization";
import { supabase } from "@/lib/supabaseClient";

const nodes = [
  { id: "discover", label: "Discover sources", provider: "Apify / Scrapy / Firecrawl", icon: FileSearch, description: "Collect public office URLs and retain the source for review." },
  { id: "list", label: "Review contact list", provider: "Contact toolkit", icon: Database, description: "Review provenance, remove duplicates and record eligibility." },
  { id: "sheet", label: "Select from Sheets", provider: "CSV preview", icon: Database, description: "Load a CSV exported from your private sheet and select opted-in contacts." },
  { id: "email", label: "Draft email", provider: "Email toolkit", icon: Mail, description: "Prepare a subject and message for a selected contact." },
  { id: "reply", label: "Handle replies", provider: "Email toolkit", icon: Mail, description: "A reply, bounce, or opt-out stops the follow-up sequence." },
  { id: "follow", label: "Schedule follow-ups", provider: "Scheduling toolkit", icon: Timer, description: "Preview a finite sequence measured from the first send." },
] as const;
type NodeId = (typeof nodes)[number]["id"];
const defaultOrder: NodeId[] = nodes.map(node => node.id);
const delays = [3, 7, 15, 30];
type Recipient = { email: string; label: string; eligible: boolean };
type Panel = "workflow" | "profile" | "password" | "integrations";
type Message = { role: "user" | "assistant"; text: string };
const control = "rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 hover:border-zinc-500 disabled:opacity-50";
const field = "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900";

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let value = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      if (quoted && text[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && (char === "," || char === "\n")) {
      row.push(value.replace(/\r$/, ""));
      value = "";
      if (char === "\n") {
        if (row.some(Boolean)) rows.push(row);
        row = [];
      }
    } else value += char;
  }
  if (quoted) throw new Error("The CSV contains an unclosed quoted field.");
  if (value || row.length) rows.push([...row, value.replace(/\r$/, "")]);
  return rows;
}

function parseRecipients(text: string): Recipient[] {
  const [head, ...rows] = parseCsv(text.replace(/^\uFEFF/, ""));
  const columns = head?.map(value => value.trim().toLowerCase()) ?? [];
  const emailIndex = columns.findIndex(value => value === "email 1" || value === "email");
  if (emailIndex < 0) throw new Error("The CSV needs an Email 1 or Email column.");
  const nameIndex = columns.findIndex(value => value === "name / office" || value === "name");
  const consentIndex = columns.indexOf("marketing consent");
  const statusIndex = columns.indexOf("outreach stage");
  const recipients = new Map<string, Recipient>();
  for (const row of rows) {
    const email = row[emailIndex]?.trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) continue;
    const consent = row[consentIndex]?.trim().toLowerCase();
    const status = row[statusIndex]?.trim().toLowerCase();
    const eligible = consent === "opted in" &&
      !["replied", "bounced", "do not contact", "closed", "unsubscribed"].includes(status ?? "");
    const previous = recipients.get(email);
    recipients.set(email, {
      email,
      label: previous?.label ?? (row[nameIndex]?.trim() || email),
      eligible: previous ? previous.eligible && eligible : eligible,
    });
  }
  return Array.from(recipients.values());
}

export default function OutreachWorkspace() {
  const { user, logout } = useAuth();
  const { profile } = useAuthorization();
  const [panel, setPanel] = useState<Panel>("workflow");
  const [order, setOrder] = useState(defaultOrder);
  const [active, setActive] = useState<NodeId>("discover");
  const [source, setSource] = useState("");
  const [sheet, setSheet] = useState("");
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [selected, setSelected] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [followDays, setFollowDays] = useState(delays);
  const [preview, setPreview] = useState(false);
  const [notice, setNotice] = useState("");
  const [importStatus, setImportStatus] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [saving, setSaving] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [asking, setAsking] = useState(false);
  const activeNode = nodes.find(node => node.id === active)!;
  const target = recipients.find(recipient => recipient.email === selected && recipient.eligible);
  const orderValid = defaultOrder.every((id, index) => order[index] === id);

  function move(index: number, direction: number) {
    setOrder(previous => {
      const destination = index + direction;
      if (destination < 0 || destination >= previous.length) return previous;
      const next = [...previous];
      [next[index], next[destination]] = [next[destination], next[index]];
      return next;
    });
    setPreview(false);
  }

  async function importFile(file?: File) {
    if (!file) return;
    setRecipients([]);
    setSelected("");
    setPreview(false);
    setImportStatus("");
    if (file.size > 5_000_000) {
      setImportStatus("Use a CSV smaller than 5 MB.");
      return;
    }
    try {
      const list = parseRecipients(await file.text());
      setRecipients(list);
      setImportStatus(list.length + " unique addresses. " + list.filter(row => row.eligible).length + " eligible.");
    } catch (error) {
      setImportStatus(error instanceof Error ? error.message : "The CSV could not be read.");
    }
  }

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.length < 12 || password !== confirmation) {
      setNotice("Enter matching passwords of at least 12 characters.");
      return;
    }
    setSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      setNotice(error ? error.message : "Password updated.");
      if (!error) {
        setPassword("");
        setConfirmation("");
      }
    } catch {
      setNotice("The password could not be updated.");
    } finally {
      setSaving(false);
    }
  }

  async function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const prompt = question.trim();
    if (!prompt || asking) return;
    setQuestion("");
    setAsking(true);
    setMessages(previous => [...previous, { role: "user", text: prompt }]);
    try {
      const { data } = await supabase.auth.getSession();
      if (!data.session) throw new Error("Sign in again to use Copilot.");
      const response = await fetch("/api/ai/outreach", {
        method: "POST",
        headers: { Authorization: "Bearer " + data.session.access_token, "Content-Type": "application/json" },
        body: JSON.stringify({ question: prompt }),
      });
      const result = await response.json() as { answer?: string; message?: string };
      if (!response.ok || !result.answer) throw new Error(result.message || "Copilot is unavailable.");
      setMessages(previous => [...previous, { role: "assistant", text: result.answer! }]);
    } catch (error) {
      setMessages(previous => [...previous, { role: "assistant", text: error instanceof Error ? error.message : "Copilot is unavailable." }]);
    } finally {
      setAsking(false);
    }
  }

  function downloadDraft() {
    const draft = { version: 1, mode: "preview", nodes: order, source, sheet, subject, body, followDays };
    const url = URL.createObjectURL(new Blob([JSON.stringify(draft, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "outreach-workflow.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white px-5 py-4">
        <Link href="/admin" className="text-sm font-semibold text-zinc-700">Master Kanor Case</Link>
        <details className="relative">
          <summary className="flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm">
            {profile?.display_name || user?.email || "Account"} <ChevronDown size={16} />
          </summary>
          <div className="absolute right-0 z-10 mt-2 grid w-48 gap-1 rounded-xl border border-zinc-200 bg-white p-2 shadow-lg">
            {([["workflow", "Workflow"], ["profile", "Profile"], ["password", "Change password"], ["integrations", "Integrations"]] as const).map(([id, label]) => (
              <button className="rounded-lg px-3 py-2 text-left text-sm hover:bg-zinc-100" key={id} onClick={event => { setPanel(id); setNotice(""); event.currentTarget.closest("details")?.removeAttribute("open"); }}>{label}</button>
            ))}
            <button className="rounded-lg px-3 py-2 text-left text-sm hover:bg-zinc-100" onClick={() => void logout().catch(() => setNotice("Sign-out failed."))}>Sign out</button>
          </div>
        </details>
      </header>
      <main id="main-content" className="mx-auto max-w-7xl p-5 sm:p-8">
        {notice && <p role="status" className="mb-4 rounded border border-zinc-200 bg-white p-3 text-sm">{notice}</p>}
        {panel === "profile" && <section className="max-w-lg rounded-xl border border-zinc-200 bg-white p-6"><h1 className="text-xl font-semibold">Profile</h1><dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><dt>Name</dt><dd>{profile?.display_name || "—"}</dd><dt>Email</dt><dd>{user?.email}</dd><dt>Role</dt><dd>{profile?.role}</dd></dl></section>}
        {panel === "password" && <form className="grid max-w-lg gap-4 rounded-xl border border-zinc-200 bg-white p-6" onSubmit={changePassword}><h1 className="text-xl font-semibold">Change password</h1><label>New password<input className={field} type="password" autoComplete="new-password" required minLength={12} value={password} onChange={event => setPassword(event.target.value)} /></label><label>Confirm password<input className={field} type="password" autoComplete="new-password" required value={confirmation} onChange={event => setConfirmation(event.target.value)} /></label><button className={control} disabled={saving}>Update password</button></form>}
        {panel === "integrations" && <section className="grid gap-4"><h1 className="text-xl font-semibold">Integrations</h1><ProviderManager /><ul className="rounded-xl border border-zinc-200 bg-white p-5 text-sm"><li>Sheets · local CSV preview</li><li>Scraping and email · provider adapters pending</li></ul></section>}
        {panel === "workflow" && (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div><h1 className="text-2xl font-semibold tracking-tight">Outreach workspace</h1><p className="mt-1 text-sm text-zinc-600">Build and preview a workflow before connecting live delivery.</p></div>
              <button className={control} onClick={downloadDraft}>Export draft</button>
            </div>
            <div className="grid gap-5 xl:grid-cols-[250px_minmax(0,1fr)_340px]">
              <section aria-label="Workflow steps" className="rounded-xl border border-zinc-200 bg-white p-4">
                <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold"><GitBranch size={16} /> Workflow</h2>
                <ol className="grid gap-3">
                  {order.map((id, index) => {
                    const step = nodes.find(node => node.id === id)!;
                    return <li key={id} className="rounded-lg border border-zinc-200 p-2"><div className="flex items-center gap-1"><button className={"flex flex-1 items-center gap-2 rounded px-2 py-1 text-left text-sm " + (active === id ? "bg-zinc-900 text-white" : "hover:bg-zinc-100")} onClick={() => setActive(id)} aria-current={active === id ? "step" : undefined}><step.icon size={15} />{step.label}</button><button aria-label={"Move " + step.label + " up"} disabled={!index} onClick={() => move(index, -1)}><ArrowUp size={14} /></button><button aria-label={"Move " + step.label + " down"} disabled={index === order.length - 1} onClick={() => move(index, 1)}><ArrowDown size={14} /></button></div>{index < order.length - 1 && <p className="px-2 pt-1 text-xs text-zinc-500">↓ {nodes.find(node => node.id === order[index + 1])?.label}</p>}</li>;
                  })}
                </ol>
              </section>
              <section className="rounded-xl border border-zinc-200 bg-white p-5">
                <p className="flex items-center gap-2 text-xs font-medium text-zinc-600"><Plug size={14} />{activeNode.provider}</p>
                <h2 className="mt-2 text-lg font-semibold">{activeNode.label}</h2>
                <p className="mb-4 mt-1 text-sm text-zinc-600">{activeNode.description}</p>
                {active === "discover" && <label className="grid gap-2 text-sm">Keywords or official source notes<textarea className={field} value={source} onChange={event => setSource(event.target.value)} /></label>}
                {active === "list" && <p className="text-sm">{importStatus || "Import a verified CSV in the Sheets step."}</p>}
                {active === "sheet" && <div className="grid gap-4 text-sm"><label>Sheet reference<input className={field} type="url" value={sheet} onChange={event => setSheet(event.target.value)} /></label><label>Import Sheets CSV<input className={field} type="file" accept=".csv,text/csv" onChange={event => void importFile(event.target.files?.[0])} /></label><p role="status">{importStatus || 'Rows require Marketing consent set to “Opted in” for selection.'}</p><label>Recipient<select className={field} value={selected} onChange={event => { setSelected(event.target.value); setPreview(false); }}><option value="">Select an eligible recipient</option>{recipients.filter(row => row.eligible).map(row => <option key={row.email} value={row.email}>{row.label} · {row.email}</option>)}</select></label></div>}
                {active === "email" && <div className="grid gap-4 text-sm"><label>Subject<input className={field} value={subject} onChange={event => { setSubject(event.target.value); setPreview(false); }} /></label><label>Message<textarea className={field + " min-h-32"} value={body} onChange={event => { setBody(event.target.value); setPreview(false); }} /></label></div>}
                {active === "reply" && <p className="text-sm">Route substantive replies for review. Suppress bounced, closed and opted-out records in the recipient list.</p>}
                {active === "follow" && <fieldset className="flex flex-wrap gap-3"><legend className="mb-2 text-sm">Days after initial send</legend>{delays.map(day => <label key={day} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={followDays.includes(day)} onChange={event => { setFollowDays(previous => event.target.checked ? [...previous, day].sort((a, b) => a - b) : previous.filter(item => item !== day)); setPreview(false); }} />Day {day}</label>)}</fieldset>}
                <div className="mt-5 border-t border-zinc-200 pt-4">
                  {!orderValid && <p className="mb-2 text-sm text-red-800">Restore the sequence from discovery through follow-ups before previewing.</p>}
                  <button className={control} disabled={!orderValid || !target || !subject.trim() || !body.trim()} onClick={() => setPreview(true)}>Preview run</button>
                  {preview && target && <div className="mt-4 rounded-lg bg-zinc-100 p-3 text-sm"><p className="font-medium">{subject}</p><p className="text-zinc-600">To {target.email}</p><p className="mt-2 whitespace-pre-wrap">{body}</p><p className="mt-2">Follow-ups {followDays.length ? followDays.map(day => "day " + day).join(", ") : "disabled"}.</p></div>}
                </div>
              </section>
              <section className="flex min-h-96 flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4">
                <h2 className="flex items-center gap-2 text-sm font-semibold"><Bot size={16} /> Workflow Copilot</h2>
                <p className="text-xs text-zinc-600">Ask for workflow, drafting or reply-handling guidance. Keep private case and recipient details out of prompts.</p>
                <div className="grid max-h-96 flex-1 content-start gap-2 overflow-y-auto" aria-live="polite">
                  {messages.map((message, index) => <p key={index} className={"whitespace-pre-wrap rounded-lg p-3 text-sm " + (message.role === "user" ? "bg-zinc-900 text-white" : "bg-zinc-100")}>{message.text}</p>)}
                </div>
                <form className="grid gap-2" onSubmit={ask}><textarea aria-label="Copilot prompt" className={field} maxLength={2000} value={question} onChange={event => setQuestion(event.target.value)} placeholder="How should I handle a reply?" /><button className={control} disabled={asking || !question.trim()}>{asking ? "Thinking…" : "Ask Copilot"}</button></form>
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
