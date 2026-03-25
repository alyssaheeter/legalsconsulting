# Legal Consulting OS — Decisions, Risks, and Tradeoffs

## 12. Risks / Tradeoffs

This operating model intentionally optimizes for solo-operator reliability. As a result, certain tradeoffs have been accepted:

1. **Tradeoff: Webhooks over native Zapier.**
   - *Risk:* Webhooks built in Apps Script can fail silently if the Google Apps Script execution time limits are exceeded or if sheet references break.
   - *Mitigation:* Error catching must be heavily prioritized in the Apps Script `doPost` methods, and the Operator must manually verify the Pipeline sheet twice weekly.

2. **Tradeoff: Google Docs over CMS Drafts.**
   - *Risk:* Passing Google Docs back and forth for copy review introduces the risk of the client misformatting or "breaking" the template.
   - *Mitigation:* Docs must strictly force "Suggestion Mode" for clients. The canonical Brand Kit must be immediately locked as Viewer-only once approved.

3. **Tradeoff: Disconnected CRM paths.**
   - *Risk:* Because the Client's ultimate CRM choice varies (Clio vs. Custom build vs. None), the intake form integration with their CRM is decoupled from this core process.
   - *Mitigation:* Explicitly list the CRM integration as an "out-of-scope/add-on" in proposals to prevent scope creep.

4. **Tradeoff: No Client Portal (Tiers A & B).**
   - *Risk:* Doing everything via Google Drive links can look less "premium" than a dedicated white-labeled portal.
   - *Mitigation:* Folder structures must be impeccably clean. This saves hundreds of hours of maintenance for the solo operator. The Portal is deferred to the scaled Tier C.

## 13. [FILL-IN REQUIRED] Decisions

Before executing the Deployment Order, the Operator must finalize the following decisions:

- **[FILL-IN: OPERATOR_DOMAIN]:** Decide on the custom domain that will be used. (Required for Tally URLs and future Portal hosting).
- **[FILL-IN: TALLY_FORM_IDS]:** Sign up for Tally, build the forms, and record the production IDs.
- **[FILL-IN: GOOGLE_DRIVE_ROOT_ID]:** Set up the exact folder structure, and save the ID of the root folder here.
- **[FILL-IN: PRICING_TIERS]:** Define the exact pricing bounds (e.g., Tier 1 Brand = $X, Tier 2 Website = $Y, Tier 3 Full Service = $Z) and hardcode them into the Proposal template. 
- **[FILL-IN: CONTRACT_TEMPLATE]:** Procure and validate the MSA/SOW legal language you will use to govern scope.
- **[FILL-IN: PORTFOLIO_EXAMPLES]:** Select the definitive Cece Law and RAC case study outputs to be appended to all future proposals.
