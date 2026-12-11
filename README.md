# EasyLife Connect

Build a polished, clickable responsive web prototype named "PRG EasyLife" — a unified employee and customer convenience platform for a retail company. This is a prototype for a 3-person student/immersion team, not a production deployment. Use realistic but clearly fictional sample data. Do not use PRG logos, claim official endorsement, connect to real company systems, or collect real personal information.

PRODUCT CONCEPT
One platform with separate experiences:

1. Employee EasyLife: benefits information, personal tasks/reminders, company announcements.
2. Customer EasyLife: product search, branch selection, product-to-store-section lookup, store facilities and store map.
3. Self-service kiosk: simplified customer experience suitable for a touchscreen.
4. Admin portal: manage sample products, branches, sections, facilities, benefits, announcements.

VISUAL DIRECTION
Professional retail-tech design. Clean, modern, high-quality UI, predominantly white/off-white with black/charcoal text and restrained gray surfaces; use one subtle accent color only if needed. Clear typography, generous spacing, rounded cards, polished icons, excellent responsive behavior. Avoid generic SaaS clutter. Create a strong branded header reading "PRG EasyLife" with a small "Prototype" indicator. Do not invent an official corporate logo.

PROTOTYPE NAVIGATION
Create an obvious role/workspace switcher in the header or a dedicated prototype launcher so reviewers can switch between:

- Customer
- Employee
- Store Admin
- HR Admin
- System Admin
- Kiosk Mode
  All experiences must be navigable and visibly distinct. Use seeded demo state; no real authentication is required, but show role-aware navigation and sample profile context. Make every key CTA functional. Use local app state or localStorage for demo persistence where appropriate.

CUSTOMER EXPERIENCE

- Customer home with greeting, selected demo branch (use fictional "PRG Demo Store — Cebu"), prominent product search, and quick actions: Find a Product, Store Map, Find Facilities, Store Information.
- Product search with working search/filter over at least 8 fictional products across categories.
- Product detail with product name, category, sample image treatment or attractive placeholder, and a clear section/location result for the selected branch. Explicitly label stock availability as "Not connected" or omit it; do not imply real-time inventory.
- Store map screen: create a visually clear simplified illustrative floor map with labeled sections and facility pins/markers. Clicking a section/facility should show details. This is a schematic sample map, not a real PRG store floor plan.
- Facility directory with cashier, fitting room, customer service, restroom, and entrance examples.
- Store information screen with clearly fictional demo hours and address.

EMPLOYEE EXPERIENCE

- Employee dashboard with greeting, small task summary, benefit highlights, and announcement preview.
- Benefits directory with at least 4 fictional/sample benefits. Clearly mark them "Demo content — requires HR validation." Include detail screens with description, eligibility, and application steps. No salary, bank, medical, or other sensitive employee data.
- Personal tasks page: create, edit, complete, delete tasks; due dates; simple recurring label options. Persist demo tasks locally.
- Announcements list/detail using sample company updates, marked demo content.
- Profile page with fictional demo employee identity.

ADMIN EXPERIENCE

- Store Admin: manage sample products, branch sections and facilities; allow add/edit/delete for demo data where practical.
- HR Admin: manage sample benefits and announcements; allow add/edit/archive for demo data.
- System Admin: dashboard with demo counts, user role table, branch list, and audit activity feed. Role controls should be demonstrative only.
- Use separate navigation and role-aware access cues. Since this is a prototype, front-end role switching is simulated; label it as a demo.

KIOSK MODE

- Dedicated kiosk layout, large touch targets, simplified navigation, no employee/admin controls.
- Start screen actions: Find a Product, Browse Store Map, Find Facilities, Store Information.
- Product lookup and map navigation should work.
- Add an inactivity/session reset simulation with a visible "Start over" action; do not rely on actual hardware or browser APIs that may be unavailable.

QUALITY / DELIVERY

- Build all screens, not just a landing page.
- Ensure navigation works, search works, forms work, and CRUD demo actions work.
- Add responsive layouts for desktop, tablet, and mobile.
- Add clear empty states, toast/confirmation feedback, and accessible labels.
- Use reusable components and a consistent design system.
- Include a concise "Prototype limitations" note in an About/Info area: sample data only; no HR/ERP/inventory integrations; store map is illustrative; no production authentication.
- Finish by making the main customer and employee journeys easy to demo in under 2 minutes.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/37aaacf3-40af-4bde-b1b8-5268b3cadae6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
