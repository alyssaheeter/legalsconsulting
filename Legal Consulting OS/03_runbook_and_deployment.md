# Legal Consulting OS — Runbook, Deployment, and Validation

## 9. Validation Checklist 

Use this checklist during every initial deployment and environment update to ensure the OS works end-to-end.

- [ ] Has the master Drive folder structure been created exactly as specified?
- [ ] Do all Templates (`Brand/`, `Website/`, `Checklists/`, `SOPs/`) exist?
- [ ] Is the Pipeline Sheet created with corresponding Phase Tracker columns?
- [ ] Are Tally forms published and currently active?
- [ ] Have Tally webhooks been tested? (Submit test data → Verify row appended in Google Sheets)
- [ ] Has the Apps Script been authorized via Google's OAuth consent screen?
- [ ] Does the folder duplication script successfully create a new client folder tree without throwing timeouts?
- [ ] Have ClickUp lists been configured to mirror the 6 Project Phases?

## 10. Deployment Order

Execute the build in these exact stages. Do not begin a Sprint until the previous is validated.

**Sprint 1: Foundation (Days 1–3)**
1. Manually create the Google Drive folder structure.
2. Create the Pipeline Google Sheet.
3. Configure the ClickUp space.

**Sprint 2: Intake System (Days 3–7)**
4. Build the 3 Tally forms.
5. Create Internal Intake Review and Kickoff Checklists.
6. Test forms end-to-end.

**Sprint 3: Deliverable Templates (Days 7–14)**
7. Build Brand Kit templates.
8. Build Sitemap, Brief, Copy, and SEO templates.
9. Verify templates against the Cece/RAC audit standards.

**Sprint 4: SOPs + Automations (Days 14–21)**
10. Finalize SOP documentation.
11. Deploy Tally-to-Sheet webhooks.
12. Deploy Apps Script for client folder auto-generation.

**(Optional) Sprint 6 & 7: Portal MVP & Vertex AI**
13. Provision GCP project (`legal-consulting-491305`).
14. Deploy Firestore & Firebase Auth.
15. Build Cloud Run portal.
16. Integrate Vertex AI content assist scripts.

## 11. Operator Runbook

This is your day-to-day operations manual once the OS is live.

### Routine: New Lead Arrives
1. Operator manually routes Lead to `[FILL-IN: TALLY_FORM_ONBOARDING_URL]`.
2. Lead submits form.
3. Operator reviews data in the Pipeline Sheet.
4. If viable, schedule Discovery Call. Next step: Send Brand/Website Discovery Tally Links.

### Routine: Phase Shift (e.g., Brand Strategy  → Website Architecture)
1. Ensure Client signs off on the locked Brand Kit in `01-Brand/`.
2. Open ClickUp and drag Client card to "Website Architecture".
3. Update Pipeline Sheet to reflect current milestone.
4. Notify client of start date for the Sitemap stage. 

### Routine: Delivering Final Assets
1. Once QA is passed (SOP-004), move all canonical files into `05-Deliverables/`.
2. Lock permissions on the documents so no further edits can happen.
3. If managing hosting, push source code to production and execute Go-Live.
4. Initiate 30-day Post-Launch monitoring sequence.
