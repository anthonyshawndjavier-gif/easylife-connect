import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { SiteFooter } from "@/components/app-shell";
import { Brand } from "@/components/brand";
import { pageHead } from "@/lib/seo";
import { WORKSPACES, WORKSPACE_ORDER } from "@/lib/workspaces";

export const Route = createFileRoute("/")({
  head: () => pageHead("Prototype launcher", "Choose a demo workspace: Customer, Employee, Store Admin, HR Admin, System Admin or Kiosk Mode."),
  component: Launcher,
});

function Launcher() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Brand />
          <Link to="/about" className="text-sm font-medium underline-offset-4 hover:underline">
            About &amp; limitations
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-sm font-medium text-muted-foreground">Prototype launcher · simulated roles, no sign-in</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-balance sm:text-6xl">
          One platform for everyday convenience, in store and at work.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Pick a workspace to explore. Everything uses fictional sample data.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WORKSPACE_ORDER.map((id) => {
            const w = WORKSPACES[id];
            return (
              <li key={id}>
                <Link
                  to={w.home}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-colors hover:border-foreground/40 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <w.icon aria-hidden className="size-5" />
                  </span>
                  <span className="mt-5 font-display text-2xl font-semibold">{w.label}</span>
                  <span className="mt-1 flex-1 text-sm text-muted-foreground">{w.tagline}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                    Open <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}
