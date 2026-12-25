---
layout: default
title: Data Processing Agreement
permalink: /dpa/
---
# Data Processing Agreement (DPA) — SpaceReplica for Confluence

**Effective date:** 2026-12-25

## 1. Parties and roles

- **Customer (Controller):** the organization that installs the App on its Atlassian Cloud site.
- **Provider (Processor):** Adel Bentayeb, Algeria, contact adel@spacereplica.space.
- Customer is the controller of End-User Data processed through the App. Provider processes End-User Data only on Customer's documented instructions to provide the App, as described in this DPA and the product documentation.
- Where Customer is not the controller (e.g., a reseller or agent), Customer warrants it has authority to appoint Provider as processor on the controller's behalf.

## 2. Subject matter, nature, purpose and duration

- **Subject matter:** provision of SpaceReplica for Confluence, a Forge app that copies a Confluence Cloud space and produces a verification report.
- **Nature of processing:** read, store, transform, rewrite links, transmit and verify Confluence content within the Customer's Atlassian Cloud environment; store job metadata, mappings, states and reports in Forge-hosted storage and store a small site-usage ledger as a Confluence app property.
- **Purpose:** copying the spaces Customer selects, showing progress and verification reports, job history, license enforcement, site trial/preview/monthly quota enforcement, security and support.
- **Duration:** for as long as the App is installed and used, plus the retention periods in §6 (the site-usage ledger may persist across uninstall/reinstall as described in §6).

## 3. Categories of data subjects and personal data

| Data subjects | Categories of End-User Data |
|---|---|
| Confluence users whose pages/content are copied | Page, folder, blog post and comment titles/text/body/storage format (processed transiently), hierarchy/order, labels, attachment filenames/content (processed transiently), preview metadata (titles/tree, label names, attachment titles/sizes, predicted unresolved snippets; 30-day retention), direct page/folder/blog restriction principals (user/group IDs), comment text/thread mappings (author/date metadata is ignored and not stored), space IDs/keys/names, blog created dates, template definitions/options/defaults saved by the job owner, metadata-only reports delivered to the destination space at the owner's request |
| The Confluence user who starts a copy job | Atlassian `accountId`, job metadata (IDs, counts, dates, error codes), saved templates owned by that user (name, source space reference, variable definitions/options/defaults, destination patterns/options) |
| Users included in page/folder/blog restriction principals and RBAC role assignments | User/group/role principal IDs (used to apply restrictions and optional RBAC role assignments; RBAC principal/role IDs are not stored in reports or app storage; restriction IDs are not stored in reports) |
| Confluence site (operational quota ledger) | Random per-site activation code (`siteCode`, `sr_…`), random trial job ID, trial status/pages used/timestamps, free previews used, monthly copied-page count/month and update timestamp stored in a Confluence app property (`spacereplica.site-usage.v1`, schema version 2); no page content, titles, user identifiers or email addresses |
| Users activating a paid plan | Checkout email entered for paid plan activation, Paddle customer/subscription IDs, subscription status, Paddle price ID, mapped plan key, site code, checked timestamp | Sent to Paddle's licence-verification API (with the App's API key) to verify a paid plan and match the subscription's site code to this Confluence site; cached in Forge KVS (`license:paddle:state`) while the App is installed; no copied-space End-User Data is sent |

Special-category data and data relating to criminal convictions are **not intentionally** processed. Customer is responsible for ensuring its Confluence content and copying instructions comply with applicable law. The App does not read Confluence user lists, group memberships or account counts; paid plans are based on copied pages per month, and each subscription is bound to one Confluence site by the site code passed through Paddle checkout.

## 4. Processing instructions

Provider processes End-User Data only: (a) to provide, secure and support the App; (b) as documented on the product pricing page, documentation and Privacy Policy; and (c) as required by law. Provider will notify Customer if it believes an instruction infringes applicable data protection law (unless legally prohibited). The App does not use End-User Data for marketing, profiling, AI/LLM training, selling, or any purpose other than providing the App.

## 5. Confidentiality and personnel

