---
layout: default
title: Privacy Policy
permalink: /privacy/
---
# Privacy Policy — SpaceReplica for Confluence

**Effective date:** 2026-12-25

## 1. Who we are

SpaceReplica for Confluence (the "App") is provided by Adel Bentayeb ("we", "us", "our"), located in Algeria. You can contact us about privacy at adel@spacereplica.space or through https://spacereplica.space/support/.

This Privacy Policy explains how we handle data when you install and use the App on a Confluence Cloud site, and when you visit https://spacereplica.space/ or contact support.

## 2. Scope and roles

- The App is a Confluence Cloud app built on Atlassian Forge. It is installed and used within your organization's Atlassian Cloud site.
- For End-User Data processed through the App, your organization is the **controller** and we act as a **processor** on your instructions, as described in our Data Processing Agreement at https://spacereplica.space/dpa/.
- Atlassian provides the underlying Forge platform (hosted compute, storage, UI, and product APIs) under your agreement with Atlassian. This policy does not replace Atlassian's own privacy practices.
- For paid purchases made through our website, **Paddle.com Market Limited** acts as the reseller and Merchant of Record and handles checkout, payment, invoicing, applicable sales tax/VAT and refunds. Paddle processes payment and billing data under its own privacy policy; we receive the order/subscription identifier, email address, plan and licence status needed to activate and support your licence. When you buy through the App's **Buy pages** link, the App's random per-site code is passed to Paddle checkout as `customData.spacereplica_site` so one subscription is bound to one Confluence site. When you activate a paid plan inside the App, the App sends the checkout email you enter to Paddle's license-verification API and requires the active subscription's site code to match this site; it caches the Paddle customer/subscription IDs, subscription status, price ID, plan key, site code and email in Forge KVS as described in §3. The App itself does not receive or store payment-card details and does not read Confluence user lists.

## 3. Data the App processes

When a user runs a copy job, the App processes the following data from the source and destination Confluence sites:

| Category | Examples | How it is handled |
|---|---|---|
| Job owner identifier | Atlassian `accountId` of the user who started the job | Stored in Forge Key-Value Store for job ownership and job history |
| Space metadata | Space ID, key, name, and destination mode | Stored in job metadata and reports |
| Page metadata and content | Page IDs, titles, parent/hierarchy information, page storage-format bodies | Metadata, hierarchy, titles and verification results stored in app storage; page bodies processed transiently in Forge function memory to rewrite links and copied to the destination page in your Confluence site |
| Folder metadata and restrictions | Folder IDs, titles, parent/child relationships, order/position, direct permission principals (user/group IDs) | Metadata and hierarchy stored; restriction principals used only to apply and verify folder restrictions and are not stored in reports or logs; counts/state stored |
| Blog metadata and content | Blog post IDs, titles, storage-format bodies, created dates, labels, attachments and restrictions | Body/labels/attachments processed like pages; metadata, created dates and verification results stored in job state and reports; author becomes the acting user and this is disclosed in the UI/report |
| Comments | Footer and inline comment text and reply relationships (the API may also return author/date metadata, which the app ignores) | Comment text and thread structure processed transiently to create destination footer comments; original authors/timestamps are not copied or stored; comments are attributed to the acting user; inline comments are converted to footer comments with a fixed conversion note because anchors cannot be recreated; comment IDs/reply mappings/status/counts stored in job state/reports |
| Labels | Global label names used on copied pages, folders and blog posts | Processed to copy labels; label counts/results stored in job state and reports |
| Attachments | Attachment titles, sizes, media types and bytes | Metadata and copy status stored; attachment bytes processed transiently in Forge function memory to copy between pages in your Confluence site; not stored in app storage |
| Page restrictions | Direct read/update permission principals (user/group IDs) for copied pages | Used to apply page permissions and to verify counts; principal identifiers are not stored in app storage; counts/states are stored |
| Space permission summaries and RBAC role assignments | Counts by principal type and operation; RBAC role IDs and principal IDs read for role-assignment copy when enabled | Summary counts stored in reports for the manual checklist; RBAC principal IDs used only for role assignment writes/verification and not stored in reports or logs; role/principal counts and verification status stored |
| Copy preview metadata | Page/folder/blog titles and tree, global label names, attachment titles/sizes, predicted unresolved-reference snippets, selection/re-parenting/folder/blog counts | Stored in Forge Key-Value Store for up to 30 days (no page bodies); used to show the dry-run preview before copying |
| Space templates | Template name, source space reference, destination mode/parent, variable definitions/options/defaults, space name/key patterns and copy option flags, owner account ID | Stored in Forge Key-Value Store per owner (maximum 50 per owner) until the owner deletes the template; no page content or variable run values beyond saved defaults are stored |
| Delivered verification reports | Metadata-only report JSON attached to the destination homepage, or a metadata-only report page created under the destination homepage | Created only when the owner explicitly clicks a delivery action; stored in the customer's own Confluence destination space and remains until manually removed (app retention/deletion does not remove delivered artifacts) |
| Diagnostics | Job ID, stage, counts, error codes | Stored in job metadata and written to Forge logs (see §6) |
| Site usage ledger | Random per-site activation code (`siteCode`, format `sr_…`), random trial job ID, trial status/pages used/timestamps, number of free previews used, monthly copied-page count and month, update timestamp (stored as Confluence app property `spacereplica.site-usage.v1`, schema version 2) | Used to bind a Paddle subscription to this site and to enforce the one-trial-per-site, 5-preview and paid monthly page limits; contains no page content, titles, user identifiers or email addresses. Intentionally persists across deleting jobs and across app uninstall/reinstall so limits and the site code cannot be reset. |
| Paid plan licence activation and cache | Checkout email entered by a Confluence user for plan activation, Paddle customer ID, subscription ID, subscription status, Paddle price ID, mapped plan key, site code, checked timestamp | The entered email is sent to Paddle's license-verification API on activation and on periodic re-checks; the app requires the active subscription's `custom_data.spacereplica_site` to match this site's code and caches the email, Paddle customer/subscription IDs, status, price ID, plan key, site code and checked timestamp in Forge Key-Value Store key `license:paddle:state` while installed. No Confluence page, space, attachment, comment, user-list or group data is sent or read. |
| Website purchase and licence data (website, not App End-User Data) | Name, email address, billing country/address, Paddle customer/subscription identifiers, plan, payment status and invoices | Collected and processed by Paddle as Merchant of Record under Paddle's privacy policy; we receive the email address, order/subscription identifier and licence status to activate and support the licence and for tax/accounting records. Payment-card details are handled by Paddle and are not received by the App or Provider. |

