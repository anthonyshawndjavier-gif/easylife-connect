import { createFileRoute } from "@tanstack/react-router";
import { Gift } from "lucide-react";
import { useEffect, useState } from "react";

import { DemoTag, EmptyState, HR_DEMO_LABEL, PageHeader, Panel } from "@/components/common";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { Benefit } from "@/lib/demo-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/employee/benefits")({
  head: () =>
    pageHead("Benefits", "Sample benefits directory. Demo content — requires HR validation."),
  component: EmployeeBenefits,
});

function EmployeeBenefits() {
  const supabase = createSupabaseBrowserClient();
  const [benefits, setBenefits] = useState<Benefit[]>([]);
  const [selected, setSelected] = useState<Benefit | null>(null);

  useEffect(() => {
    supabase
      .from("benefits")
      .select("*")
      .eq("archived", false)
      .then(({ data }) => {
        if (data) setBenefits(data as Benefit[]);
      });
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Benefits"
        description="Sample directory of employee benefits. All entries are demo content and require HR validation."
        eyebrow={<DemoTag>{HR_DEMO_LABEL}</DemoTag>}
      />

      {benefits.length === 0 ? (
        <EmptyState
          icon={Gift}
          title="No benefits available"
          description="Benefits will appear here once published."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((b) => (
            <Panel key={b.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {b.category}
                  </p>
                  <h2 className="mt-1 text-lg font-semibold">{b.name}</h2>
                </div>
                <DemoTag>Demo</DemoTag>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{b.summary}</p>
              <p className="mt-3 text-xs text-muted-foreground">{HR_DEMO_LABEL}</p>
              <div className="mt-4">
                <Button variant="outline" size="sm" onClick={() => setSelected(b)}>
                  View details
                </Button>
              </div>
            </Panel>
          ))}
        </div>
      )}

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          {selected ? (
            <>
              <DialogHeader>
                <DialogTitle>{selected.name}</DialogTitle>
                <DialogDescription>{selected.summary}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 text-sm">
                <div>
                  <h3 className="font-semibold">Description</h3>
                  <p className="mt-1 text-muted-foreground">{selected.description}</p>
                </div>
                <div>
                  <h3 className="font-semibold">Eligibility</h3>
                  <ul className="mt-1 list-disc pl-5 text-muted-foreground">
                    {selected.eligibility.map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold">How to apply</h3>
                  <ol className="mt-1 list-decimal pl-5 text-muted-foreground">
                    {selected.steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                </div>
                <p className="rounded-md border border-border bg-secondary/40 px-3 py-2 text-xs text-muted-foreground">
                  {HR_DEMO_LABEL}
                </p>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
