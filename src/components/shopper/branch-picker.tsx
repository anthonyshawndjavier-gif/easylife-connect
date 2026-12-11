import { toast } from "sonner";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDemo } from "@/lib/demo-store";

export function BranchPicker({ className }: { className?: string }) {
  const { state, setBranch } = useDemo();
  return (
    <Select
      value={state.branchId}
      onValueChange={(id) => {
        setBranch(id);
        const branch = state.branches.find((b) => b.id === id);
        toast.success(`Branch set to ${branch?.name ?? "selected store"}`);
      }}
    >
      <SelectTrigger
        aria-label="Selected demo branch"
        className={className ?? "h-11 w-full rounded-full bg-card sm:w-72"}
      >
        <SelectValue placeholder="Choose a branch" />
      </SelectTrigger>
      <SelectContent>
        {state.branches.map((b) => (
          <SelectItem key={b.id} value={b.id}>
            {b.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
