# 3D Bharat - Full Stack Dashboard

**Deployed Application:** https://investor-dashboard-next-ten.vercel.app/

**GitHub Repository:** https://github.com/PRANAYKAJE/Investor-Dashboard-Next


This project is a highly interactive, data-rich web dashboard built for investors and corporate entities. It was bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) and utilizes a completely simulated frontend-only backend environment to meet the strict API-less constraints of the assignment.

---
## Getting Started

First, Install dependencies:

```bash
npm i

then, run the development server:

npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.
---

## Screenshots

Dashboard

<p align="center"> <img src="./screenshots/dashboard.jpeg" width="90%" alt="Dashboard" /> </p>
Analytics
<p align="center"> <img src="./screenshots/analytics.jpeg" width="90%" alt="Analytics" /> </p>
Deals
<p align="center"> <img src="./screenshots/deal.jpeg" width="90%" alt="Deals" /> <img src="./screenshots/deals-show.jpeg" width="90%" alt="Deal Details" /> </p>
Recommendations
<p align="center"> <img src="./screenshots/recommendation.jpeg" width="90%" alt="Recommendations" /> </p>
Saved
<p align="center"> <img src="./screenshots/saved.jpeg" width="90%" alt="Saved Investments" /> </p>
Mobile
<p align="center"> <img src="./screenshots/dashboard-mob.jpeg" width="45%" alt="Mobile Dashboard" /> <img src="./screenshots/deal-mob.jpeg" width="45%" alt="Mobile Deals" /> </p>

---

## 🏗 Architecture Explanation

The application follows a strict feature-based architecture utilizing the Next.js App Router, completely separating UI components from business logic.

- **UI Layer (`src/components` & `src/app`):** Contains pure React components and Next.js page routes styled with Tailwind CSS. No complex data manipulation occurs here.
- **State Management (`src/store`):** Redux Toolkit manages global states, specifically the "My Pipeline" (investments) feature, and handles `localStorage` hydration to persist user data across sessions without hydration mismatch errors.
- **Business Logic (`src/utils`):** Mathematical calculations, such as the scoring matrix for the recommendation engine, are extracted into pure TypeScript functions for maximum testability and decoupling from React.
- **Hooks (`src/hooks`):** Custom hooks (e.g., `useRecommendationEngine`) bridge the pure business logic with React's memoization lifecycle.
- **Service Layer (`src/services`):** Simulates a real-world backend API using asynchronous Promises and artificial latency.

---

## 🔄 Data Flow Design

Because no external APIs are used, the application relies on a simulated data flow pipeline:

1.  **Data Generation:** A mock dataset of 75+ deals and users is generated inside the `src/types` and `src/services` layer.
2.  **Service Request:** UI components call methods like `dealService.getDeals(filters)`.
3.  **Simulated Latency & Processing:** The service layer applies a simulated network delay (300ms–800ms). It then processes multi-parameter filtering, sorting, and pagination locally before resolving the Promise.
4.  **State Updates:** Components receive the resolved data and update local state (via `useState`) or global state (via Redux `useAppDispatch`).
5.  **Persistence:** Actions like "Saving a Deal" dispatch to Redux, which synchronizes the saved IDs with the browser's `localStorage`. On application reload, Redux hydrates from `localStorage` before fetching the full deal objects from the service layer.

---

## ⚡ Optimization Strategies

- **Memoization (`useMemo`):** The AI Recommendation Engine processes dozens of mathematical evaluations across arrays of deal data. `useMemo` ensures this intensive calculation only runs when the raw deal data or the user's explicit filter preferences change.
- **Debouncing:** The Deal Explorer search input implements a 500ms debounce interval using a custom `useEffect` timer. This prevents the application from triggering heavy array filtering operations and simulated API calls on every keystroke.
- **Server Components & Client Boundaries:** Leveraging the Next.js App Router, components are kept as Server Components where possible, with `"use client"` boundaries pushed down to specific interactive islands (like charts, lists, and forms) to minimize the JavaScript bundle sent to the browser.
- **Icon Optimization:** The `lucide-react` library is used for vector graphics, ensuring icons scale perfectly without requiring heavy image assets.

---

## 📁 Folder Structure

```text
├── public/                 # Static assets (fonts, icons, raw SVGs)
├── screenshots/            # Directory containing project UI screenshots and demo GIFs
├── src/
│   ├── app/                # Next.js App Router pages (/, /explorer, /deals/[id], etc.)
│   ├── components/
│   │   ├── dashboard/      # Domain-specific UI widgets (Charts, Deal Cards, Funnels)
│   │   └── layout/         # Structural components (Sidebar, Header)
│   ├── hooks/              # Custom React hooks (useRecommendationEngine)
│   ├── services/           # Simulated API layer (dealService with mock data)
│   ├── store/              # Redux Toolkit configuration and slices
│   ├── types/              # TypeScript interfaces and type definitions
│   └── utils/              # Pure business logic and helper functions
├── tailwind.config.ts      # Tailwind styling and design system configuration
└── package.json            # Project dependencies and scripts
```
