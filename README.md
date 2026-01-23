# 🚀 Future Attack Computer — MVP + Phase 2.1 Analytics

> A governance-ready simulation platform demonstrating future offensive & defensive cyber scenarios  
> with real-time analytics, audit trails, and investor-grade reporting.

<div align="center">

![Phase](https://img.shields.io/badge/Phase-2.1-brightgreen.svg?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)
![Framework](https://img.shields.io/badge/Framework-Next.js-black.svg?style=for-the-badge&logo=next.js)
![Language](https://img.shields.io/badge/Language-TypeScript-blue.svg?style=for-the-badge&logo=typescript)
![Status](https://img.shields.io/badge/Status-Active-brightgreen.svg?style=for-the-badge)

</div>

---

# 📌 Table of Contents

1. [Project Overview](#-1-প্রজেক্ট-ওভারভিউ-bangla)
2. [Phase 2.1 — Advanced Analytics & Reporting](#-phase-21--advanced-analytics--reporting)
3. [Folder Structure](#️-folder-structure)
4. [Data Model](#-data-model)
5. [Analytics Engine](#️-analytics-engine)
6. [Global Store](#-global-store)
7. [Investor Dashboard](#-investor-dashboard)
8. [Reports](#-reports)
9. [Export Utilities](#-export-utilities)
10. [Integration](#-integration-how-to-connect-with-simulation)
11. [Next Phase](#-next-phase)
12. [Notes for Developers](#-notes-for-developers)
13. [Governance & Security Architecture](#-governance--security-architecture-stride-threat-model)
14. [Installation](#-installation)
15. [Run (Dev)](#-run-dev)
16. [Build](#-build)
17. [Contribution](#-contribution)
18. [License](#-license)

---

# 🇧🇩 1. প্রজেক্ট ওভারভিউ (Bangla)

এই প্রজেক্টটি একটি **Future Attack Computer** ডেমো অ্যাপ, যা offensive + defensive cyber scenarios সিমুলেট করে।  
Phase 1 এ UI/UX, simulation engine, scenario routing, export এবং installer তৈরি হয়েছে।  
Phase 2.1 এ **Advanced Analytics & Reporting** যোগ করা হয়েছে, যা ইনভেস্টরদের জন্য data-driven proof তৈরি করে।

---

# 🇬🇧 1. Project Overview (English)

This project is a “Future Attack Computer” demo app that simulates offensive and defensive cyber scenarios.  
Phase 1 delivered UI/UX, simulation engine, routing, export, and installer.  
Phase 2.1 adds **Advanced Analytics & Reporting**, providing data-driven proof for investors.

---

# 🎯 Phase 2.1 — Advanced Analytics & Reporting

## 🇧🇩 উদ্দেশ্য (Bangla)

Phase 2.1 মডিউলটি simulation run থেকে analytics তৈরি করে, যেমন:

- Risk trend (moving average, peak detection)
- Lifecycle adoption (feature usage over time)
- Audit trail (start/pause/reset/event)
- Exportable reports (CSV, JSON, PDF)
- Investor dashboard (summary + charts)

## 🇬🇧 Purpose (English)

Phase 2.1 builds analytics from simulation runs:

- Risk trend (moving average, peak detection)
- Lifecycle adoption (feature usage over time)
- Audit trail (start/pause/reset/event)
- Exportable reports (CSV, JSON, PDF)
- Investor dashboard (summary + charts)

---

# 🧩 Features (Bangla + English)

| Feature | Bangla | English |
|--------|--------|---------|
| Risk Trend | ঝুঁকি প্রবণতা বিশ্লেষণ | Risk trend analysis |
| Audit Logs | প্রতিটি ইভেন্টের audit trail | Event audit trail |
| Export | CSV/JSON/PDF export | CSV/JSON/PDF export |
| Investor Dashboard | চার্ট + summary | Charts + summary |
| Governance Ready | audit trail + reporting | audit trail + reporting |

---

# 🗂️ Folder Structure

```
src/
├── analytics/           # Analytics engine
│   └── analyticsEngine.ts
├── models/              # Data models
│   └── analytics.ts
├── pages/
│   ├── InvestorDashboard/
│   │   └── InvestorDashboard.tsx
│   ├── Reports/
│   │   └── Reports.tsx
├── store/
│   └── analyticsContext.tsx
├── utils/
│   ├── export.ts
│   └── auditExport.ts
```

---

# 🧠 Data Model

### `models/analytics.ts`

Defines:

- `ScenarioRun` — Completed simulation run
- `TimelinePoint` — tick + risk value
- `AuditEntry` — event log

---

# ⚙️ Analytics Engine

### `analytics/analyticsEngine.ts`

Includes:

- `computePeakRisk()`
- `computeAvgRisk()`
- `movingAverage()`
- `buildScenarioRun()`

---

# 🌐 Global Store

### `store/analyticsContext.tsx`

Provides:

- `runs[]` — all completed scenario runs
- `addRun(run)` — add a new run

Wrap the app:

```tsx
<AnalyticsProvider>
  <App />
</AnalyticsProvider>
```

---

# 📊 Investor Dashboard

### `pages/InvestorDashboard/InvestorDashboard.tsx`

Displays:

- Peak Risk
- Average Risk
- Risk Trend chart

---

# 🧾 Reports

### `pages/Reports/Reports.tsx`

Includes:

- Export audit logs (CSV/JSON)
- Run summary
- Future: PDF export

---

# 📤 Export Utilities

### `utils/auditExport.ts`

- `exportAuditCSV()`
- `exportAuditJSON()`

### `utils/export.ts`

- `exportCSV()`
- `exportPDF()` (jsPDF)

---

# 🔌 Integration (How to connect with Simulation)

When a simulation ends:

```ts
const run = buildScenarioRun('ai_phishing', timeline, auditLog);
addRun(run);
```

Now your analytics module will automatically show up in:

- Investor Dashboard
- Reports
- Export

---

# 🧭 Next Phase

Phase 2.2 will add:

- AI-driven Scenario Generator
- Scenario templates
- Random event generation

Phase 2.3 will add:

- User auth
- License key validation
- Enterprise mode

---

# ✅ Notes for Developers

- This module is intentionally framework-agnostic
- You can replace Recharts with Chart.js if needed
- Export logic can be extended to include PDF bundles

---

# 🔒 Governance & Security Architecture (STRIDE Threat Model)

Our AI Scenario Engine is built with a “Security by Design” philosophy. We treat AI as a governed subsystem, where every failure mode is anticipated, bounded, logged, and auditable. The following STRIDE model summarizes our approach to mitigating AI-specific risks.

| STRIDE | Threat Category        | Mitigation Strategy                                               |
| ------ | ---------------------- | ----------------------------------------------------------------- |
| S      | Spoofing               | Auth-bound ownership & metadata integrity checks.                 |
| T      | Tampering              | Schema-first validation, output firewalls, and hash-chaining.     |
| R      | Repudiation            | Cryptographic attribution via versioning and prompt hashing.      |
| I      | Information Disclosure | Narrative abstraction rules and industry risk bucketing.          |
| D      | Denial of Service      | Rate limiting, quotas, and license-tier gating.                   |
| E      | Elevation of Privilege | Role-based complexity access and server-authoritative generation. |

This demonstrates that we understand not only what our AI does, but also how it can fail, and we have planned for it.

---

# 🇧🇩 গভর্নেন্স ও নিরাপত্তা আর্কিটেকচার (STRIDE থ্রেট মডেল)

আমাদের AI সিনারিও ইঞ্জিন "ডিজাইন দ্বারা নিরাপত্তা" দর্শন নিয়ে তৈরি। আমরা AI-কে একটি নিয়ন্ত্রিত সাব-সিস্টেম হিসেবে দেখি, যেখানে প্রতিটি ব্যর্থতার ধরণ পূর্ব-অনুমান করা হয়, সীমাবদ্ধ করা হয়, লগ করা হয় এবং অডিটযোগ্য। নিম্নলিখিত STRIDE মডেলটি AI-নির্দিষ্ট ঝুঁকি নিরসনে আমাদের পদ্ধতি সংক্ষিপ্ত করে।

| STRIDE | হুমকির বিভাগ            | প্রশমন কৌশল                                                          |
| ------ | ---------------------- | ---------------------------------------------------------------------- |
| S      | স্পুফিং                 | প্রমাণীকরণ-ভিত্তিক মালিকানা এবং মেটাডেটা অখণ্ডতা যাচাই।                 |
| T      | টেম্পারিং                | স্কিমা-প্রথম বৈধতা, আউটপুট ফায়ারওয়াল এবং হ্যাশ-চেইনিং।              |
| R      | অস্বীকৃতি                | সংস্করণ এবং প্রম্পট হ্যাশিংয়ের মাধ্যমে ক্রিপ্টোগ্রাফিক অ্যাট্রিবিউশন। |
| I      | তথ্য প্রকাশ              | ন্যারেটিভ অ্যাবস্ট্রাকশন নিয়ম এবং ইন্ডাস্ট্রি ঝুঁকি গ্রুপিং।             |
| D      | পরিষেবা ব্যাহত করা      | রেট লিমিটিং, কোটা এবং লাইসেন্স-স্তর গেটিং।                             |
| E      | সুবিধা বৃদ্ধি            | ভূমিকা-ভিত্তিক জটিলতা অ্যাক্সেস এবং সার্ভার-কর্তৃত্বমূলক জেনারেশন।        |

এটি প্রমাণ করে যে আমরা শুধু জানি না আমাদের AI কী করে, বরং এটি কীভাবে ব্যর্থ হতে পারে এবং তার জন্যও আমরা পরিকল্পনা করেছি।

---

# 📦 Installation

```bash
npm install
```

---

# 🚀 Run (Dev)

```bash
npm run dev
```

---

# 🛠️ Build

```bash
npm run build
```

---

# 🧑‍💻 Contribution

- Fork the repo
- Create a feature branch
- Submit a PR
- Use semantic commit messages

---

# 📄 License

MIT License.
