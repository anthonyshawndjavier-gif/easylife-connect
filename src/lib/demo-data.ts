// All content in this file is fictional sample data for the PRG EasyLife prototype.

export type Branch = {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: { days: string; time: string }[];
  status: "Active" | "Setup pending";
};

/** Map positions use a 12 x 8 grid (columns x rows), origin at the top-left. */
export type Section = {
  id: string;
  branchId: string;
  name: string;
  description: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export type FacilityType =
  "cashier" | "fitting-room" | "customer-service" | "restroom" | "entrance" | "other";

export type Facility = {
  id: string;
  branchId: string;
  type: FacilityType;
  name: string;
  description: string;
  x: number;
  y: number;
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  sku: string;
  shelfHint: string;
  /** branchId -> sectionId */
  placements: Record<string, string>;
};

export type Benefit = {
  id: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  eligibility: string[];
  steps: string[];
  archived: boolean;
};

export type Announcement = {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  body: string;
  archived: boolean;
};

export type Recurrence = "none" | "daily" | "weekly" | "monthly";

export type Task = {
  id: string;
  title: string;
  notes: string;
  dueDate: string;
  recurrence: Recurrence;
  done: boolean;
};

export type DemoRole = "Customer" | "Employee" | "Store Admin" | "HR Admin" | "System Admin";

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  role: DemoRole;
  branch: string;
};

export type AuditEntry = { id: string; at: string; actor: string; action: string };

export const DEMO_ROLES: DemoRole[] = [
  "Customer",
  "Employee",
  "Store Admin",
  "HR Admin",
  "System Admin",
];

export const FACILITY_LABELS: Record<FacilityType, string> = {
  cashier: "Cashier",
  "fitting-room": "Fitting room",
  "customer-service": "Customer service",
  restroom: "Restroom",
  entrance: "Entrance",
  other: "Other",
};

export const RECURRENCE_LABELS: Record<Recurrence, string> = {
  none: "Does not repeat",
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
};

export const CEBU = "br-cebu";
export const MANDAUE = "br-mandaue";
export const LAPU = "br-lapulapu";

export const seedBranches: Branch[] = [
  {
    id: CEBU,
    name: "PRG Demo Store — Cebu",
    city: "Cebu City",
    address: "Level 1, Sample Plaza, 100 Prototype Avenue, Cebu City (fictional address)",
    phone: "(032) 555-0100 · demo line, not in service",
    hours: [
      { days: "Monday – Thursday", time: "10:00 AM – 9:00 PM" },
      { days: "Friday – Saturday", time: "10:00 AM – 10:00 PM" },
      { days: "Sunday", time: "9:00 AM – 9:00 PM" },
    ],
    status: "Active",
  },
  {
    id: MANDAUE,
    name: "PRG Demo Store — Mandaue",
    city: "Mandaue City",
    address: "Ground Floor, Example Centre, 22 Mockup Street, Mandaue City (fictional address)",
    phone: "(032) 555-0140 · demo line, not in service",
    hours: [
      { days: "Monday – Saturday", time: "10:00 AM – 9:00 PM" },
      { days: "Sunday", time: "10:00 AM – 8:00 PM" },
    ],
    status: "Active",
  },
  {
    id: LAPU,
    name: "PRG Demo Store — Lapu-Lapu",
    city: "Lapu-Lapu City",
    address: "Unit 5, Placeholder Arcade, 8 Sandbox Road, Lapu-Lapu City (fictional address)",
    phone: "(032) 555-0180 · demo line, not in service",
    hours: [{ days: "Daily", time: "10:00 AM – 8:00 PM" }],
    status: "Setup pending",
  },
];

