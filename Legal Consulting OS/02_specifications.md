# Legal Consulting OS — Specifications & Configuration

## 6. Tally Configuration Spec

The system relies on three interconnected Tally forms for client intake and discovery.

### Form 1: Client Onboarding
- **Title:** New Client Onboarding — Legal Brand + Website Services
- **Configuration:** 
  - Standard linear flow.
  - Requires: Firm Name, Attorney Names, Practice Areas, Goals, Budget, Contact Info.
  - **Webhook:** POST payload to configured Apps Script/Sheet Webhook `[FILL-IN: WEBHOOK_URL_1]`

### Form 2: Brand Intake (Branched)
- **Title:** Brand Discovery Intake
- **Configuration:** Logical Branching based on current state.
  - *Branch A (Existing Kit):* File uploads required for logos, colors, fonts. 
  - *Branch B (Partial):* Uploads + tone selection (Professional, Bold, Warm).
  - *Branch C (None):* Full open-text narrative generation (Ideal client, unique traits, websites admired).
  - **Webhook:** POST payload to `[FILL-IN: WEBHOOK_URL_2]`

### Form 3: Website/Marketing Discovery
- **Title:** Website & Marketing Discovery
- **Configuration:**
  - Mandatory ranking of practice areas.
  - Competitor analysis (3 competitors).
  - CRM choice mapping.
  - **Webhook:** POST payload to `[FILL-IN: WEBHOOK_URL_3]`

---

## 7. Apps Script Automation Spec

The Google-native automation relies on Apps Script bound to the master Pipeline Sheet.

### Script 1: Tally Webhook Receiver (`doPost`)
- **Action:** Receives POST from Tally, parses JSON, and appends a row to the respective Intake Sheet.
- **Output Validation:** Checks if `email` and `firm_name` exist before writing.

### Script 2: New Client Folder Provisioning
- **Trigger:** OnEdit (when a new row is marked "Kickoff" in the Pipeline Sheet).
- **Action:**
  1. Locates `[FILL-IN: GOOGLE_DRIVE_TEMPLATE_ID]`.
  2. Copies the full tree into the `Clients/` directory.
  3. Renames the root folder to the `{CLIENT_NAME}`.
  4. Returns the new Drive URL back to the Sheet cell.

### Script 3: Notification Trigger
- **Trigger:** OnEdit (when Phase is changed to "Approved" or "Review").
- **Action:** Sends an email via `MailApp.sendEmail` to `[FILL-IN: OPERATOR_EMAIL]` summarizing the client phase shift.

---

## 8. Environment / Config Values Required

For the Core System to function, store the following config values (either in Script Properties or an `.env` equivalent if running locally):

**Core Google Workspace Variables:**
- `OPERATOR_EMAIL`: `[FILL-IN]`
- `GOOGLE_DRIVE_ROOT_ID`: `[FILL-IN]`
- `TEMPLATE_FOLDER_ID`: `[FILL-IN]`
- `PIPELINE_SHEET_ID`: `[FILL-IN]`

**Tally Platform Variables:**
- `TALLY_WORKSPACE_ID`: `[FILL-IN]`
- `TALLY_FORM_IDS`: `[FILL-IN: comma-separated list]`

**Scaled Architecture Variables (If deploying Portal):**
- `GCP_PROJECT_ID`: `legal-consulting-491305`
- `FIREBASE_PROJECT_ID`: `legal-consulting-491305`
- `FIRESTORE_DATABASE`: `(default)`
- `CLOUD_RUN_REGION`: `us-central1`
- `VERTEX_AI_REGION`: `us-central1`
