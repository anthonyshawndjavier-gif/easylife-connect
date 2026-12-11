import { Link, Outlet, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Home, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/kiosk")({
  component: KioskLayout,
});

function KioskLayout() {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-5">
          <div className="min-w-0">
            <p className="font-display text-2xl font-bold">
              PRG <span className="font-medium">EasyLife</span>{" "}
              <span className="ml-1 rounded-full border border-primary-foreground/30 px-2.5 py-0.5 align-middle text-xs font-semibold tracking-wider uppercase">
                Kiosk · Prototype
              </span>
            </p>
            <p className="mt-1 text-sm text-primary-foreground/70">
              Self-service · PRG Demo Store — Cebu
            </p>
          </div>
          <Link
            to="/"
            className="text-sm text-primary-foreground/70 underline-offset-4 hover:underline"
          >
            Exit kiosk (demo)
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10 pb-36">
        <Outlet />
      </main>
      <div className="fixed inset-x-0 bottom-0 border-t border-border bg-card">
        <div className="mx-auto flex max-w-5xl gap-3 px-6 py-4">
          <Button asChild variant="outline" className="h-16 flex-1 rounded-2xl text-lg">
            <Link to="/kiosk">
              <Home aria-hidden /> Home
            </Link>
          </Button>
          <Button
            className="h-16 flex-1 rounded-2xl text-lg"
            onClick={() => {
              void navigate({ to: "/kiosk" });
              toast.success("Session reset — ready for the next shopper");
            }}
          >
            <RotateCcw aria-hidden /> Start over
          </Button>
        </div>
      </div>
    </div>
  );
}
