import { Link } from "@tanstack/react-router";
import { Check, ChevronsUpDown, Info, LayoutGrid, Lock } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { accessibleWorkspaces, fetchClientRoles } from "@/lib/rbac";

import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { WORKSPACES, WORKSPACE_ORDER } from "@/lib/workspaces";
import type { WorkspaceId } from "@/lib/workspaces";

export function WorkspaceSwitcher({
  current,
  allowed,
}: {
  current?: WorkspaceId;
  allowed?: WorkspaceId[];
}) {
  const active = current ? WORKSPACES[current] : null;
  const ActiveIcon = active?.icon ?? LayoutGrid;
  const visibleWorkspaces = allowed ?? WORKSPACE_ORDER;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-10 gap-2 rounded-full bg-card px-3"
          aria-label="Switch workspace (demo)"
        >
          <ActiveIcon aria-hidden />
          <span className="hidden sm:inline">{active ? active.label : "Switch workspace"}</span>
          <ChevronsUpDown aria-hidden className="text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
          Demo role switcher — no real sign-in
        </DropdownMenuLabel>
        {visibleWorkspaces.map((id) => {
          const w = WORKSPACES[id];
          const Icon = w.icon;
          return (
            <DropdownMenuItem key={id} asChild className="cursor-pointer gap-3 py-2">
              <Link to={w.home}>
                <Icon aria-hidden className="size-4 text-muted-foreground" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{w.label}</span>
                  <span className="block truncate text-xs text-muted-foreground">{w.tagline}</span>
                </span>
                {id === current ? <Check aria-hidden className="size-4 text-brand" /> : null}
              </Link>
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="cursor-pointer gap-3">
          <Link to="/">
            <LayoutGrid aria-hidden className="size-4 text-muted-foreground" /> Prototype launcher
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer gap-3">
          <Link to="/about">
            <Info aria-hidden className="size-4 text-muted-foreground" /> About &amp; limitations
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-5 text-xs text-muted-foreground sm:px-6">
        <p>Student prototype · sample data only · not an official PRG product or endorsement.</p>
        <Link
          to="/about"
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          Prototype limitations
        </Link>
      </div>
    </footer>
  );
}

export function AppShell({ workspace, children }: { workspace: WorkspaceId; children: ReactNode }) {
  const w = WORKSPACES[workspace];
  const Icon = w.icon;
  const [profile, setProfile] = useState(w.profile);
  const [allowedWorkspaces, setAllowedWorkspaces] = useState<WorkspaceId[]>([workspace]);

  useEffect(() => {
    if (workspace === "customer") {
      setAllowedWorkspaces(["customer"]);
      return;
    }

    let active = true;
    const supabase = createSupabaseBrowserClient();

    async function loadAccess() {
      const { roles } = await fetchClientRoles(supabase);
      if (!active) return;
      setAllowedWorkspaces(accessibleWorkspaces(roles.length ? roles : null));
    }

    void loadAccess();

    return () => {
      active = false;
    };
  }, [workspace]);

  useEffect(() => {
    if (workspace !== "employee") {
      setProfile(w.profile);
      return;
    }

    let active = true;
    const supabase = createSupabaseBrowserClient();

    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!active || !user) return;

      const { data: profileData } = await supabase
        .from("profiles")
        .select("display_name")
        .eq("id", user.id)
        .maybeSingle();

      const { data: roleRows } = await supabase
        .from("user_roles")
        .select("roles(name)")
        .eq("user_id", user.id);

      if (!active) return;

      const roleName =
        (roleRows?.[0] as { roles?: { name?: string } | null } | undefined)?.roles?.name ??
        "employee";
      const displayName = profileData?.display_name ?? user.email?.split("@")[0] ?? "Employee";

      setProfile({
        name: displayName,
        role: roleName,
        context: w.profile.context,
        initials: displayName.slice(0, 2).toUpperCase(),
      });
    }

    void loadProfile();

    return () => {
      active = false;
    };
  }, [workspace, w.profile.context]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Brand />
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <WorkspaceSwitcher current={workspace} allowed={allowedWorkspaces} />
            <div
              className="flex items-center gap-2.5"
              aria-label={`Demo profile: ${profile.name}, ${profile.role}`}
            >
              <span
                aria-hidden
                className="flex size-10 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"
              >
                {profile.initials}
              </span>
              <span className="hidden text-left leading-tight md:block">
                <span className="block text-sm font-semibold">{profile.name}</span>
                <span className="block text-xs text-muted-foreground">
                  {profile.role} · demo profile
                </span>
              </span>
            </div>
          </div>
        </div>

        <div
          className={cn(
            w.admin ? "bg-primary text-primary-foreground" : "border-t border-border bg-card",
          )}
        >
          <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 sm:px-6">
            <span
              className={cn(
                "hidden shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-wider lg:flex",
                w.admin ? "text-primary-foreground/70" : "text-muted-foreground",
              )}
            >
              <Icon aria-hidden className="size-4" />
              {w.admin ? `${w.label} console` : w.label}
            </span>
            <nav
              aria-label={`${w.label} navigation`}
              className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto px-1 py-2"
            >
              {w.nav.map((n) => {
                const NavIcon = n.icon;
                return (
                  <Link
                    key={n.to}
                    to={n.to}
                    activeOptions={{ exact: n.exact }}
                    className={cn(
                      "flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                      w.admin
                        ? "text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground data-[status=active]:bg-primary-foreground data-[status=active]:text-primary"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground data-[status=active]:bg-primary data-[status=active]:text-primary-foreground",
                    )}
                  >
                    <NavIcon aria-hidden className="size-4" />
                    {n.label}
                  </Link>
                );
              })}
            </nav>
            {w.admin ? (
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-primary-foreground/25 px-2.5 py-1 text-xs text-primary-foreground/80 sm:flex">
                <Lock aria-hidden className="size-3" />
                {w.label} access · simulated
              </span>
            ) : (
              <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">
                {profile.context}
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">{children}</main>
      <SiteFooter />
    </div>
  );
}
