import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import {
  CEBU,
  seedAnnouncements,
  seedAudit,
  seedBenefits,
  seedBranches,
  seedFacilities,
  seedProducts,
  seedSections,
  seedTasks,
  seedUsers,
} from "./demo-data";
import type {
  Announcement,
  AuditEntry,
  Benefit,
  Branch,
  DemoUser,
  Facility,
  Product,
  Section,
  Task,
} from "./demo-data";
import { newId } from "./demo-logic";

const STORAGE_KEY = "prg-easylife-demo-v1";

export type DemoState = {
  branchId: string;
  branches: Branch[];
  sections: Section[];
  facilities: Facility[];
  products: Product[];
  benefits: Benefit[];
  announcements: Announcement[];
  tasks: Task[];
  users: DemoUser[];
  audit: AuditEntry[];
};

export type CollectionKey =
  | "sections"
  | "facilities"
  | "products"
  | "benefits"
  | "announcements"
  | "tasks"
  | "users";

export type AuditNote = { actor: string; action: string };

// Rendered on the server and on first paint. Time-based data (tasks, audit) is added after hydration.
const baseState: DemoState = {
  branchId: CEBU,
  branches: seedBranches,
  sections: seedSections,
  facilities: seedFacilities,
  products: seedProducts,
  benefits: seedBenefits,
  announcements: seedAnnouncements,
  tasks: [],
  users: seedUsers,
  audit: [],
};

function freshState(): DemoState {
  const now = new Date();
  return { ...baseState, tasks: seedTasks(now), audit: seedAudit(now) };
}

type DemoContextValue = {
  state: DemoState;
  /** False during server render and first paint; true once saved demo data has been loaded. */
  hydrated: boolean;
  upsert: <K extends CollectionKey>(key: K, item: DemoState[K][number], audit?: AuditNote) => void;
  remove: (key: CollectionKey, id: string, audit?: AuditNote) => void;
  setBranch: (branchId: string) => void;
  resetDemo: () => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

function withAudit(state: DemoState, audit: AuditNote | undefined): DemoState {
  if (!audit) return state;
  const entry: AuditEntry = { id: newId("au"), at: new Date().toISOString(), ...audit };
  return { ...state, audit: [entry, ...state.audit].slice(0, 40) };
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(baseState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let next = freshState();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) next = { ...next, ...(JSON.parse(raw) as Partial<DemoState>) };
    } catch {
      // Storage unavailable or corrupted: fall back to fresh demo data.
    }
    setState(next);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Demo still works in memory when storage is unavailable.
    }
  }, [state, hydrated]);

  const upsert = useCallback<DemoContextValue["upsert"]>((key, item, audit) => {
    setState((s) => {
      const list = s[key] as { id: string }[];
      const exists = list.some((i) => i.id === item.id);
      const nextList = exists ? list.map((i) => (i.id === item.id ? item : i)) : [item, ...list];
      return withAudit({ ...s, [key]: nextList } as DemoState, audit);
    });
  }, []);

  const remove = useCallback<DemoContextValue["remove"]>((key, id, audit) => {
    setState((s) => {
      const list = s[key] as { id: string }[];
      return withAudit({ ...s, [key]: list.filter((i) => i.id !== id) } as DemoState, audit);
    });
  }, []);

  const setBranch = useCallback((branchId: string) => {
    setState((s) => ({ ...s, branchId }));
  }, []);

  const resetDemo = useCallback(() => {
    setState(freshState());
  }, []);

  const value = useMemo(
    () => ({ state, hydrated, upsert, remove, setBranch, resetDemo }),
    [state, hydrated, upsert, remove, setBranch, resetDemo],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used inside DemoProvider");
  return ctx;
}

/** The branch the shopper has selected (or a fixed one, e.g. the kiosk's store), with its sections and facilities. */
export function useBranch(fixedBranchId?: string) {
  const { state } = useDemo();
  const wanted = fixedBranchId ?? state.branchId;
  const branch = state.branches.find((b) => b.id === wanted) ?? state.branches[0];
  const branchId = branch?.id ?? "";
  return {
    branch,
    sections: state.sections.filter((s) => s.branchId === branchId),
    facilities: state.facilities.filter((f) => f.branchId === branchId),
  };
}
