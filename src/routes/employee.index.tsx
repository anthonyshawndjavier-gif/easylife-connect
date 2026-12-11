import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Bell, CheckSquare, Gift } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import {
  DemoTag,
  EmptyState,
  HR_DEMO_LABEL,
  PageHeader,
  Panel,
  StatCard,
} from "@/components/common";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { taskStatus } from "@/lib/demo-logic";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { formatDate } from "@/components/common";
import { pageHead } from "@/lib/seo";
import type { Announcement, Benefit, Task } from "@/lib/demo-data";

export const Route = createFileRoute("/employee/")({
  head: () =>
    pageHead("Employee dashboard", "Tasks, benefit highlights and announcements at a glance."),
  component: EmployeeDashboard,
});

function EmployeeDashboard() {
  const navigate = useNavigate();
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [benefits, setBenefits] = useState<Benefit[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [taskSaving, setTaskSaving] = useState(false);
  const [taskMessage, setTaskMessage] = useState<string | null>(null);
  const [selectedBenefit, setSelectedBenefit] = useState<Benefit | null>(null);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [displayName, setDisplayName] = useState("Employee");

  const today = new Date();

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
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

      const [tasksResult, benefitsResult, announcementsResult, profileResult] = await Promise.all([
        supabase
          .from("tasks")
          .select("*")
          .eq("user_id", user.id)
          .order("due_date", { ascending: true }),
        supabase.from("benefits").select("*").eq("archived", false),
        supabase
          .from("announcements")
          .select("*")
          .eq("archived", false)
          .order("date", { ascending: false }),
        supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle(),
      ]);

      if (!active) return;

      if (
        tasksResult.error ||
        benefitsResult.error ||
        announcementsResult.error ||
        profileResult.error
      ) {
        setError(
          tasksResult.error?.message ||
            benefitsResult.error?.message ||
            announcementsResult.error?.message ||
            profileResult.error?.message ||
            "Unable to load dashboard data.",
        );
        setLoading(false);
        return;
      }

      setTasks(
        (tasksResult.data ?? []).map(
          (row: { due_date: string | null } & Record<string, unknown>) => ({
            ...row,
            dueDate: row.due_date,
          }),
        ) as Task[],
      );
      setBenefits((benefitsResult.data ?? []) as Benefit[]);
      setAnnouncements((announcementsResult.data ?? []).slice(0, 3) as Announcement[]);
      setDisplayName(profileResult.data?.display_name ?? user.email?.split("@")[0] ?? "Employee");
      setLoading(false);
    }

    void loadDashboard();

    return () => {
      active = false;
    };
  }, [navigate, supabase]);

  const toggleSelectedTask = async () => {
    if (!selectedTask || taskSaving) return;
    setTaskSaving(true);
    setTaskMessage(null);
    const nextDone = !selectedTask.done;

    const { error: updateError } = await supabase
      .from("tasks")
      .update({ done: nextDone })
      .eq("id", selectedTask.id);

    if (updateError) {
      setTaskMessage(updateError.message);
      setTaskSaving(false);
      return;
    }

    const updated = { ...selectedTask, done: nextDone };
    setSelectedTask(updated);
    setTasks((prev) => prev.map((task) => (task.id === updated.id ? updated : task)));
    setTaskMessage(nextDone ? "Task marked complete." : "Task marked incomplete.");
    setTaskSaving(false);
  };
  const openTasks = tasks.filter((task) => !task.done);
  const overdue = tasks.filter((task) => taskStatus(task, today) === "overdue");
  const dueToday = tasks.filter((task) => taskStatus(task, today) === "today");
  const upcomingTasks = openTasks.slice(0, 5);
  const benefitHighlights = benefits.slice(0, 3);

  if (loading) {
    return (
      <div className="space-y-8">
        <PageHeader
          title="Welcome back"
          description="Loading your dashboard..."
          eyebrow={<DemoTag />}
        />
        <Panel>
          <p className="text-sm text-muted-foreground">Loading dashboard data...</p>
        </Panel>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-8">
        <PageHeader
          title="Welcome back"
          description="Your benefits, personal reminders and company updates in one place."
          eyebrow={<DemoTag />}
        />
        <Panel>
          <p className="text-sm text-destructive">{error}</p>
        </Panel>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome back, ${displayName}`}
        description="Your benefits, personal reminders and company updates in one place."
        eyebrow={<DemoTag />}
      />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Open tasks" value={openTasks.length} hint="Across all reminders" />
        <StatCard label="Due today" value={dueToday.length} hint="Need attention" />
        <StatCard label="Overdue" value={overdue.length} hint="Please catch up" />
        <StatCard label="Active benefits" value={benefitHighlights.length} hint="Demo directory" />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Upcoming deadlines</h2>
            <button
              className="text-sm text-muted-foreground hover:text-foreground"
              onClick={() => navigate({ to: "/employee/tasks" })}
            >
              View all
            </button>
          </div>
          {upcomingTasks.length === 0 ? (
            <EmptyState
              icon={CheckSquare}
              title="No tasks yet"
              description="Add a personal reminder to get started."
            />
          ) : (
            <ul className="space-y-3">
              {upcomingTasks.map((task) => (
                <li key={task.id}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-xl border border-border bg-secondary/40 px-4 py-3 text-left transition-colors hover:border-foreground/40"
                    onClick={() => setSelectedTask(task)}
                  >
                    <div>
                      <p className="font-medium">{task.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {task.dueDate ? formatDate(task.dueDate) : "No due date"}
                      </p>
                    </div>
                    <span className="text-xs uppercase tracking-wide text-muted-foreground">
                      {taskStatus(task, today)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Benefits highlights</h2>
            <button
              className="text-sm text-muted-foreground hover:text-foreground"
              onClick={() => navigate({ to: "/employee/benefits" })}
            >
              View all
            </button>
          </div>
          {benefitHighlights.length === 0 ? (
            <EmptyState
              icon={Gift}
              title="No benefits available"
              description="Benefits will appear here once published."
            />
          ) : (
            <ul className="space-y-3">
              {benefitHighlights.map((benefit) => (
                <li key={benefit.id}>
                  <button
                    type="button"
                    className="w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-left transition-colors hover:border-foreground/40"
                    onClick={() => setSelectedBenefit(benefit)}
                  >
                    <p className="font-medium">{benefit.name}</p>
                    <p className="text-sm text-muted-foreground">{benefit.summary}</p>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => navigate({ to: "/employee/benefits" })}
          >
            View All Benefits
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">{HR_DEMO_LABEL}</p>
        </Panel>
      </section>

      <section>
        <Panel>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent announcements</h2>
            <button
              className="text-sm text-muted-foreground hover:text-foreground"
              onClick={() => navigate({ to: "/employee/announcements" })}
            >
              View all
            </button>
          </div>
          {announcements.length === 0 ? (
            <EmptyState
              icon={Bell}
              title="No announcements"
              description="Company updates will appear here."
            />
          ) : (
            <ul className="space-y-3">
              {announcements.map((announcement) => (
                <li key={announcement.id}>
                  <button
                    type="button"
                    className="w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-left transition-colors hover:border-foreground/40"
                    onClick={() => setSelectedAnnouncement(announcement)}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium">{announcement.title}</p>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(announcement.date)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{announcement.summary}</p>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => navigate({ to: "/employee/announcements" })}
          >
            View All Announcements
          </Button>
        </Panel>
      </section>

      <Dialog open={!!selectedTask} onOpenChange={(open) => !open && setSelectedTask(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedTask?.title}</DialogTitle>
            <DialogDescription>Task details</DialogDescription>
          </DialogHeader>
          {selectedTask ? (
            <div className="space-y-3 text-sm">
              <p>{selectedTask.notes || "No notes."}</p>
              <p>
                Due date: {selectedTask.dueDate ? formatDate(selectedTask.dueDate) : "No due date"}
              </p>
              <p>Recurrence: {selectedTask.recurrence}</p>
              <p>Status: {selectedTask.done ? "Complete" : "Incomplete"}</p>
              {taskMessage ? <p className="text-sm text-muted-foreground">{taskMessage}</p> : null}
              <Button onClick={() => void toggleSelectedTask()} disabled={taskSaving}>
                {taskSaving ? "Saving..." : selectedTask.done ? "Mark incomplete" : "Mark complete"}
              </Button>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedBenefit} onOpenChange={(open) => !open && setSelectedBenefit(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedBenefit?.name}</DialogTitle>
            <DialogDescription>{selectedBenefit?.category}</DialogDescription>
          </DialogHeader>
          {selectedBenefit ? (
            <div className="space-y-3 text-sm">
              <p>{selectedBenefit.summary}</p>
              <p>{selectedBenefit.description}</p>
              <p>Eligibility: {selectedBenefit.eligibility.join(", ")}</p>
              <p>Steps: {selectedBenefit.steps.join("; ")}</p>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!selectedAnnouncement}
        onOpenChange={(open) => !open && setSelectedAnnouncement(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedAnnouncement?.title}</DialogTitle>
            <DialogDescription>
              {selectedAnnouncement?.category} ·{" "}
              {selectedAnnouncement ? formatDate(selectedAnnouncement.date) : ""}
            </DialogDescription>
          </DialogHeader>
          {selectedAnnouncement ? <p className="text-sm">{selectedAnnouncement.body}</p> : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
