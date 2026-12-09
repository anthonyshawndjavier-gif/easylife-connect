import { CreditCard, DoorOpen, Headset, MapPin, Shirt, Toilet } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { FacilityType } from "@/lib/demo-data";

export const FACILITY_ICONS: Record<FacilityType, LucideIcon> = {
  cashier: CreditCard,
  "fitting-room": Shirt,
  "customer-service": Headset,
  restroom: Toilet,
  entrance: DoorOpen,
  other: MapPin,
};