The App does **not** collect names, avatars, passwords, payment-card data, or marketing/analytics identifiers from Confluence users, and it does not use AI/LLM services. The only email address the App processes is the checkout email a user voluntarily enters to activate a paid plan (see the paid plan licence activation and cache row above); website purchase data is separate from App End-User Data and is described above. The App does not read Confluence user lists, group memberships or account counts; paid plans are based on copied pages per month, not company or user count.

## 4. How we use data

We process data only to:

1. Copy the selected Confluence space (pages, folders, blog posts, comments, hierarchy, labels, attachments, page/folder/blog restrictions, optional RBAC role assignments and rewritten internal links) as requested by the user, including showing a dry-run preview and, when the user confirms, deleting only destination pages, folders, blog posts and comments the job itself created (undo never deletes spaces, delivered report artifacts or pre-existing content);
2. Produce progress, verification reports and job history for the user who created the job;
3. Enforce job ownership and license status;
4. Diagnose failures using counts, stage names, job IDs and error codes;
5. Maintain security and prevent abuse (e.g., page and attachment limits, rate limiting, retries);
6. Provide support when you contact us.

We do **not** sell data, use it for advertising, use it to train AI models, or share it with third parties for their own purposes.

## 5. Storage, location and security

- **Atlassian-hosted storage:** Job, preview, template and report data is stored in Atlassian Forge Key-Value Store, which is provisioned in your site's Atlassian app partition and is data-residency-enabled. Atlassian pins data to the host app's residency location and moves it with the host app when migrated. The small site-usage ledger is stored as a Confluence app property in your Confluence site (also within Atlassian Cloud) so it remains available across uninstall/reinstall of the app.
- **Limited external egress:** The App's only external request is to **Paddle's license-verification API** when a user activates or re-checks a paid plan. On activation it sends the checkout email entered by the user (and its own Paddle API key) to `https://sandbox-api.paddle.com` in development or `https://api.paddle.com` in production; Paddle returns customer/subscription records from which the App uses customer ID, subscription ID, status, price ID and the subscription's site code, matches the price ID to a page plan and requires the site code to match this Confluence site. No Confluence page, space, attachment, comment, account ID, user list, group membership or profile data is sent. There is no remote backend, external content storage or external analytics.
- **Security measures:** calls run as the acting Confluence user; job access is restricted to the owner; input validation and size/limit guards are applied; logs omit page titles and content; errors are sanitized; production dependency audit is clean.
- **Encryption:** Atlassian Forge provides encryption in transit and at rest for Forge-hosted storage and functions. We do not store App data outside Atlassian.

## 6. Logging

The App writes structured Forge logs containing random job IDs, processing stages, item counts and error codes. It does **not** log page titles, page IDs, page content, attachment names/content, space names, user account IDs or email addresses. Forge log retention is controlled by Atlassian's platform settings.

## 7. Retention and deletion

