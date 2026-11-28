import { lazy, Suspense } from "react";
import * as Sentry from "@sentry/react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Auth from "./pages/Auth";
import AuthCallback from "./pages/AuthCallback";
import { useAuth } from "./hooks/useAuth";
import { useAuthorization } from "./hooks/useAuthorization";

const Home = lazy(() => import("./pages/Home"));
const OutreachWorkspace = lazy(() => import("./pages/OutreachWorkspace"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const UserDashboard = lazy(() => import("./pages/UserDashboard"));
const CaseReview = lazy(() => import("./pages/CaseReview"));
const ComponentShowcase = lazy(() => import("./pages/ComponentShowcase"));
const NotFound = lazy(() => import("./pages/NotFound"));

const sentryDsn = import.meta.env.VITE_SENTRY_DSN as string | undefined;
if (sentryDsn) {
  Sentry.init({
    dsn: sentryDsn,
    environment: import.meta.env.MODE,
    tracesSampleRate: 0.1,
    replaysSessionSampleRate: 0,
    replaysOnErrorSampleRate: 1.0,
  });
}

function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 text-sm text-zinc-500">
      <div className="flex items-center gap-2">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-indigo-600" />
        Verifying authorization…
      </div>
    </div>
  );
}

function AccessDenied({ message = "This account is not authorized to view this area." }: { message?: string }) {
  const [, setLocation] = useLocation();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
      <div className="max-w-md rounded-xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Access denied</h1>
        <p className="mt-3 text-sm leading-6 text-zinc-500">{message}</p>
        <button className="mt-6 inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800" onClick={() => setLocation("/")}>
          Return to portal
        </button>
      </div>
    </div>
  );
}

function RoleDestination() {
  const { user, isLoading: authLoading } = useAuth();
  const { profile, isLoading: authorizationLoading } = useAuthorization();
  if (authLoading || authorizationLoading) return <LoadingScreen />;
  if (!user || !profile) return <Auth />;
  return profile.role === "owner" || profile.role === "admin" ? <AdminDashboard /> : <UserDashboard />;
}

function ClientSignIn() {
  return <Auth audience="client" />;
}

function AdminSignIn() {
  return <Auth audience="admin" />;
}

function DefaultSignIn() {
  return <Auth />;
}

function ProtectedClientRoute() {
  const { user, isLoading: authLoading } = useAuth();
  const { profile, isLoading: authorizationLoading, can } = useAuthorization();

  if (authLoading || authorizationLoading) return <LoadingScreen />;
  if (!user) return <ClientSignIn />;
  if (!profile || !can("can_view_dashboard")) {
    return <AccessDenied message="Your account does not have permission to view the client dashboard." />;
  }
  return <UserDashboard />;
}

function ProtectedCaseRoute() {
  const { user, isLoading: authLoading } = useAuth();
  const { isLoading: authorizationLoading, can } = useAuthorization();

  if (authLoading || authorizationLoading) return <LoadingScreen />;
  if (!user) return <Auth />;
  if (!can("can_view_dossier")) {
    return <AccessDenied message="Your account does not have permission to view the case dossier." />;
  }
  return <CaseReview />;
}

function ProtectedEvidenceRoute() {
  const { user, isLoading: authLoading } = useAuth();
  const { isLoading: authorizationLoading, can } = useAuthorization();

  if (authLoading || authorizationLoading) return <LoadingScreen />;
  if (!user) return <Auth />;
  if (!can("can_view_dossier")) {
    return <AccessDenied message="Your account does not have permission to view verified evidence." />;
  }
  return <CaseReview />;
}

function ProtectedComponentShowcaseRoute() {
  const { user, isLoading: authLoading } = useAuth();
  const { isLoading: authorizationLoading, can } = useAuthorization();

  if (authLoading || authorizationLoading) return <LoadingScreen />;
  if (!user) return <Auth />;
  if (!can("can_view_dossier")) {
    return <AccessDenied message="Your account does not have permission to view this resource." />;
  }
  return <ComponentShowcase />;
}

function ProtectedManagementRoute({ outreach = false }: { outreach?: boolean }) {
  const { user, isLoading: authLoading } = useAuth();
  const { isLoading: authorizationLoading, isAdmin, isOwner } = useAuthorization();

  if (authLoading || authorizationLoading) return <LoadingScreen />;
  if (!user) return <AdminSignIn />;
  if (!isAdmin && !isOwner) {
    return <AccessDenied message="Administrative access is restricted to Owner and Admin accounts." />;
  }
  return outreach ? <OutreachWorkspace /> : <AdminDashboard />;
}

function ProtectedAdminRoute() {
  return <ProtectedManagementRoute />;
}

function ProtectedOutreachRoute() {
  return <ProtectedManagementRoute outreach />;
}

function Router() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/auth" component={DefaultSignIn} />
        <Route path="/client/login" component={ClientSignIn} />
        <Route path="/admin/login" component={AdminSignIn} />
        <Route path="/client" component={ProtectedClientRoute} />
        <Route path="/auth/callback" component={AuthCallback} />
        <Route path="/auth/confirm" component={AuthCallback} />
        <Route path="/dashboard" component={RoleDestination} />
        <Route path="/dossier" component={ProtectedCaseRoute} />
        <Route path="/case-review" component={ProtectedCaseRoute} />
        <Route path="/official" component={ProtectedCaseRoute} />
        <Route path="/documentary" component={ProtectedCaseRoute} />
        <Route path="/evidence" component={ProtectedEvidenceRoute} />
        <Route path="/evidence-dossier" component={ProtectedEvidenceRoute} />
        <Route path="/components" component={ProtectedComponentShowcaseRoute} />
        <Route path="/outreach" component={ProtectedOutreachRoute} />
        <Route path="/admin" component={ProtectedAdminRoute} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <a href="#main-content" className="skip-link">Skip to main content</a>
          <Router />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}