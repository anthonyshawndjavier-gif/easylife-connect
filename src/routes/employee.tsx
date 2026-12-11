import {
  Outlet,
  createFileRoute,
  redirect,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { AppShell } from "@/components/app-shell";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { getServerUserRoles, hasWorkspaceAccess } from "@/lib/rbac";

export const Route = createFileRoute("/employee")({
  beforeLoad: async ({ location }) => {
    if (location.pathname === "/employee/login") return;
    const { roles } = await getServerUserRoles();
    if (!hasWorkspaceAccess(roles, "employee")) {
      throw redirect({ to: "/employee/login", search: { redirect: location.pathname } });
    }
  },
  component: EmployeeLayout,
});

function EmployeeLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoginPage = location.pathname === "/employee/login";
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (isLoginPage) return;

    const supabase = createSupabaseBrowserClient();
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        void navigate({ to: "/employee/login" });
      } else {
        setReady(true);
      }
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) void navigate({ to: "/employee/login" });
    });
    return () => sub.subscription.unsubscribe();
  }, [isLoginPage, navigate]);

  if (isLoginPage) {
    return <Outlet />;
  }

  if (!ready) return null;

  return (
    <AppShell workspace="employee">
      <Outlet />
    </AppShell>
  );
}
