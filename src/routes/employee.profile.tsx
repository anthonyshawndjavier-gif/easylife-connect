import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { UserRound } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { DemoTag, PageHeader, Panel } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/employee/profile")({
  head: () => pageHead("Profile", "Fictional demo employee profile."),
  component: EmployeeProfile,
});

function EmployeeProfile() {
  const navigate = useNavigate();
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [userId, setUserId] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [role, setRole] = useState("employee");
  const [branchId, setBranchId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      setLoading(true);
      setError(null);

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (!active) return;

      if (authError || !user) {
        setLoading(false);
        void navigate({ to: "/employee/login" });
        return;
      }

      setUserId(user.id);
      setEmail(user.email ?? "");

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("display_name, branch_id")
        .eq("id", user.id)
        .maybeSingle();

      if (!active) return;

      if (profileError) {
        setError(profileError.message);
        setLoading(false);
        return;
      }

      setDisplayName(profile?.display_name ?? "");
      setBranchId(profile?.branch_id ?? null);

      const { data: roleRows, error: roleError } = await supabase
        .from("user_roles")
        .select("roles(name)")
        .eq("user_id", user.id);

      if (!active) return;

      if (!roleError && roleRows && roleRows.length > 0) {
        const roleName = (roleRows[0] as { roles?: { name?: string } | null })?.roles?.name;
        if (roleName) setRole(roleName);
      }

      setLoading(false);
    }

    void loadProfile();

    return () => {
      active = false;
    };
  }, [navigate, supabase]);

  const signOut = async () => {
    await supabase.auth.signOut();
    void navigate({ to: "/employee/login" });
  };

  const save = async () => {
    if (!userId || !displayName.trim()) return;

    setSaving(true);
    setError(null);
    setSuccess(null);

    const { error: updateError } = await supabase
      .from("profiles")
      .update({ display_name: displayName.trim() })
      .eq("id", userId);

    setSaving(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setSuccess("Profile updated.");
    setEditing(false);
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <PageHeader
          title="Profile"
          description="Fictional demo employee identity. No real employee records."
          eyebrow={<DemoTag />}
        />
        <Panel>
          <p className="text-sm text-muted-foreground">Loading profile...</p>
        </Panel>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Profile"
        description="Fictional demo employee identity. No real employee records."
        eyebrow={<DemoTag />}
      />

      <Panel>
        <div className="flex items-center gap-4">
          <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-lg font-semibold">
            {displayName ? displayName.slice(0, 2).toUpperCase() : "JR"}
          </span>
          <div>
            <h2 className="text-xl font-semibold">{displayName || "Employee"}</h2>
            <p className="text-sm text-muted-foreground">
              {role} · {branchId ? `Branch ${branchId}` : "Not assigned"}
            </p>
          </div>
        </div>

        {error ? <p className="mt-4 text-sm text-destructive">{error}</p> : null}
        {success ? <p className="mt-4 text-sm text-muted-foreground">{success}</p> : null}

        {!editing ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Name
              </p>
              <p className="mt-1">{displayName || "Not set"}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Role
              </p>
              <p className="mt-1">{role}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Branch
              </p>
              <p className="mt-1">{branchId ? `Branch ${branchId}` : "Not assigned"}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Email
              </p>
              <p className="mt-1">{email || "Not available"}</p>
            </div>
            <div className="sm:col-span-2 flex gap-2">
              <Button variant="outline" onClick={() => setEditing(true)}>
                Edit profile
              </Button>
              <Button variant="destructive" onClick={signOut}>
                Log out
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="p-name">Name</Label>
              <Input
                id="p-name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Role
              </p>
              <p className="mt-1">{role}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Role assignment is managed by an administrator.
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Branch
              </p>
              <p className="mt-1">{branchId ? `Branch ${branchId}` : "Not assigned"}</p>
              <p className="mt-1 text-xs text-muted-foreground">Branch information is read-only.</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Email
              </p>
              <p className="mt-1">{email || "Not available"}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Email is managed by authentication.
              </p>
            </div>
            <div className="sm:col-span-2 flex gap-2">
              <Button onClick={save} disabled={saving || !displayName.trim()}>
                {saving ? "Saving..." : "Save"}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setEditing(false);
                  setError(null);
                  setSuccess(null);
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
}
