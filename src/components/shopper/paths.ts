import { CEBU } from "@/lib/demo-data";

export const SHOP_PATHS = {
  customer: {
    home: "/customer",
    products: "/customer/products",
    product: "/customer/products/$productId",
    map: "/customer/map",
    facilities: "/customer/facilities",
    store: "/customer/store",
  },
  kiosk: {
    home: "/kiosk",
    products: "/kiosk/products",
    product: "/kiosk/products/$productId",
    map: "/kiosk/map",
    facilities: "/kiosk/facilities",
    store: "/kiosk/store",
  },
} as const;

export type ShopMode = keyof typeof SHOP_PATHS;

/** A kiosk belongs to one store; customers choose their branch. */
export const fixedBranchFor = (mode: ShopMode): string | undefined =>
  mode === "kiosk" ? CEBU : undefined;