export const seedSections: Section[] = [
  {
    id: "sec-grocery",
    branchId: CEBU,
    name: "Fresh & Grocery",
    description: "Pantry staples, snacks, drinks and chilled items.",
    x: 0,
    y: 0,
    w: 4,
    h: 3,
  },
  {
    id: "sec-home",
    branchId: CEBU,
    name: "Home & Living",
    description: "Lighting, linens, kitchenware and storage.",
    x: 4,
    y: 0,
    w: 4,
    h: 3,
  },
  {
    id: "sec-electronics",
    branchId: CEBU,
    name: "Electronics",
    description: "Audio, mobile accessories and small gadgets.",
    x: 8,
    y: 0,
    w: 4,
    h: 3,
  },
  {
    id: "sec-women",
    branchId: CEBU,
    name: "Women's Apparel",
    description: "Dresses, tops and everyday wear.",
    x: 0,
    y: 3,
    w: 3,
    h: 3,
  },
  {
    id: "sec-men",
    branchId: CEBU,
    name: "Men's Apparel",
    description: "Shirts, shorts and casual wear.",
    x: 3,
    y: 3,
    w: 3,
    h: 3,
  },
  {
    id: "sec-kids",
    branchId: CEBU,
    name: "Kids & Toys",
    description: "Toys, games and children's clothing.",
    x: 6,
    y: 3,
    w: 3,
    h: 3,
  },
  {
    id: "sec-beauty",
    branchId: CEBU,
    name: "Health & Beauty",
    description: "Body care, grooming and wellness items.",
    x: 9,
    y: 3,
    w: 3,
    h: 2,
  },
  {
    id: "sec-seasonal",
    branchId: CEBU,
    name: "Seasonal & Promo",
    description: "Holiday picks and limited-time displays.",
    x: 0,
    y: 6,
    w: 3,
    h: 2,
  },

  {
    id: "man-grocery",
    branchId: MANDAUE,
    name: "Grocery",
    description: "Everyday food and drinks.",
    x: 0,
    y: 0,
    w: 6,
    h: 3,
  },
  {
    id: "man-home",
    branchId: MANDAUE,
    name: "Home & Electronics",
    description: "Home goods and gadgets share this zone.",
    x: 6,
    y: 0,
    w: 6,
    h: 3,
  },
  {
    id: "man-apparel",
    branchId: MANDAUE,
    name: "Apparel",
    description: "Clothing for women, men and kids.",
    x: 0,
    y: 3,
    w: 7,
    h: 3,
  },
  {
    id: "man-beauty",
    branchId: MANDAUE,
    name: "Health & Beauty",
    description: "Body care and grooming.",
    x: 7,
    y: 3,
    w: 5,
    h: 3,
  },
];

export const seedFacilities: Facility[] = [
  {
    id: "fac-entrance",
    branchId: CEBU,
    type: "entrance",
    name: "Main Entrance",
    description:
      "Ground-level entrance facing the plaza walkway. Baskets and carts are just inside.",
    x: 6.5,
    y: 7.5,
  },
  {
    id: "fac-cashier",
    branchId: CEBU,
    type: "cashier",
    name: "Cashier Lanes 1–6",
    description:
      "Six staffed lanes. Lane 1 is a priority lane for seniors, PWDs and expectant mothers.",
    x: 4.6,
    y: 6.7,
  },
  {
    id: "fac-service",
    branchId: CEBU,
    type: "customer-service",
    name: "Customer Service Desk",
    description: "Returns, exchanges, gift wrapping and general questions.",
    x: 8.6,
    y: 6.7,
  },
  {
    id: "fac-fitting",
    branchId: CEBU,
    type: "fitting-room",
    name: "Fitting Rooms",
    description:
      "Eight fitting rooms between Women's and Men's Apparel. Up to five items per visit.",
    x: 3,
    y: 5.3,
  },
  {
    id: "fac-restroom",
    branchId: CEBU,
    type: "restroom",
    name: "Restrooms",
    description:
      "Restrooms and a baby-changing room at the back-right corner, past Health & Beauty.",
    x: 10.9,
    y: 5.8,
  },

  {
    id: "man-entrance",
    branchId: MANDAUE,
    type: "entrance",
    name: "Front Entrance",
    description: "Street-side entrance with cart bay.",
    x: 6,
    y: 7.5,
  },
  {
    id: "man-cashier",
    branchId: MANDAUE,
    type: "cashier",
    name: "Cashier Lanes 1–4",
    description: "Four staffed lanes near the entrance.",
    x: 4,
    y: 6.8,
  },
  {
    id: "man-service",
    branchId: MANDAUE,
    type: "customer-service",
    name: "Customer Service",
    description: "Returns and enquiries.",
    x: 8.4,
    y: 6.8,
  },
];