Provider ensures that personnel authorized to process End-User Data are bound by confidentiality obligations and access it only as needed to provide support or security. As a Forge app whose only external call is Paddle licence verification (which receives the checkout email entered for activation and subscription status, not copied-space End-User Data or Confluence content), Provider has no standing access to Customer's End-User Data; support access occurs only if Customer voluntarily provides information (e.g., screenshots or diagnostics).

## 6. Retention, deletion and return

- Job metadata, manifests, states, mappings and reports are retained for **30 days** after job creation and deleted by a daily scheduled trigger.
- A user may delete a job immediately from the App; deletion removes the job's app-storage keys and report access.
- The paid plan licence cache (checkout email, Paddle customer/subscription IDs, status, Paddle price ID, mapped plan key, site code, checked timestamp) is stored in Forge KVS while the App is installed, overwritten on each activation/re-check, and removed under Forge's uninstall lifecycle.
- On uninstall, Atlassian's Forge hosted-storage lifecycle governs job/preview/template/report data: Forge storage is soft-deleted and retained for Atlassian's recovery window (currently documented as 28 days from uninstall for recovery requests), then destroyed. The App cannot access it after uninstall. The site-usage ledger is a Confluence app property and is deliberately retained across uninstall/reinstall to prevent resetting trial, preview and monthly limits; it contains no Confluence content or user identifiers.
- Page bodies, comment text and attachment bytes are processed transiently in Forge function memory and are not persisted in app storage; copies live in Customer's Confluence destination space under Customer's control. A metadata-only report delivered at the owner's request (JSON attachment or report page) and any templates saved by the owner remain in app storage until the owner deletes them (templates) or in the destination space until manually removed (delivered report artifacts).
- Upon Customer's written request, Provider will use reasonable efforts to delete any support correspondence containing End-User Data, unless retention is required by law.

## 7. Security measures

Taking into account the nature of the data and risks, Provider implements:

1. **Forge-hosted processing and storage** in Atlassian's environment; no remote backend, external content storage, external analytics or public web-trigger endpoints. The only external request is Paddle's licence-verification API (it receives the checkout email entered for activation and returns customer/subscription status, price ID and site code to determine the page plan and match the site; no copied-space End-User Data or Confluence content or user lists).
2. **Access control:** Confluence calls run as the acting user via `api.asUser()` with offline user impersonation; resolvers use the invoking user and the background worker loads the stored job owner (refusing jobs without a valid owner). Job access is restricted to the job owner; paid license state is checked in resolvers and worker.
3. **Least-privilege scopes:** twenty-two Confluence/storage scopes: `storage:app`, Confluence app-data read/write for the site-usage ledger, page/attachment/label/space scopes, folder read/write/delete, hierarchical-content read, comment read/write/delete, and RBAC space.permission read/write for optional masked role-assignment copy; no admin, email, Jira or user-management scopes. External egress is limited to Paddle licence verification.
4. **Input validation and limits:** no per-copy page ceiling (copy work is chunked in the background), one 25-page free trial per Confluence site, 5 free previews per site, paid monthly copied-page allowances of 500 / 2,000 / 5,000 for Starter / Growth / Scale with no hard monthly ceiling on Unlimited (fair use), and an operator pause switch for trials/all copies; 25 MB attachment size cap; report pagination cap; host/path validation for attachment downloads; filename sanitization for multipart upload; request payload validation.
5. **Logging:** structured logs contain random job IDs, stages, counts and error codes only; no page titles, content, account IDs or personal data.
6. **Error handling:** response bodies are never surfaced or logged; retries are bounded with backoff; errors are mapped to safe codes/messages.
7. **Retention/deletion:** 30-day automatic purge for job/preview/report data; immediate user deletion; daily scheduled cleanup filtered to licensed apps; the small site-usage ledger persists across job deletion and uninstall/reinstall to enforce site limits.
8. **Dependencies:** production dependency audit (`npm audit --omit=dev`) reports 0 vulnerabilities at build time; dependencies are pinned; security updates are applied and redeployed through Forge.
9. **Platform security:** Atlassian Forge provides encryption in transit/at rest, tenant isolation, data residency and platform audit capabilities under Atlassian's security program. Provider relies on Atlassian as the hosting platform and does not store End-User Data outside Atlassian.
10. **No shared secrets:** the App does not access Atlassian personal access tokens, user passwords or shared secrets.

