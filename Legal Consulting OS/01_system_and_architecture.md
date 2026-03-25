# Legal Consulting OS — System Overview & Architecture

## 1. System Overview

The **Legal Consulting OS** is a Google-Workspace-native back-office operating system for delivering brand identity, website strategy/copy, and marketing services to small law firms. Designed for a solo operator, it prioritizes low-maintenance, "boring-and-reliable" tools over clever-and-fragile integrations. 

The system standardizes a 6-phase consulting methodology:
1. **Discovery & Intake:** Understanding the firm, attorney, and starting point.
2. **Brand Strategy:** Defining positioning, voice, and visual identity.
3. **Website Architecture:** Defining site structure and mapping conversions.
4. **Content Production:** Writing SEO-led copy and marketing assets.
5. **Build & Launch:** Implementation and QA.
6. **Post-Launch Optimization:** Monitoring and adjusting.

## 2. Architecture Description

The architecture operates in three progressive tiers, allowing the solo operator to start manually and scale automation over time.

### Tier A: Minimum Viable Workspace (Current)
- **Source of Truth:** Google Drive (Organized Folders) and Google Sheets (Project Tracker).
- **Intake:** Tally (Client-Facing) + Google Forms (Internal).
- **Deliverables:** Google Docs templates (Brand Kit, Copy Docs) & Google Sheets (Sitemaps).
- **Communication:** Gmail + Calendar. No complex automations.

### Tier B: Core Production (Recommended)
Adds mid-level automation:
- **Project Management:** ClickUp (Kanban per client).
- **Automation:** Tally webhooks push intake data to Google Sheets.
- **Triggers:** Lightweight Apps Script for email notifications.
- **Workflow:** Collaborative copy review in Google Docs via Suggestion mode.

### Tier C: Scaled Version (Future path)
- **Client Portal:** Firebase Hosting + Cloud Run.
- **Data Layer:** Firestore for multi-tenant structured client data.
- **AI Integration:** Vertex AI for intake synthesis, first-draft copy assist, and QA checks.

## 3. Exact Folder Tree

The core system relies on strict Drive folder standardization. The operator duplicates the `{CLIENT-NAME}` folder from `_Templates/` upon every new kickoff.

```
📁 Legal Consulting OS/
├── 📁 _Templates/
│   ├── 📁 Brand/
│   │   ├── brand-kit-template.md
│   │   ├── photography-brief-template.md
│   │   └── voice-rules-template.md
│   ├── 📁 Website/
│   │   ├── sitemap-template.csv
│   │   ├── content-brief-template.md
│   │   ├── page-copy-template.md
│   │   └── seo-research-template.csv
│   ├── 📁 Intake/
│   │   ├── onboarding-form-questions.md
│   │   ├── brand-intake-questions.md
│   │   └── website-discovery-questions.md
│   ├── 📁 Checklists/
│   │   ├── intake-review-checklist.md
│   │   ├── qa-launch-checklist.md
│   │   ├── kickoff-checklist.md
│   │   └── asset-request-checklist.md
│   └── 📁 SOPs/
│       ├── SOP-001-client-kickoff.md
│       ├── SOP-002-brand-production.md
│       ├── SOP-003-copy-production.md
│       └── SOP-004-pre-launch-qa.md
│
├── 📁 Clients/
│   ├── 📁 [FILL-IN: CLIENT-NAME]/  ← copy from template for each new client
│   │   ├── 📁 00-Intake/
│   │   ├── 📁 01-Brand/
│   │   ├── 📁 02-Website/
│   │   ├── 📁 03-Marketing/
│   │   ├── 📁 04-Implementation/
│   │   ├── 📁 05-Deliverables/
│   │   ├── 📁 06-Comms/
│   │   └── 📁 07-Post-Launch/
│
├── 📁 Business/
│   ├── proposals/
│   ├── contracts/
│   ├── pricing/
│   └── pipeline.csv
│
└── 📁 Knowledge/
    ├── practice-area-research/
    ├── platform-guides/
    └── legal-marketing-reference/
```