const place = (cebu: string, mandaue?: string): Record<string, string> =>
  mandaue ? { [CEBU]: cebu, [MANDAUE]: mandaue } : { [CEBU]: cebu };

export const seedProducts: Product[] = [
  {
    id: "p-coffee",
    name: "Sunrise Roast Ground Coffee 250g",
    brand: "Sunrise Roast",
    category: "Grocery",
    sku: "DEMO-0001",
    description: "Medium-roast ground coffee with a smooth, chocolatey finish. Sample listing.",
    shelfHint: "Aisle 2 · hot beverages, eye-level shelf",
    placements: place("sec-grocery", "man-grocery"),
  },
  {
    id: "p-chips",
    name: "Isla Crunch Banana Chips 150g",
    brand: "Isla Crunch",
    category: "Grocery",
    sku: "DEMO-0002",
    description: "Lightly sweetened banana chips in a resealable pack. Sample listing.",
    shelfHint: "Aisle 4 · local snacks",
    placements: place("sec-grocery", "man-grocery"),
  },
  {
    id: "p-lamp",
    name: "Lumina LED Desk Lamp",
    brand: "Lumina",
    category: "Home & Living",
    sku: "DEMO-0003",
    description:
      "Dimmable desk lamp with three colour temperatures and a USB charging port. Sample listing.",
    shelfHint: "Lighting wall, left side",
    placements: place("sec-home", "man-home"),
  },
  {
    id: "p-towel",
    name: "Habi Cotton Bath Towel",
    brand: "Habi Home",
    category: "Home & Living",
    sku: "DEMO-0004",
    description: "Soft, quick-drying cotton bath towel in four neutral colours. Sample listing.",
    shelfHint: "Bath linens, centre gondola",
    placements: place("sec-home", "man-home"),
  },
  {
    id: "p-earbuds",
    name: "Voltix Air Wireless Earbuds",
    brand: "Voltix",
    category: "Electronics",
    sku: "DEMO-0005",
    description: "Compact wireless earbuds with a pocket charging case. Sample listing.",
    shelfHint: "Audio counter · ask staff for the display unit",
    placements: place("sec-electronics", "man-home"),
  },
  {
    id: "p-powerbank",
    name: "Voltix 10,000 mAh Power Bank",
    brand: "Voltix",
    category: "Electronics",
    sku: "DEMO-0006",
    description: "Slim power bank with two output ports. Sample listing.",
    shelfHint: "Mobile accessories, pegboard wall",
    placements: place("sec-electronics"),
  },
  {
    id: "p-dress",
    name: "Marea Linen Shirt Dress",
    brand: "Marea",
    category: "Women's Apparel",
    sku: "DEMO-0007",
    description: "Relaxed-fit linen-blend shirt dress with a removable belt. Sample listing.",
    shelfHint: "Front rack, new arrivals",
    placements: place("sec-women", "man-apparel"),
  },
  {
    id: "p-shorts",
    name: "Tindog Everyday Chino Shorts",
    brand: "Tindog",
    category: "Men's Apparel",
    sku: "DEMO-0008",
    description: "Stretch cotton chino shorts for daily wear. Sample listing.",
    shelfHint: "Folded table near the fitting rooms",
    placements: place("sec-men", "man-apparel"),
  },
  {
    id: "p-bricks",
    name: "Bloko Building Bricks Set (120 pcs)",
    brand: "Bloko",
    category: "Kids & Toys",
    sku: "DEMO-0009",
    description: "Colourful starter brick set for ages 4 and up. Sample listing.",
    shelfHint: "Toy aisle, lower shelves",
    placements: place("sec-kids", "man-apparel"),
  },
  {
    id: "p-raincoat",
    name: "Kumot Kids Raincoat",
    brand: "Kumot Kids",
    category: "Kids & Toys",
    sku: "DEMO-0010",
    description: "Lightweight hooded raincoat with reflective trim. Sample listing.",
    shelfHint: "Kids' outerwear rack",
    placements: place("sec-kids"),
  },
  {
    id: "p-bodywash",
    name: "Dalisay Gentle Body Wash 400ml",
    brand: "Dalisay",
    category: "Health & Beauty",
    sku: "DEMO-0011",
    description: "Mild, lightly scented body wash. Sample listing.",
    shelfHint: "Bath & body, shelf 3",
    placements: place("sec-beauty", "man-beauty"),
  },
  {
    id: "p-basket",
    name: "Salo-Salo Holiday Gift Basket",
    brand: "Salo-Salo",
    category: "Seasonal",
    sku: "DEMO-0012",
    description: "Ready-to-give basket of pantry treats for the holidays. Sample listing.",
    shelfHint: "Promo island beside the entrance",
    placements: place("sec-seasonal"),
  },
];

