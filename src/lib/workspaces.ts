import {
  Bell,
  Building2,
  CheckSquare,
  Gift,
  Home,
  Info,
  LayoutDashboard,
  LayoutGrid,
  MapPinned,
  Megaphone,
  MonitorSmartphone,
  Package,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  UserRound,
  Users,
  Map as MapIcon,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type WorkspaceId =
  "customer" | "employee" | "store-admin" | "hr-admin" | "system-admin" | "kiosk";

type StaticPath =
  | "/customer"
  | "/customer/products"
  | "/customer/map"
  | "/customer/facilities"
  | "/customer/store"
  | "/employee"
  | "/employee/benefits"
  | "/employee/tasks"
  | "/employee/announcements"
  | "/employee/profile"
  | "/store-admin/products"
  | "/store-admin/sections"
  | "/store-admin/facilities"
  | "/hr-admin/benefits"
  | "/hr-admin/announcements"
  | "/system-admin"
  | "/kiosk";

export type NavItem = { label: string; to: StaticPath; icon: LucideIcon; exact: boolean };

export type Workspace = {
  id: WorkspaceId;
  label: string;
  home: StaticPath;
  tagline: string;
  icon: LucideIcon;
  admin: boolean;
  profile: { name: string; role: string; context: string; initials: string };
  nav: NavItem[];
};

const item = (label: string, to: StaticPath, icon: LucideIcon, exact = false): NavItem => ({
  label,
  to,
  icon,
  exact,
});

export const WORKSPACES: Record<WorkspaceId, Workspace> = {
  customer: {
    id: "customer",
    label: "Customer",
    home: "/customer",
    tagline: "Find products, sections and facilities in a store.",
    icon: ShoppingBag,
    admin: false,
    profile: {
      name: "Alex Gomez",
      role: "Demo customer",
      context: "Shopping as a guest",
      initials: "AG",
    },
    nav: [
      item("Home", "/customer", Home, true),
      item("Find a Product", "/customer/products", Search),
      item("Store Map", "/customer/map", MapIcon),
      item("Facilities", "/customer/facilities", MapPinned),
      item("Store Info", "/customer/store", Info),
    ],
  },
  employee: {
    id: "employee",
    label: "Employee",
    home: "/employee",
    tagline: "Benefits, personal reminders and company updates.",
    icon: UserRound,
    admin: false,
    profile: {
      name: "Jamie Reyes",
      role: "Sales Associate",
      context: "PRG Demo Store — Cebu",
      initials: "JR",
    },
    nav: [
      item("Dashboard", "/employee", LayoutDashboard, true),
      item("Benefits", "/employee/benefits", Gift),
      item("My Tasks", "/employee/tasks", CheckSquare),
      item("Announcements", "/employee/announcements", Bell),
      item("Profile", "/employee/profile", UserRound),
    ],
  },
  "store-admin": {
    id: "store-admin",
    label: "Store Admin",
    home: "/store-admin/products",
    tagline: "Manage sample products, sections and facilities.",
    icon: Store,
    admin: true,
    profile: {
      name: "Carmen Dela Cruz",
      role: "Store Admin",
      context: "PRG Demo Store — Cebu",
      initials: "CD",
    },
    nav: [
      item("Products", "/store-admin/products", Package),
      item("Sections", "/store-admin/sections", LayoutGrid),
      item("Facilities", "/store-admin/facilities", MapPinned),
    ],
  },
  "hr-admin": {
    id: "hr-admin",
    label: "HR Admin",
    home: "/hr-admin/benefits",
    tagline: "Manage sample benefits and announcements.",
    icon: Users,
    admin: true,
    profile: { name: "Paolo Lim", role: "HR Admin", context: "Head office (demo)", initials: "PL" },
    nav: [
      item("Benefits", "/hr-admin/benefits", Gift),
      item("Announcements", "/hr-admin/announcements", Megaphone),
    ],
  },
  "system-admin": {
    id: "system-admin",
    label: "System Admin",
    home: "/system-admin",
    tagline: "Demo counts, roles, branches and activity.",
    icon: ShieldCheck,
    admin: true,
    profile: {
      name: "Rina Navarro",
      role: "System Admin",
      context: "Head office (demo)",
      initials: "RN",
    },
    nav: [item("Overview", "/system-admin", Building2, true)],
  },
  kiosk: {
    id: "kiosk",
    label: "Kiosk Mode",
    home: "/kiosk",
    tagline: "Touchscreen self-service for shoppers in store.",
    icon: MonitorSmartphone,
    admin: false,
    profile: {
      name: "Kiosk",
      role: "Self-service",
      context: "PRG Demo Store — Cebu",
      initials: "K",
    },
    nav: [],
  },
};

export const WORKSPACE_ORDER: WorkspaceId[] = [
  "customer",
  "employee",
  "store-admin",
  "hr-admin",
  "system-admin",
  "kiosk",
];