## 8. Subprocessors

| Subprocessor | Purpose | Location | Notes |
|---|---|---|---|
| Atlassian (Forge platform) | Hosted compute, Forge Key-Value Store, Confluence app properties, Forge UI, Confluence APIs | Data-residency location of the customer's Confluence site (or as selected by Customer) | Platform provider under Customer's Atlassian agreement; Forge hosted storage is data-residency-enabled and pinned |

No other subprocessors are authorized for copied-space End-User Data. Paddle.com Market Limited is the Merchant of Record for website purchases and receives the checkout email entered for paid plan activation, subscription status, price ID and the site code to verify the licence and match it to the Confluence site; it does not receive Confluence page, space, attachment or comment content. Provider does not use external cloud hosting, analytics, email/SMTP or AI services in the App. Provider will not add a subprocessor without prior notice and Customer's right to object where required by law.

## 9. Data subject rights and assistance

Provider will provide reasonable assistance to Customer in responding to data subject requests (access, rectification, erasure, restriction, portability, objection) relating to End-User Data, taking into account the nature of the processing. Feature-level support: the App's job delete and 30-day retention provide deletion; Owner-scoped access limits visibility; Provider does not hold a separate copy of Customer content.

## 10. Personal data breach notification

Provider will notify Customer without undue delay and, where feasible, within **72 hours** of becoming aware of a personal data breach affecting End-User Data processed by the App, providing available information about the breach and remediation. Provider will cooperate with Customer's notifications and take reasonable steps to mitigate. For incidents on the Atlassian Forge platform, Provider will also follow Atlassian's incident reporting channels; Atlassian's own incident communications are governed by Customer's agreement with Atlassian.

## 11. Audits and compliance

Provider will provide reasonable information reasonably requested by Customer to demonstrate compliance with this DPA, including the public Security Policy at https://spacereplica.space/security/ and Privacy Policy at https://spacereplica.space/privacy/. On-site audits are unavailable because Provider stores no End-User Data on its own systems; any audit must respect Atlassian's platform terms.

## 12. International transfers

The App stores copied-space End-User Data only in Atlassian Cloud (Forge hosted storage and Confluence app properties in the Customer's site), which stays in the Customer's selected data residency location; the App does not export copied-space End-User Data or Confluence content outside the EEA/UK/Switzerland or other regions where Customer's site is hosted. The checkout email entered for paid plan activation is sent to Paddle for licence verification as described in §7 and §8. Where a transfer is deemed to occur, the parties rely on the transfer mechanisms in Customer's agreement with Atlassian and/or Standard Contractual Clauses as required by law. Provider will cooperate to execute additional transfer terms if reasonably required.

## 13. Term, termination and liability

This DPA remains in effect while the App is installed or Provider retains End-User Data. Termination is governed by the applicable Atlassian Forge/developer terms and Provider's agreement with Atlassian. Liability under this DPA is subject to the limitations in the End User Terms/Standard Agreement, except where prohibited by law. If any provision is invalid, the remainder stays in effect.

## 14. Order of precedence

This DPA supplements the Privacy Policy at https://spacereplica.space/privacy/ and the End User Terms. In case of conflict on data protection matters, this DPA prevails; otherwise the End User Terms prevail.

## Annex A — Technical and organizational measures summary

See §7. Additional detail: Forge-hosted functions run with Node.js 22; KVS keys are namespaced by job ID; KVS manifest/report values are chunked; the site-usage ledger is a single Confluence app property with a short KVS mutex for serialized updates; external egress is limited to Paddle licence verification (checkout email + subscription status, price ID and site code, no Confluence content or user lists; licence cache in KVS `license:paddle:state` including mapped plan key and site code); custom Paddle licence gating is used for direct distribution (no Atlassian Marketplace licensing); scheduled cleanup runs daily; production dependency audit 0 vulnerabilities at build time (re-verified 2026-12-23).


