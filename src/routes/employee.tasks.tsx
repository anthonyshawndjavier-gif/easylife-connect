import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CheckSquare, Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { DemoTag, EmptyState, PageHeader, Panel, formatDate } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { RECURRENCE_LABELS } from "@/lib/demo-data";
import type { Recurrence, Task } from "@/lib/demo-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/employee/tasks")({
  head: () => pageHead("My tasks", "Personal tasks and reminders."),
  component: EmployeeTasks,
});

function EmployeeTasks() {
  const navigate = useNavigate();
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [recurrence, setRecurrence] = useState<Recurrence>("none");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    const { data, error: loadError } = await supabase
      .from("tasks")
      .select("*")
      .order("due_date", { ascending: true });

    if (loadError) {
      setError(loadError.message);
      return;
    }

    if (data) {
      setTasks(
        data.map((row: { due_date: string | null } & Record<string, unknown>) => ({
          ...row,
          dueDate: row.due_date,
        })) as Task[],
      );
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const resetForm = () => {
    setTitle("");
    setNotes("");
    setDueDate("");
    setRecurrence("none");
    setEditingId(null);
  };

  const save = async () => {
    if (!title.trim() || saving) return;

    setSaving(true);
    setError(null);

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setSaving(false);
      void navigate({ to: "/employee/login" });
      return;
    }

    if (editingId) {
      const { error: updateError } = await supabase
        .from("tasks")
        .update({
          title: title.trim(),
          notes: notes.trim(),
          due_date: dueDate || null,
          recurrence,
        })
        .eq("id", editingId);

      if (updateError) {
        setError(updateError.message);
        setSaving(false);
        return;
      }
    } else {
      const { error: insertError } = await supabase.from("tasks").insert({
        user_id: user.id,
        title: title.trim(),
        notes: notes.trim(),
        due_date: dueDate || null,
        recurrence,
        done: false,
      });

      if (insertError) {
        setError(insertError.message);
        setSaving(false);
        return;
      }
    }

    resetForm();
    await load();
    setSaving(false);
  };

  const toggle = async (t: Task) => {
    const { error: updateError } = await supabase
      .from("tasks")
      .update({ done: !t.done })
      .eq("id", t.id);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    await load();
  };

  const remove = async (id: string) => {
    const { error: deleteError } = await supabase.from("tasks").delete().eq("id", id);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    await load();
  };

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="space-y-8">
      <PageHeader
        title="My tasks"
        description="Personal reminders stored in Supabase."
        eyebrow={<DemoTag />}
      />
      <Panel>
        <h2 className="mb-4 text-lg font-semibold">{editingId ? "Edit task" : "Add a task"}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="task-title">Title</Label>
            <Input
              id="task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title"
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="task-notes">Description</Label>
            <Textarea
              id="task-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional notes"
            />
          </div>
          <div>
            <Label htmlFor="task-due">Due date</Label>
            <Input
              id="task-due"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
          <div>
            <Label>Recurrence</Label>
            <Select value={recurrence} onValueChange={(v) => setRecurrence(v as Recurrence)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(RECURRENCE_LABELS).map(([k, v]) => (
                  <SelectItem key={k} value={k}>
                    {v}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        {error ? <p className="mt-4 text-sm text-destructive">{error}</p> : null}
        <div className="mt-4 flex gap-2">
          <Button onClick={save} disabled={!title.trim() || saving}>
            <Plus className="size-4" /> {editingId ? "Save changes" : "Add task"}
          </Button>
          {editingId ? (
            <Button variant="outline" onClick={resetForm}>
              Cancel
            </Button>
          ) : null}
        </div>
      </Panel>

      {tasks.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title="No tasks yet"
          description="Add your first personal reminder above."
        />
      ) : (
        <ul className="space-y-3">
          {tasks.map((t) => (
            <li
              key={t.id}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
            >
              <Checkbox checked={t.done} onCheckedChange={() => toggle(t)} />
              <div className="min-w-0 flex-1">
                <p className={`font-medium ${t.done ? "line-through text-muted-foreground" : ""}`}>
                  {t.title}
                </p>
                {t.notes ? <p className="text-sm text-muted-foreground">{t.notes}</p> : null}
                <p className="mt-1 text-xs text-muted-foreground">
                  {t.dueDate ? formatDate(t.dueDate) : "No due date"} ·{" "}
                  {RECURRENCE_LABELS[t.recurrence]}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEditingId(t.id);
                    setTitle(t.title);
                    setNotes(t.notes);
                    setDueDate(t.dueDate);
                    setRecurrence(t.recurrence);
                  }}
                >
                  Edit
                </Button>
                <Button variant="destructive" size="sm" onClick={() => remove(t.id)}>
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
