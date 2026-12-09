import type { Product, Section, Task } from "./demo-data";

/** Case-insensitive match on name, brand, category and SKU; every word must match. */
export function searchProducts(products: Product[], query: string, category?: string): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((p) => {
    if (category && p.category !== category) return false;
    const haystack = `${p.name} ${p.brand} ${p.category} ${p.sku}`.toLowerCase();
    return words.every((w) => haystack.includes(w));
  });
}

/** The section a product sits in at one branch, or null when it has not been placed there. */
export function findProductSection(
  product: Product,
  branchId: string,
  sections: Section[],
): Section | null {
  const sectionId = product.placements[branchId];
  if (!sectionId) return null;
  return sections.find((s) => s.id === sectionId && s.branchId === branchId) ?? null;
}

export type TaskStatus = "done" | "overdue" | "today" | "upcoming" | "unscheduled";

export function taskStatus(task: Task, today: string): TaskStatus {
  if (task.done) return "done";
  if (!task.dueDate) return "unscheduled";
  if (task.dueDate < today) return "overdue";
  if (task.dueDate === today) return "today";
  return "upcoming";
}

export function categoriesOf(products: Product[]): string[] {
  return [...new Set(products.map((p) => p.category))].sort();
}

export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}