- **In-app retention:** Job metadata, manifests, page states, mappings and reports are retained for **30 days** after job creation and then deleted by a daily scheduled cleanup.
- **Paid plan licence cache:** The checkout email entered for activation, Paddle customer/subscription IDs, subscription status, Paddle price ID, mapped plan key, site code and checked timestamp are stored in Forge Key-Value Store key `license:paddle:state` while the App is installed. The state is overwritten on each activation/re-check (active state is cached for 24 hours, with a 7-day grace period if a refresh fails) and is removed under Forge's uninstall/app-storage lifecycle. It is not part of job deletion or the 30-day job cleanup.
- **Immediate deletion:** A user can delete a job from the App's home screen. Deletion removes the job's app-storage keys and user-index entry; the report is no longer accessible in the App. Templates can be deleted by their owner at any time. Report artifacts delivered to the destination space are separate Confluence content and must be removed in Confluence.
- **Site usage ledger:** The random site code and the trial, free-preview and paid monthly counters are retained as a Confluence app property for as long as needed to bind the site and enforce those limits. They are not removed when a job is deleted and are deliberately retained across app uninstall/reinstall. They contain no Confluence content or user identifiers.
- **Forge platform retention:** For job, preview, template, report and paid plan licence-cache data, Atlassian's Forge hosted-storage lifecycle applies on uninstall and deletion. As of the effective date, Forge documentation states that app storage is soft-deleted on uninstall and retained for Atlassian's recovery window (28 days per Forge's recovery documentation), then destroyed. The App cannot access it after uninstall; the Confluence app-property usage ledger remains part of the site and is available again if the App is reinstalled.
- **Support correspondence:** If you email support, we keep the correspondence and any information you choose to send only as long as needed to resolve the request and meet legal obligations, then delete it.

## 8. Sharing and subprocessors

- **Atlassian Forge:** Atlassian hosts the App's compute and storage as part of the Forge platform under your Atlassian agreement.
- **Paddle (website purchases and licence verification):** Paddle.com Market Limited acts as the reseller and Merchant of Record for paid purchases made through our website and processes checkout, payment, tax and invoicing data as an independent controller under its own privacy policy. The pricing page passes the site code from the App's Buy pages link to Paddle checkout as `customData.spacereplica_site`. The App contacts Paddle's licence API only to verify a paid plan (sending the checkout email entered for activation and reading customer/subscription status, price ID and site code to determine the plan and match the site); no copied-space End-User Data or Confluence content is sent to Paddle. Paddle's licence API receives the request from Forge's hosted functions using the App's Paddle API key. We do not use any other subprocessors.
- **No sale or advertising sharing.**
- **Legal requirements:** We may disclose information if required by law, but the App itself stores data only in Atlassian-hosted storage and we do not receive customer content at our own servers.
- **Customer support:** If you contact us at adel@spacereplica.space, we use your correspondence only to respond to your request and meet legal obligations.

## 9. Your rights

Depending on your jurisdiction (including the GDPR and CCPA/CPRA where applicable), individuals may have rights to access, correct, delete, restrict or object to processing, portability, and non-discrimination. Because the App processes data inside your organization's Atlassian site, most requests should be directed to your organization (the controller). You can also contact us at adel@spacereplica.space, and we will assist your organization and exercise your rights as required by law. You have the right to lodge a complaint with your local data protection authority.

## 10. International transfers

The App does not transfer copied-space End-User Data or Confluence content outside Atlassian products and services. Forge-hosted storage stays in the host app's data residency location. If your organization selects a residency location outside your region, Atlassian handles the hosting and transfer terms under your agreement with Atlassian. The checkout email entered for paid plan activation is sent to Paddle for licence verification and processed under Paddle's privacy policy and safeguards; website purchase and licence-verification data is processed by Paddle under Paddle's privacy policy. Our DPA at https://spacereplica.space/dpa/ covers any processor obligations.

## 11. Cookies and analytics

- The App does not use cookies, tracking pixels, third-party analytics or advertising tech in the App UI.
- Our website at https://spacereplica.space/ is a static informational site hosted on GitHub Pages. GitHub may process standard server-log data (such as IP address) to deliver the site; we do not use it to identify you or for marketing. We do not use analytics.
- The pricing page loads **Paddle.js** to show prices and open the Paddle checkout for paid purchases. Paddle may set cookies or local storage and process data as described in Paddle's privacy policy and Buyer Terms when you use checkout.

## 12. Children

The App is intended for business use in Confluence Cloud and is not directed to children under 16. We do not knowingly collect children's data.

## 13. Changes

We may update this Privacy Policy from time to time. We will post the updated version at https://spacereplica.space/privacy/ with a new effective date. Material changes will be communicated as required by law or our agreement with your organization.

## 14. Contact

Adel Bentayeb  
Algeria  
Email: adel@spacereplica.space  
Support: https://spacereplica.space/support/
Data Protection contact: adel@spacereplica.space
