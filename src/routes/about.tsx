import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { SiteFooter } from "@/components/app-shell";
import { Brand } from "@/components/brand";
import { BACK_LINK_CLASS, Panel } from "@/components/common";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/demo-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About & limitations", "What this prototype is, and what it does not do."),
  component: About,
});

const LIMITATIONS = [
  "Sample data only — products, branches, people, benefits and announcements are fictional.",
  "No HR, ERP or inventory integrations; stock availability is not connected.",
  "The store map is an illustrative schematic, not a real store floor plan.",
  "No production authentication — roles are switched on screen for demonstration.",
  "Not an official PRG product and not endorsed by PRG; no PRG logo is used.",
];

function About() {
  const { resetDemo } = useDemo();
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-4 sm:px-6">
          <Brand />
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <Link to="/" className={BACK_LINK_CLASS}>
          <ArrowLeft aria-hidden className="size-4" /> Prototype launcher
        </Link>
        <h1 className="text-4xl font-semibold">About this prototype</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          PRG EasyLife is a concept built by a three-person student immersion team to explore one
          platform for employee and customer convenience in retail.
        </p>
        <Panel className="mt-8">
          <h2 className="text-xl font-semibold">Prototype limitations</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
            {LIMITATIONS.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Panel>
        <Panel className="mt-5">
          <h2 className="text-xl font-semibold">Reset demo data</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Changes you make are saved in this browser only. Reset to return to the original sample
            data.
          </p>
          <Button
            variant="outline"
            className="mt-4 rounded-full"
            onClick={() => {
              resetDemo();
              toast.success("Demo data reset");
            }}
          >
            Reset demo data
          </Button>
        </Panel>
      </main>
      <SiteFooter />
    </div>
  );
}
