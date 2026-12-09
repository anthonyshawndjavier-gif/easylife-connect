import { describe, expect, it } from "vitest";

import { CEBU, LAPU, MANDAUE, seedProducts, seedSections } from "@/lib/demo-data";
import type { Task } from "@/lib/demo-data";
import { findProductSection, searchProducts, taskStatus } from "@/lib/demo-logic";

describe("product search", () => {
  it("ships at least 8 fictional products", () => {
    expect(seedProducts.length).toBeGreaterThanOrEqual(8);
  });

  it("matches name, brand and category regardless of case", () => {
    expect(searchProducts(seedProducts, "VOLTIX").map((p) => p.id)).toEqual([
      "p-earbuds",
      "p-powerbank",
    ]);
    expect(searchProducts(seedProducts, "desk lamp").map((p) => p.id)).toEqual(["p-lamp"]);
  });

  it("filters by category and returns nothing for unknown terms", () => {
    expect(searchProducts(seedProducts, "", "Grocery")).toHaveLength(2);
    expect(searchProducts(seedProducts, "zzz-not-a-product")).toEqual([]);
  });
});

describe("product to section lookup", () => {
  const earbuds = seedProducts.find((p) => p.id === "p-earbuds")!;
  const powerbank = seedProducts.find((p) => p.id === "p-powerbank")!;

  it("returns the section for the selected branch", () => {
    expect(findProductSection(earbuds, CEBU, seedSections)?.name).toBe("Electronics");
    expect(findProductSection(earbuds, MANDAUE, seedSections)?.name).toBe("Home & Electronics");
  });

  it("returns null when the product is not placed in that branch", () => {
    expect(findProductSection(powerbank, MANDAUE, seedSections)).toBeNull();
    expect(findProductSection(earbuds, LAPU, seedSections)).toBeNull();
  });
});

describe("task status", () => {
  const task = (over: Partial<Task>): Task => ({
    id: "t",
    title: "Task",
    notes: "",
    dueDate: "2026-12-09",
    recurrence: "none",
    done: false,
    ...over,
  });

  it("classifies tasks against today's date", () => {
    expect(taskStatus(task({}), "2026-12-09")).toBe("today");
    expect(taskStatus(task({ dueDate: "2026-12-08" }), "2026-12-09")).toBe("overdue");
    expect(taskStatus(task({ dueDate: "2026-12-12" }), "2026-12-09")).toBe("upcoming");
    expect(taskStatus(task({ dueDate: "2026-12-01", done: true }), "2026-12-09")).toBe("done");
  });
});