export const seedBenefits: Benefit[] = [
  {
    id: "b-wellness",
    name: "Wellness Day Leave",
    category: "Time off",
    summary: "Two extra paid days a year to rest and recharge.",
    description:
      "A sample benefit that gives eligible team members two additional paid days off per calendar year, separate from regular leave credits, to be used for rest or personal wellbeing.",
    eligibility: [
      "Regular employees who have completed six months of service",
      "Not available during blackout dates set by the store",
    ],
    steps: [
      "Pick a date at least seven days ahead",
      "File a Wellness Day request with your team lead",
      "Wait for confirmation before making plans",
    ],
    archived: false,
  },
  {
    id: "b-discount",
    name: "Employee Discount Program",
    category: "Shopping",
    summary: "A sample 10% discount on selected in-store items.",
    description:
      "A sample program offering team members a discount on selected regular-priced merchandise at participating demo stores. The percentage and coverage shown here are placeholders.",
    eligibility: [
      "All active employees with a valid company ID",
      "For personal purchases only; some categories are excluded",
    ],
    steps: [
      "Bring your company ID to any cashier lane",
      "Tell the cashier you are using the employee discount before scanning",
      "Keep your receipt for your records",
    ],
    archived: false,
  },
  {
    id: "b-learning",
    name: "Learning & Development Grant",
    category: "Growth",
    summary: "Support for short courses and certifications related to your role.",
    description:
      "A sample grant that helps cover fees for approved short courses, workshops or certifications that build skills relevant to your current or future role.",
    eligibility: [
      "Regular employees with at least one year of service",
      "Course must be approved before enrolment",
    ],
    steps: [
      "Choose a course and download its outline",
      "Submit a Learning Grant request with the outline attached",
      "Enrol once approved, then submit your completion certificate",
    ],
    archived: false,
  },
  {
    id: "b-shuttle",
    name: "Commuter Shuttle Support",
    category: "Commute",
    summary: "Free seats on the sample staff shuttle for closing shifts.",
    description:
      "A sample service providing shuttle rides along fixed routes for team members who finish closing shifts. Routes and schedules shown in the prototype are illustrative.",
    eligibility: ["Employees scheduled on closing shifts", "Seats are first come, first served"],
    steps: [
      "Check the shuttle route board at the staff entrance",
      "Sign up for a seat before 6:00 PM on the day of your shift",
      "Board at the staff exit with your company ID",
    ],
    archived: false,
  },
  {
    id: "b-family",
    name: "Family Day Pass",
    category: "Community",
    summary: "Bring your family to the yearly team celebration.",
    description:
      "A sample perk that lets team members bring up to four family members to the annual Family Day event, with games, food stalls and store tours.",
    eligibility: ["All active employees", "Up to four guests per employee"],
    steps: [
      "Watch for the Family Day announcement",
      "Register your guests using the sign-up sheet from your team lead",
      "Collect your passes one week before the event",
    ],
    archived: false,
  },
];

