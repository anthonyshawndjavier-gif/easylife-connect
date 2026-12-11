import { describe, expect, it } from "vitest";

import { accessibleWorkspaces, hasWorkspaceAccess, isAppRole, rolesFromRows } from "@/lib/rbac";

describe("RBAC helpers", () => {
  it("fails closed for missing or unknown roles", () => {
    expect(hasWorkspaceAccess([], "employee")).toBe(false);
    expect(hasWorkspaceAccess([], "store-admin")).toBe(false);
    expect(isAppRole("administrator")).toBe(false);
  });

  it("allows employees only the Employee workspace", () => {
    expect(hasWorkspaceAccess(["employee"], "employee")).toBe(true);
    expect(hasWorkspaceAccess(["employee"], "store-admin")).toBe(false);
    expect(hasWorkspaceAccess(["employee"], "hr-admin")).toBe(false);
    expect(hasWorkspaceAccess(["employee"], "system-admin")).toBe(false);
  });

  it("allows store admins Employee and Store Admin only", () => {
    expect(hasWorkspaceAccess(["store_admin"], "employee")).toBe(true);
    expect(hasWorkspaceAccess(["store_admin"], "store-admin")).toBe(true);
    expect(hasWorkspaceAccess(["store_admin"], "hr-admin")).toBe(false);
    expect(hasWorkspaceAccess(["store_admin"], "system-admin")).toBe(false);
  });

  it("allows hr admins Employee and HR Admin only", () => {
    expect(hasWorkspaceAccess(["hr_admin"], "employee")).toBe(true);
    expect(hasWorkspaceAccess(["hr_admin"], "hr-admin")).toBe(true);
    expect(hasWorkspaceAccess(["hr_admin"], "store-admin")).toBe(false);
    expect(hasWorkspaceAccess(["hr_admin"], "system-admin")).toBe(false);
  });

  it("allows system admins all admin workspaces", () => {
    expect(hasWorkspaceAccess(["system_admin"], "employee")).toBe(true);
    expect(hasWorkspaceAccess(["system_admin"], "store-admin")).toBe(true);
    expect(hasWorkspaceAccess(["system_admin"], "hr-admin")).toBe(true);
    expect(hasWorkspaceAccess(["system_admin"], "system-admin")).toBe(true);
  });

  it("keeps customer and kiosk public", () => {
    expect(hasWorkspaceAccess([], "customer")).toBe(true);
    expect(hasWorkspaceAccess([], "kiosk")).toBe(true);
  });

  it("returns only authorized workspaces", () => {
    expect(accessibleWorkspaces(["employee"])).toEqual(["customer", "kiosk", "employee"]);
    expect(accessibleWorkspaces(["store_admin"])).toEqual([
      "customer",
      "kiosk",
      "employee",
      "store-admin",
    ]);
  });

  it("extracts valid roles and ignores invalid rows", () => {
    expect(
      rolesFromRows([
        { roles: { name: "employee" } },
        { roles: { name: "unknown" } },
        { roles: null },
        "invalid",
      ]),
    ).toEqual(["employee"]);
  });
});
