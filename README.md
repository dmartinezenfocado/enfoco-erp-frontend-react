# Enfoco ERP — React 19 Frontend

Modern Enterprise Resource Planning SPA built with **React 19**, **TypeScript (strict mode)**, **Vite**, **React Hook Form**, **Zod**, and **Firebase Authentication**, designed to connect seamlessly to the `.NET 10` Clean Architecture backend (`backend-dotnet`).

## Architecture & Engineering Principles

- **Custom Hook Separation Pattern**: Every feature separates state management, API orchestration, filtering, and mutation handlers inside `features/<module>/hooks/use<Module>.ts`, keeping `.tsx` files purely presentational.
- **Strict Component Size Discipline**: Every visual component (`.tsx`) is aggressively decomposed and kept strictly under **200 lines of code**.
- **Declarative Forms & Schema Validation**: 100% of forms (authentication, CRM leads & notes, B2B/B2C clients, inventory & stock adjustments, dynamic line-item orders/invoices, payments, employees, and company settings) use **React Hook Form** + **Zod** (`@hookform/resolvers/zod`).
- **Nordic Editorial Light SaaS Design**: Crisp light porcelain canvas (`#F7F8FA`), pure white cards (`#FFFFFF`), deep slate navigation (`#0F172A`), Forest Emerald accent (`#059669`), and tabular monospace numerals (`JetBrains Mono`) for financial figures.
- **Compile-Time Safe Bilingual i18n (ES / EN)**: Full Spanish and English support with `localStorage` persistence and automatic `<html lang>` synchronization.
- **Zero `any`, Zero `eslint-disable`, Zero Mocks**.

## Security Highlights

- **Scoped JWT Attachment**: Firebase ID Tokens are only attached to requests targeting `VITE_API_BASE_URL` or relative `/api/` paths — never leaked to external origins.
- **Automatic Session Expiry Recovery**: Any `401 Unauthorized` response signs out the Firebase session and redirects to `/login`.
- **Route Guards**: `ProtectedRoute` and `GuestRoute` isolate authenticated routes from public auth screens.
- **Strong Password & Anti-Enumeration Auth**: Registration enforces password complexity via Zod; login collapses authentication failures into a generic error message.
- **Accessible Confirmation Dialogs**: Custom `<Modal>` and `ConfirmDialog` replace native browser popups (`confirm`/`alert`).
- **Referrer Hardening**: `<meta name="referrer" content="strict-origin-when-cross-origin" />`.

## Folder Structure

```text
src/
├── core/               # Config, Firebase init, scoped apiClient, Auth, i18n (ES/EN), Confirm dialog, ERP types
├── shared/             # Reusable presentational primitives (Modal, KpiCard, StatusBadge, LineItemsEditor, etc.)
├── features/
│   ├── layout/         # AppShell, Sidebar, Header
│   ├── auth/           # Login, Register, ResetPassword + Zod schemas + custom hooks
│   ├── dashboard/      # Executive KPIs, PipelineCard, RecentSalesCard, QuickActionsCard
│   ├── crm/            # 4-stage Kanban pipeline, auto-client conversion, notes panel
│   ├── clients/        # B2B / B2C directory + reusable ClientFormModal
│   ├── inventory/      # Product catalog, valuation KPIs, stock adjustment modal
│   ├── sales/          # Quotations, confirmation, invoice generation, dynamic line items
│   ├── purchasing/     # Purchase orders & warehouse receipt flow
│   ├── invoicing/      # Invoices, partial/full payment modal, receivables KPIs
│   ├── employees/      # Team directory & active payroll summary
│   └── settings/       # Company profile & .NET 10 backend health status
└── styles/             # Design tokens & clean global utility stylesheets
```

## Local Setup

1. Copy `.env.example` to `.env` and fill in your API URL and Firebase Web SDK keys:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run locally (defaults to `http://localhost:5173`):
   ```bash
   npm run dev
   ```
4. Quality gates:
   ```bash
   npm run lint
   npm run typecheck
   npm test
   npm run build
   ```

