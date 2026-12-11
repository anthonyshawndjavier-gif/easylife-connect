import { createFileRoute } from "@tanstack/react-router";
import { Bell } from "lucide-react";
import { useEffect, useState } from "react";

import { DemoTag, EmptyState, PageHeader, Panel } from "@/components/common";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { Announcement } from "@/lib/demo-data";
import { formatDate } from "@/components/common";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/employee/announcements")({
  head: () => pageHead("Announcements", "Sample company updates."),
  component: EmployeeAnnouncements,
});

function EmployeeAnnouncements() {
  const supabase = createSupabaseBrowserClient();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    supabase
      .from("announcements")
      .select("*")
      .eq("archived", false)
      .then(({ data }) => {
        if (data) setAnnouncements(data as Announcement[]);
      });
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Announcements"
        description="Sample company updates. All content is demo data."
        eyebrow={<DemoTag />}
      />
      {announcements.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No announcements"
          description="Company updates will appear here."
        />
      ) : (
        <div className="space-y-4">
          {announcements.map((a) => (
            <Panel key={a.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">{a.title}</h2>
                <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
                  {a.category}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{formatDate(a.date)}</p>
              <p className="mt-3 text-sm text-muted-foreground">{a.summary}</p>
              <p className="mt-3 text-sm">{a.body}</p>
              <p className="mt-3 text-xs text-muted-foreground">Demo content.</p>
            </Panel>
          ))}
        </div>
      )}
    </div>
  );
}
