import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { useEffect, useState } from "react";

import { DemoTag, PageHeader, Panel } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { fetchClientRoles, hasWorkspaceAccess } from "@/lib/rbac";
import { pageHead } from "@/lib/seo";

const DEMO_NAME_TO_EMAIL: Record<string, string> = {
  "jamie reyes": "jamie.reyes@easylife-demo.example",
  "miguel tan": "miguel.tan@easylife-demo.example",
  "carmen dela cruz": "carmen.delacruz@easylife-demo.example",
  "paolo lim": "paolo.lim@easylife-demo.example",
  "rina navarro": "rina.navarro@easylife-demo.example",
};

const WORKSPACE_PATHS: Record<string, string> = {
  employee: "/employee",
  "store-admin": "/store-admin",
  "hr-admin": "/hr-admin",
  "system-admin": "/system-admin",
};

export const Route = createFileRoute("/employee/login")({
  validateSearch: z.object({
    redirect: z.string().optional(),
  }),
  head: () => pageHead("Employee login", "Demo authentication for the Employee workspace."),
  component: EmployeeLogin,
});

function EmployeeLogin() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/employee" });
    });
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const email = DEMO_NAME_TO_EMAIL[name.trim().toLowerCase()];
    if (!email) {
      setLoading(false);
      setError("Unknown demo account name.");
      return;
    }

    const supabase = createSupabaseBrowserClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) {
      setLoading(false);
      setError(signInError.message);
      return;
    }

    const { roles } = await fetchClientRoles(supabase);
    const redirectTarget = search.redirect;
    const redirectWorkspace = redirectTarget?.split("/").filter(Boolean)[0];
    const requestedWorkspace =
      redirectWorkspace === "employee" ||
      redirectWorkspace === "store-admin" ||
      redirectWorkspace === "hr-admin" ||
      redirectWorkspace === "system-admin"
        ? redirectWorkspace
        : null;

    if (requestedWorkspace && hasWorkspaceAccess(roles, requestedWorkspace)) {
      void navigate({ to: redirectTarget as "/employee" });
      setLoading(false);
      return;
    }

    if (redirectTarget && requestedWorkspace) {
      setError("You do not have access to that workspace.");
    }

    const defaultWorkspace = roles.includes("system_admin")
      ? "system-admin"
      : roles.includes("hr_admin")
        ? "hr-admin"
        : roles.includes("store_admin")
          ? "store-admin"
          : "employee";

    void navigate({ to: WORKSPACE_PATHS[defaultWorkspace] as "/employee" });
    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-md space-y-8">
      <PageHeader
        title="Employee login"
        description="Fictional development accounts only. Shared password: DemoPass123! (development only)."
        eyebrow={<DemoTag />}
      />
      <Panel>
        <form className="space-y-4" onSubmit={submit}>
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jamie Reyes"
              autoComplete="name"
            />
          </div>
          <div>
            <Label htmlFor="pw">Password</Label>
            <Input
              id="pw"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="DemoPass123!"
            />
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </Panel>
    </div>
  );
}
