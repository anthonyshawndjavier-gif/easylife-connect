import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, LifeBuoy, ShoppingBag } from "lucide-react";

import { Brand } from "@/components/brand";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead("EasyLife Connect", "Customer product discovery and customer service assistance."),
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
        <p className="text-sm font-medium text-muted-foreground">EasyLife Connect</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-balance sm:text-6xl">
          Customer services and store assistance.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Choose a customer option. Everything uses fictional sample data.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          <li>
            <Link
              to="/customer"
              className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-colors hover:border-foreground/40 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <ShoppingBag aria-hidden className="size-5" />
              </span>
              <span className="mt-5 font-display text-2xl font-semibold">Customer</span>
              <span className="mt-1 flex-1 text-sm text-muted-foreground">
                Product discovery, store information, and product locations.
              </span>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                Open{" "}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </li>
          <li>
            <Link
              to="/customer-service"
              className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-colors hover:border-foreground/40 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <LifeBuoy aria-hidden className="size-5" />
              </span>
              <span className="mt-5 font-display text-2xl font-semibold">Customer Service</span>
              <span className="mt-1 flex-1 text-sm text-muted-foreground">
                Request assistance from store personnel.
              </span>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                Open{" "}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </li>
        </ul>
        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            For PRG Employees
          </p>
          <Link
            to="/employee/login"
            className="mt-2 inline-flex text-sm font-medium underline-offset-4 hover:underline"
          >
            Employee Login
          </Link>
        </div>
      </main>
    </div>
  );
}