export const seedAnnouncements: Announcement[] = [
  {
    id: "a-holiday",
    title: "Holiday season store hours",
    category: "Operations",
    date: "2026-12-07",
    summary: "Extended closing times from December 14 to 30.",
    body: "To welcome holiday shoppers, demo stores will close one hour later from December 14 to December 30. Updated shift schedules will be shared by team leads this week. Please check your personal tasks for any changes to your regular reminders.",
    archived: false,
  },
  {
    id: "a-easylife",
    title: "Welcome to the EasyLife pilot",
    category: "Company",
    date: "2026-12-04",
    summary: "One place for benefits, reminders and updates.",
    body: "EasyLife brings benefits information, personal reminders and company announcements together in one place. This is a prototype: content is sample data, and your feedback will shape what gets built next.",
    archived: false,
  },
  {
    id: "a-uniform",
    title: "New name tags arriving in January",
    category: "People",
    date: "2026-12-02",
    summary: "Updated name tag design for all store teams.",
    body: "New name tags with larger, easier-to-read text will be handed out in January. Team leads will collect preferred display names over the coming weeks.",
    archived: false,
  },
  {
    id: "a-safety",
    title: "Quarterly safety walk-through",
    category: "Safety",
    date: "2026-11-27",
    summary: "A short walk-through with every team this month.",
    body: "Store teams will join a 20-minute safety walk-through covering exits, spill response and stockroom stacking. Schedules will be posted on the staff board.",
    archived: false,
  },
];

export const seedUsers: DemoUser[] = [
  {
    id: "u-1",
    name: "Jamie Reyes",
    email: "jamie.reyes@easylife-demo.example",
    role: "Employee",
    branch: "Cebu",
  },
  {
    id: "u-2",
    name: "Carmen Dela Cruz",
    email: "carmen.delacruz@easylife-demo.example",
    role: "Store Admin",
    branch: "Cebu",
  },
  {
    id: "u-3",
    name: "Paolo Lim",
    email: "paolo.lim@easylife-demo.example",
    role: "HR Admin",
    branch: "Head office (demo)",
  },
  {
    id: "u-4",
    name: "Rina Navarro",
    email: "rina.navarro@easylife-demo.example",
    role: "System Admin",
    branch: "Head office (demo)",
  },
  {
    id: "u-5",
    name: "Miguel Tan",
    email: "miguel.tan@easylife-demo.example",
    role: "Employee",
    branch: "Mandaue",
  },
  {
    id: "u-6",
    name: "Alex Gomez",
    email: "alex.gomez@easylife-demo.example",
    role: "Customer",
    branch: "—",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export function toDateKey(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function offsetDay(now: Date, days: number): string {
  const d = new Date(now);
  d.setDate(d.getDate() + days);
  return toDateKey(d);
}

/** Tasks are seeded relative to "now" so the demo always has something due today. */
export function seedTasks(now: Date): Task[] {
  return [
    {
      id: "t-1",
      title: "Submit availability for next week",
      notes: "Send to team lead before end of shift.",
      dueDate: offsetDay(now, 0),
      recurrence: "weekly",
      done: false,
    },
    {
      id: "t-2",
      title: "Read the holiday hours announcement",
      notes: "",
      dueDate: offsetDay(now, 1),
      recurrence: "none",
      done: false,
    },
    {
      id: "t-3",
      title: "Register guests for Family Day",
      notes: "Up to four guests.",
      dueDate: offsetDay(now, 5),
      recurrence: "none",
      done: false,
    },
    {
      id: "t-4",
      title: "Check locker and return spare key",
      notes: "",
      dueDate: offsetDay(now, -1),
      recurrence: "monthly",
      done: false,
    },
    {
      id: "t-5",
      title: "Pick up new name tag form",
      notes: "",
      dueDate: offsetDay(now, -3),
      recurrence: "none",
      done: true,
    },
  ];
}

export function seedAudit(now: Date): AuditEntry[] {
  const ago = (minutes: number) => new Date(now.getTime() - minutes * 60_000).toISOString();
  return [
    {
      id: "au-1",
      at: ago(18),
      actor: "Carmen Dela Cruz (Store Admin)",
      action: "Updated shelf hint for “Lumina LED Desk Lamp”",
    },
    {
      id: "au-2",
      at: ago(95),
      actor: "Paolo Lim (HR Admin)",
      action: "Published announcement “Holiday season store hours”",
    },
    {
      id: "au-3",
      at: ago(240),
      actor: "Rina Navarro (System Admin)",
      action: "Marked branch “PRG Demo Store — Lapu-Lapu” as setup pending",
    },
    {
      id: "au-4",
      at: ago(1500),
      actor: "Carmen Dela Cruz (Store Admin)",
      action: "Added facility “Fitting Rooms”",
    },
    { id: "au-5", at: ago(2900), actor: "System", action: "Demo data initialised" },
  ];
}
