import { useState, type ReactNode } from "react";
import {
  Bot,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  FolderLock,
  LayoutDashboard,
  GitBranch,
  LogOut,
  Menu,
  Plug,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useLocation } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";
import { useAuthorization } from "@/hooks/useAuthorization";

export type PortalSection =
  | "overview"
  | "assistant"
  | "access"
  | "publishing"
  | "integrations"
  | "settings";

const baseItems = [
  { id: "overview" as const, label: "Overview", icon: LayoutDashboard },
  { id: "assistant" as const, label: "AI assistant", icon: Bot },
];
const managementItems = [
  { id: "access" as const, label: "Users & access", icon: Users },
  { id: "publishing" as const, label: "Publish to users", icon: FileCheck2 },
  { id: "integrations" as const, label: "Integrations", icon: Plug },
  { id: "settings" as const, label: "Settings", icon: Settings },
];

export function PortalShell({
  active,
  onSelect,
  children,
}: {
  active: PortalSection;
  onSelect: (section: PortalSection) => void;
  children: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [, setLocation] = useLocation();
  const { logout } = useAuth();
  const { profile, isOwner, isAdmin, isClient, can } = useAuthorization();
  const manager = isOwner || isAdmin;
  const canOpenAssistant = manager || can("can_ask_ai");
  const workspaceItems = baseItems.filter(
    item => item.id !== "assistant" || canOpenAssistant,
  );
  const items = manager ? [...workspaceItems, ...managementItems] : workspaceItems;
  const displayName = profile?.display_name || "Authorized account";
  const role = isClient ? "Client · Guest Reviewer" : profile?.role || "Guest Reviewer";
  const initials = displayName.trim().split(/\s+/).slice(0, 2)
    .map(word => word.charAt(0).toUpperCase()).join("");
  const choose = (id: PortalSection) => {
    onSelect(id);
    setMobileOpen(false);
  };

  const sidebar = (
    <aside
      className={`flex h-full flex-col border-r border-zinc-800 bg-zinc-950 text-zinc-100 transition-[width] ${collapsed ? "w-[76px]" : "w-[272px]"}`}    >
      <div className="flex min-h-20 items-center justify-between border-b border-zinc-800 px-4">
        <button
          className="flex min-w-0 items-center gap-3 text-left"
          onClick={() => setLocation("/")}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#6366f1]/60 bg-[#09090b] text-[#e5c18f]">
            <FolderLock className="h-5 w-5" />
          </span>
          {!collapsed && (
            <span className="min-w-0">
              <strong className="block truncate text-sm tracking-[0.14em]">
                MASTER KANOR
              </strong>
              <span className="block truncate text-[10px] uppercase tracking-[0.12em] text-[#a1a1aa]">
                Case control portal
              </span>
            </span>
          )}
        </button>
        {!collapsed && (
          <button
            className="p-2 text-[#a1a1aa] hover:text-white lg:hidden"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
      <nav
        className="flex-1 space-y-1 overflow-y-auto p-3"
        aria-label="Portal navigation"
      >
        <p
          className={`px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500 ${collapsed ? "sr-only" : ""}`}
        >
          Workspace
        </p>
        {items.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => choose(id)}
            title={collapsed ? label : undefined}
            className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition ${active === id ? "bg-zinc-800 text-white" : "text-zinc-300 hover:bg-zinc-800 hover:text-white"}`}          >
            <Icon className="h-4.5 w-4.5 shrink-0" />
            {!collapsed && label}
          </button>
        ))}
        {manager && (
          <button
            onClick={() => setLocation("/outreach")}
            title={collapsed ? "Outreach workflows" : undefined}
            className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white"
          >
            <GitBranch className="h-4.5 w-4.5 shrink-0" />
            {!collapsed && "Outreach workflows"}
          </button>
        )}
        <div className="my-3 border-t border-white/10" />
        {(manager || can("can_view_dossier")) && (
          <button
            onClick={() => setLocation("/dossier")}
            className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white"          >
            <ShieldCheck className="h-4.5 w-4.5 shrink-0" />
            {!collapsed && "Case workspace"}
          </button>
        )}
      </nav>
      <div className="border-t border-white/10 p-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Open account menu"
              className="flex min-h-12 w-full items-center gap-3 rounded-lg px-2 text-left text-zinc-100 hover:bg-zinc-800"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-200 text-xs font-semibold text-indigo-950"
              >
                {initials}
              </span>
              {!collapsed && <span className="truncate text-sm font-medium">{displayName}</span>}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-56">
            <DropdownMenuLabel>
              <span className="block truncate">{displayName}</span>
              <span className="block text-xs font-normal text-zinc-500">{role}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {manager && (
              <>
                <DropdownMenuItem onSelect={() => choose("settings")}>
                  <Settings className="mr-2 h-4 w-4" /> Portal settings
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => choose("integrations")}>
                  <Plug className="mr-2 h-4 w-4" /> Integrations
                </DropdownMenuItem>
                <DropdownMenuSeparator />
              </>
            )}
            <DropdownMenuItem
              onSelect={() => {
                void logout().catch(() => toast.error("Sign-out failed. Try again."));
              }}
            >
              <LogOut className="mr-2 h-4 w-4" /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="mt-1 hidden min-h-10 w-full items-center gap-3 px-3 text-xs text-zinc-500 hover:text-white lg:flex"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" /> Collapse sidebar
            </>
          )}
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex min-h-screen bg-[#eef1f2] text-[#09090b]">
      <div className="fixed inset-y-0 left-0 z-50 hidden lg:block">
        {sidebar}
      </div>
      {mobileOpen && (
        <>
          <button
            className="fixed inset-0 z-40 bg-[#132027]/60 lg:hidden"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 z-50 lg:hidden">{sidebar}</div>
        </>
      )}
      <div
        className={`min-w-0 flex-1 transition-[margin] ${collapsed ? "lg:ml-[76px]" : "lg:ml-[272px]"}`}
      >
        <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between border-b border-[#e4e4e7] bg-[#ffffff]/95 px-4 backdrop-blur sm:px-6">
          <button
            className="p-2 lg:hidden"
            aria-label="Open navigation"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="ml-auto flex items-center gap-2 text-xs text-[#63717a]">
            <span className="h-2 w-2 rounded-full bg-[#4f7a5a]" /> Secure
            session
          </div>
        </header>
        <main
          id="main-content"
          className="mx-auto max-w-[1440px] p-4 sm:p-6 lg:p-8"
        >
          {children}
        </main>
        {canOpenAssistant && active !== "assistant" && (
          <button
            type="button"
            aria-label="Open AI copilot"
            title="Open AI copilot"
            onClick={() => choose("assistant")}
            className="fixed bottom-5 right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-indigo-700 text-white shadow-lg hover:bg-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700 sm:bottom-7 sm:right-7"
          >
            <Bot aria-hidden="true" className="h-6 w-6" />
          </button>
        )}
      </div>
    </div>
  );
}
