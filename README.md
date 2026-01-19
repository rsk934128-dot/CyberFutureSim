# CyberFutureSim: Phase 2.1 — Advanced Analytics & Reporting

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Version](https://img.shields.io/badge/version-2.1.0-blue)

This document outlines the architecture and implementation of the **Phase 2.1 Advanced Analytics & Reporting module** for the CyberFutureSim platform.

---

## Table of Contents

1.  [**Bilingual Summary (সারাংশ)**](#-bilingual-summary-সারাংশ)
    -   [Bangla (🇧🇩)](#-bangla)
    -   [English (🇬🇧)](#-english)
2.  [**Key Features**](#-key-features)
3.  [**Installation & Usage**](#-installation--usage)
4.  [**Folder Structure**](#️-folder-structure)
5.  [**Architectural Deep Dive**](#-architectural-deep-dive)
    -   [Data Model (`models/analytics.ts`)](#-data-model)
    -   [Analytics Engine (`analytics/analyticsEngine.ts`)](#️-analytics-engine)
    -   [Global Store (`store/analyticsContext.tsx`)](#-global-store)
    -   [Investor Dashboard (`InvestorDashboard.tsx`)](#-investor-dashboard)
    -   [Reports Page (`Reports.tsx`)](#-reports-page)
    -   [Export Utilities (`utils/*.ts`)](#-export-utilities)
6.  [**Integration Guide**](#-integration-guide)
7.  [**Roadmap (Next Phases)**](#-roadmap-next-phases)
8.  [**Contribution & Governance**](#-contribution--governance)

---

## 🇧🇩 Bilingual Summary (সারাংশ)

### Bangla

এই Phase 2.1 মডিউলটি `CyberFutureSim`-এর জন্য একটি **Advanced Analytics + Reporting layer**। এটি simulation run-এর প্রতিটি tick-কে ট্র্যাক করে, risk-trend বিশ্লেষণ করে এবং audit-log তৈরি করে, যা বিনিয়োগকারী এবং স্টেকহোল্ডারদের জন্য ডেটা-চালিত অন্তর্দৃষ্টি প্রদান করে।

-   **মূল উদ্দেশ্য**: বাস্তব মেট্রিক্সের মাধ্যমে সিমুলেশনের কার্যকারিতা প্রমাণ করা এবং সম্পূর্ণ governable অডিট ট্রেল প্রদান করা।
-   **গুরুত্ব**: এটি আমাদের প্ল্যাটফর্মকে একটি শিক্ষামূলক টুল থেকে একটি **investor-ready** সম্পদে রূপান্তরিত করে।

### English

This Phase 2.1 module is the **Advanced Analytics + Reporting layer** for the CyberFutureSim platform. It tracks each simulation tick, computes risk trends, and generates comprehensive audit logs to provide data-driven insights for investors and stakeholders.

-   **Core Goal**: To substantiate the simulation's effectiveness with tangible metrics and provide a fully governable audit trail.
-   **Importance**: This elevates our platform from an educational tool to an **investor-ready** asset.

---

## ✨ Key Features

-   **Real-time Analytics**: Computes Peak Risk, Average Risk, and Risk Trends.
-   **Investor-Friendly Visuals**: Interactive charts displaying risk over time with moving averages.
-   **Comprehensive Auditing**: Logs all simulation events (start, pause, reset).
-   **Versatile Exporting**: Exports run summaries and audit logs to CSV, JSON, and PDF.
-   **Scalable by Design**: Modular architecture ready for future enhancements like AI-driven scenarios (Phase 2.2) and enterprise licensing (Phase 2.3).

---

## 🚀 Installation & Usage

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:9002`.

---

## 🗂️ Folder Structure

The module is organized logically within the `src/` directory to ensure maintainability and scalability.

```
src/
├── app/
│   ├── (app)/
│   │   ├── investor-dashboard/page.tsx  (UI Layer)
│   │   └── reports/page.tsx             (UI Layer)
│   └── layout.tsx
├── lib/
│   ├── analytics/
│   │   ├── context.tsx         (Global Store)
│   │   ├── engine.ts           (Business Logic)
│   │   ├── export.ts           (Export Utilities)
│   │   └── models.ts           (Data Structures)
│   └── i18n.tsx
└── locales/
    ├── bn.json
    └── en.json
```

---

## 🛠️ Architectural Deep Dive

### 🧠 Data Model

**File**: `src/lib/analytics/models.ts`

Defines the core data structures for tracking and storing analytics data:
-   `TimelinePoint`: A single point in the simulation timeline (`{ tick, value }`).
-   `AuditEntry`: A log entry for a specific simulation event (`{ timestamp, event, details }`).
-   `ScenarioRun`: A complete record of a single simulation run, containing the timeline, audit log, and a computed summary.

### ⚙️ Analytics Engine

**File**: `src/lib/analytics/engine.ts`

This file contains the core business logic for processing raw simulation data into meaningful metrics.
-   `computePeakRisk()`: Calculates the highest risk score achieved during a run.
-   `computeAvgRisk()`: Calculates the average risk score.
-   `movingAverage()`: Computes the moving average of risk for trend analysis.
-   `buildScenarioRun()`: Assembles the final `ScenarioRun` object after a simulation concludes.

### 🧩 Global Store

**File**: `src/lib/analytics/context.tsx`

A React Context provides global state management for analytics data across the application.
-   **`AnalyticsProvider`**: A wrapper component that makes analytics data available to its children.
-   **`useAnalytics()`**: A hook to access the `runs` array and `addRun` function.
    -   `runs[]`: An array holding all completed `ScenarioRun` objects.
    -   `addRun(run)`: A function to add a new, completed run to the state.

### 📊 Investor Dashboard

**File**: `src/app/(app)/investor-dashboard/page.tsx`

This is the primary visualization layer for analytics, displaying:
-   High-level summary cards for all-time metrics (Total Runs, Average Peak Risk).
-   A detailed line chart showing risk over time for a selected run, including a moving average overlay for trend analysis.

### 🧾 Reports Page

**File**: `src/app/(app)/reports/page.tsx`

Provides a dedicated interface for data governance and exporting.
-   Buttons to export all run summaries (CSV/PDF).
-   Buttons to export audit logs from the most recent run (CSV/JSON).

### 📤 Export Utilities

**File**: `src/lib/analytics/export.ts`

Contains utility functions for converting analytics data into various file formats using `jspdf` and `papaparse`.
-   `exportCSV()` & `exportPDF()`: For simulation run summaries.
-   `exportAuditCSV()` & `exportAuditJSON()`: For detailed audit logs.

---

## 🔌 Integration Guide

Integrating the analytics module with the simulation engine is straightforward. When a simulation run is completed (i.e., when the user resets it), call `buildScenarioRun` and `addRun`.

This is handled in `src/components/scenarios/scenario-view.tsx`.

**Example**:
```tsx
// When a simulation is reset...
const run = buildScenarioRun(scenario.name, metrics.timeline, auditLog, startTime);
addRun(run);
```
This single action pushes the completed run data into the global context, making it instantly available to both the **Investor Dashboard** and the **Reports** page.

---

## 🧭 Roadmap (Next Phases)

This module provides a solid foundation for future development:

-   **Phase 2.2**: AI-driven Scenario Generator, scenario templates, and random event injection.
-   **Phase 2.3**: User authentication, license key validation, and an enterprise mode for advanced features.
-   **Phase 2.4**: A "one-click" investor report bundle, exporting all relevant charts, summaries, and logs into a single PDF.

---

## 🤝 Contribution & Governance

-   **Branching**: Please use `feature/` prefixes for new features and `fix/` for bug fixes.
-   **Commits**: Follow conventional commit standards.
-   **Security**: All data processing is done client-side. No sensitive data is transmitted. For future server-side analytics, ensure all endpoints are authenticated and authorized.
