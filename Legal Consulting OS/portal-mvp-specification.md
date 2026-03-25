# Legal Consulting OS: Client Portal MVP Specification

## 1. System Overview
The Client Portal MVP is a lightweight, strictly-scoped layer built on top of the Legal Consulting OS. To preserve the "solo operator" constraint, it explicitly avoids complex states (like multi-user collaboration, chat, or billing).
It exists to solve three problems:
1. Provide a single, professional URL for intake forms.
2. Provide a single secure drop-zone for asset uploads.
3. Provide an automated view of project status to reduce "Where are we at?" emails.

## 2. Portal Architecture
- **Frontend / Hosting:** Firebase Hosting (serving static/SPA files).
- **Backend API:** Google Cloud Run (Node.js/Express) serving REST endpoints.
- **Database:** Firestore (Native Mode).
- **File Storage:** Google Cloud Storage (GCS).
- **Authentication:** Firebase Auth (Email/Password).
- **AI Assist:** Vertex AI stubs (called securely from Cloud Run, NEVER from the frontend client).

## 3. Firestore Data Model
The database is strictly partitioned by client.

```text
/clients/{clientId}
  name: string
  firmName: string
  status: "intake" | "brand" | "website" | "build" | "launched"
  currentPhase: string
  updatedAt: timestamp

/clients/{clientId}/intake/{formId}
  type: "onboarding" | "brand" | "website"
  responses: map
  submittedAt: timestamp

/clients/{clientId}/brand/canonical
  positioning: string
  colors: map
  fonts: map
  locked: boolean
```

## 4. Storage Model
Storage is isolated by prefix.
**Bucket:** `gs://legal-consulting-assets`

```text
/clients/{clientId}/uploads/{filename}     # Client drop-zone
/clients/{clientId}/brand/{filename}       # Approved brand assets (read-only for client)
/templates/{filename}                      # Master templates (read-only)
```

## 5. Auth Model
- **Platform:** Firebase Authentication.
- **Provider:** Email & Password only.
- **Provisioning:** The Solo Operator creates the account for the client (invite-only). Self-registration is disabled to prevent spam and scope creep.
- **UID Mapping:** The Firebase `uid` exactly matches the Firestore `clientId`.

## 6. API/Service Structure
Cloud Run hosts a single Express API.
- `GET /api/status` : Returns current phase and deliverables for the authenticated client.
- `POST /api/intake` : Submits form payload to Firestore.
- `POST /api/upload-url` : Generates a Signed URL for the client to upload to GCS directly.
- `POST /api/ai/summarize` : (MVP Stub) Trigger Vertex AI execution.

## 7. Environment Variables
Cloud Run requires the following environment variables (stored in GCP Secret Manager):
- `GCP_PROJECT_ID`: e.g. `legal-consulting-491305`
- `FIRESTORE_DATABASE`: `(default)`
- `CLOUD_STORAGE_BUCKET`: `legal-consulting-assets`
- `VERTEX_AI_REGION`: `us-central1`

## 8. IAM and API Enablement

**APIs to Enable:**
- `firestore.googleapis.com`
- `run.googleapis.com`
- `storage.googleapis.com`
- `aiplatform.googleapis.com`
- `secretmanager.googleapis.com`
- `identitytoolkit.googleapis.com`

**Service Account:** `portal-api@legal-consulting-491305.iam.gserviceaccount.com`
**Roles Required:**
- `roles/datastore.user`
- `roles/storage.objectAdmin`
- `roles/aiplatform.user`

## 9. Deployment Plan
1. **GCP Project:** Provision project, enable APIs.
2. **Auth & DB:** Initialize Firebase Auth and default Firestore instance.
3. **Rules:** Deploy `firestore.rules` and `storage.rules`.
4. **Service Account:** Create SA, assign IAM roles, tie to Cloud Run.
5. **Backend:** Deploy Express app to Cloud Run (`gcloud run deploy`).
6. **Frontend:** Deploy static assets to Firebase Hosting (`firebase deploy --only hosting`).

## 10. Verification Plan
- **Auth Test:** Verify self-registration is blocked; verify operator-created account can log in.
- **Isolation Test:** Use Client A's token to attempt reading Client B's Firestore document. Must return `Permission Denied`.
- **Upload Test:** Request a Signed URL from the API and successfully upload a mock `.png` to the correct `clients/{clientId}/uploads/` prefix.

## 11. Logging/monitoring
- **Application Logs:** Cloud Run standard stdout/stderr streams to Cloud Logging.
- **Audit Logs:** Firestore read/write operations logged if Data Access audit logs are explicitly enabled (optional for MVP).
- **Alerts:** Set a basic budget alert in GCP Billing.

## 12. Tradeoffs
- **Tradeoff:** No self-registration. Operations overhead increases slightly (operator must manually invite clients), but security and spam prevention are drastically simplified.
- **Tradeoff:** Using Signed URLs for uploads instead of pipelining through the API. This requires more complex frontend logic but saves Cloud Run memory and bandwidth costs.
- **Tradeoff:** Firebase Hosting separated from Cloud Run API (no SSR). Reduces MVP complexity but requires managing CORS.

## 13. Operator Runbook
- **To Onboard a Client:** 
  1. Open Firebase Console → Authentication.
  2. Add User (Email/Pass).
  3. Copy new `uid`.
  4. Create Firestore document at `/clients/{uid}`.
  5. Email credentials to client.

## 14. [FILL-IN REQUIRED] Decisions
- **[FILL-IN: FRONTEND_FRAMEWORK]:** (e.g., React, Vue, Vanilla JS) Decision required for the actual UI implementation.
- **[FILL-IN: OPERATOR_DOMAIN]:** The custom domain to attach to Firebase Hosting (e.g., `portal.yourdomain.com`).
- **[FILL-IN: GCP_BILLING_ACCOUNT]:** The billing account ID to attach to the `legal-consulting-491305` project.
