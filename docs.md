---
layout: default
title: Product Documentation
permalink: /docs/
---
# SpaceReplica for Confluence — Documentation

## 1. Overview

SpaceReplica for Confluence copies a Confluence Cloud space into:

- a **new private space**, or
- an **existing space**, optionally under a parent page you choose.

It copies pages, nested folders with mixed sibling order, blog posts, footer comments/replies (inline comments are converted to footer comments with a note), global labels, attachments (within a size limit), rewritten internal links and page/folder/blog restrictions (state + direct permissions, verified). On RBAC-enabled venues it can optionally copy space role assignments when the acting user can manage roles; classic space permissions remain a manual checklist. It runs a verification pass, produces a per-page report with a read-only macro audit, can export the report as JSON/CSV with a manifest hash and permission checklist, can deliver a metadata-only report artifact to the destination space at your request, and can undo content only this job created (pages, folders, blog posts and comments). Saved space templates let you reuse a source space, variables/options and destination patterns.

SpaceReplica is a Forge app. It runs as the user who starts the copy, uses Forge-hosted storage, and keeps Confluence content inside Atlassian Cloud. For paid-license activation, the app sends the checkout email entered for activation to Paddle's license API and reads customer/subscription status to verify your Pro license; page, space, attachment and comment content is never sent to Paddle.

## 2. Requirements and permissions

- Confluence Cloud site with SpaceReplica installed.
- To copy: you need permission to view the source space and permission to create pages in the destination (or create a space if using the new-private-space option).
- To use an existing destination space: you need access to that space and knowledge of whether you can create pages there. The optional parent page must belong to the destination space.
- **Free trial:** one free trial copy per Confluence site, up to **25 pages**, including sites with 1–10 users. A failed trial can be retried from **Recent jobs**; retrying does not grant another trial or extra pages. The trial is one per site and is not reset by uninstalling/reinstalling the app.
- **Free previews:** **5 previews per Confluence site in total** (copy-plan previews and template substitution previews). Starting a preview consumes one; Pro includes unlimited previews.
- **Pro:** annual site license for one Confluence site, priced by the site's total active user count: **Pro 25** (1–25 users) $99/year, **Pro 50** (26–50) $189/year, **Pro 100** (51–100) $349/year, **Pro 250** (101–250) $649/year, **Pro 500** (251–500) $1,099/year, and **Enterprise** (501+ users) from $1,999/year via support. Every Pro band allows up to **500 pages per copy** and **2,000 copied pages per site per calendar month (UTC)** across all Pro copies on that site. Activate with the email address from your Paddle receipt. The monthly limit resets on the first day of the next month (UTC).
- **When a limit is reached:** the app shows a clear message with links to upgrade to Pro or contact support. Trials or copies may also be paused temporarily for maintenance; the app shows a notice instead of starting work.

## 3. Install and open

1. Install SpaceReplica using the Install button on the [Pricing](/pricing/#install) page (the site admin approves the app's permissions). Contact [support](/support/) if the link is unavailable.
2. In Confluence, open **Apps → SpaceReplica** (global page route `/wiki/apps/space-replica`).
3. The home screen shows **New space copy**, **Refresh**, and your job history for the last 30 days.

## 4. Copy a space — step by step

### Step 1: Source

1. Select a source space from the searchable list. Only spaces you can view are listed.
2. Select **Scan source space** to see an estimated page count, folder-parent count and whether the space is above the preview/page limits.
3. Pages above 500 are refused with a clear message (500 is the largest scale exercised end-to-end through the UI). Without an active Pro license, the one-time trial is limited to 25 pages; source spaces above 25 pages are refused before a trial job starts, and the preview shows the trial limit. Free previews are limited to 5 per site in total; Pro previews are unlimited. Pro sites also have a 2,000-page monthly allowance across all Pro copies (UTC calendar month); when it is reached, new copies are refused until the next month or until you contact support. Spaces above the preview warning threshold show a truncation notice and the exact count is confirmed during indexing.
4. **Space templates** on the home screen let you save a source space reference, variable definitions/options, destination name/key patterns and copy options; preview the full substitution set and run the template later. Templates are per owner (max 50) and store no page content; see the Space templates section below.

### Step 1b: Select pages and preview (optional but recommended)

Before copying you can narrow the manifest and preview the copy in detail:

- **Include subtrees** — comma-separated numeric Confluence page IDs; only those pages and all their descendants are copied.
- **Exclude subtrees** — comma-separated page IDs; those pages and all their descendants are removed.
- **Include labels** — copy only pages carrying at least one listed global label (case-insensitive).
- **Exclude labels** — remove pages carrying any listed global label.

**Preview copy plan** runs an asynchronous preview job (so large spaces do not hit resolver timeouts) and shows: selected vs readable page count; excluded pages by subtree, label and unreadable count; the selected page tree (BFS order); estimated time (estimate based on 200- and 500-page copies measured on the dev site, about 14 pages/minute; concurrent jobs, attachment downloads and API rate limits can change the duration); attachment count/total bytes and over-cap skips; title collisions; predicted unresolved references; re-parented pages; the selection rules; and the trial page limit when applicable. Starting a preview on a non-Pro site consumes one of the site's 5 free previews; if the site has no previews left, the app shows an upgrade/contact message instead of starting the preview.

**Re-parenting rule:** if a surviving page’s parent was excluded by selection or unreadable, it moves to its nearest included ancestor; if none exists it becomes a destination root. The report shows the selected/excluded counts, rules and each re-parented page (`Re-parented from … to …`). Pages Confluence does not return to you (because you cannot read them) are never copied or listed by title.

### Step 2: Destination

Choose one:

- **Create new private space (default):** enter a name, a space key (uppercase letters and digits only, starting with a letter; underscores and punctuation are rejected) and optional description. SpaceReplica creates the space as private.
- **Use existing space:** select an existing space; optionally choose a parent page. Copied root pages become children of that parent page. If you leave the parent empty, copied roots become top-level pages in the destination space.

You cannot copy a space into itself (same space ID is rejected).

### Step 3: Options

All options are enabled by default:

- **Copy attachments** — copies attachments up to 25 MB each (current version only) on pages and blog posts. Larger attachments are skipped and reported.
- **Copy labels** — copies global labels. Personal labels are skipped and counted.
- **Copy page restrictions** — copies restriction state (open / edit-restricted / view-restricted) and direct read/update permissions for pages, folders and blog posts, then reads them back and verifies them. View restrictions inherit to child pages; edit restrictions do not. With this option enabled, an item whose restrictions cannot be applied or verified is **not** filled with source content (it remains a placeholder and is reported as `restrictions: failed`). With this option disabled, pages with view restrictions (including inherited) are skipped rather than copied open. If an edit restriction excludes the acting owner from update, content is still copied and the exact source restriction set is applied after content (using Confluence's allow-self-lockout override).
- **Rewrite internal links** — rewrites same-space links to destination pages (including blog post links when mappable).
- **Comments** (default on) — copies footer comments and replies; inline comments and replies are converted to footer comments with a note. Original authors/timestamps are not copied; destination comments are created by the acting user at copy time.
- **Space role assignments (RBAC opt-in, default off)** — see the Space roles section below. The classic-space checklist is always included.
- **Templates** — the **Space templates** section on the home screen saves and runs reusable source/options/variable definitions; macro-parameter and link-target substitution is off by default and requires both an explicit flag and confirmation.

The limitations notice lists what is not copied. You must check the acknowledgement box before **Start copy** is enabled.

### Step 4: Start and progress

After starting, the app creates a job and shows progress: stage (Indexing → Creating → Enriching → Verifying), counts (pages, attachments, labels, links, warnings) and a progress bar.

- You can close the page; the copy continues in the background. Reopen **Apps → SpaceReplica** to see progress and history.
- **Cancel** sets a cancel flag. The worker stops at the next safe checkpoint (usually before the next page/chunk). Pages already created remain in the destination; you can delete the destination space or pages manually if needed.
- If a job stops progressing, the app shows a **Job timed out or stopped responding** state based on the last heartbeat and lets you use **Retry failed** to resume from the saved checkpoint.
- **Retry failed** is available for failed or completed-with-warnings jobs, and for stalled active jobs. It reuses the manifest and mapping, adopts already-created destination pages and a half-created destination space (matching key and name) to avoid duplicates, and retries retryable items.
- **Undo created content** (on the report screen, or cancelled/failed job): first review a plan showing how many pages/folders/blog posts/comments this job created will be deleted and what will remain (pre-existing/adopted content, destination homepage, delivered report artifacts, ancestors with retained descendants, spaces). Confirm to delete only content mapped as created by this job (comments first in reverse creation order, then pages/folders/blog posts deepest-first); spaces are **never** deleted and failures are reported per item. Large undos (for example 200 pages) are processed in safe batches so each request stays within Confluence/Forge limits; the screen shows progress and continues automatically, and an interrupted undo resumes idempotently (items already gone count as deleted).

### Step 5: Verification report

The report shows:

- **Summary:** total pages; pages copied/failed/warnings; folders; blog posts; comments copied/converted/skipped; attachments copied/skipped; labels copied; restrictions applied; restrictions verified/failed/skipped; macros audited/findings; links rewritten; unresolved references; RBAC status when requested.
- **Per-page list (paginated):** source title, destination title (if changed), content type, status (`ok`, `warning`, `failed`), counts for links/attachments/labels/restrictions/comments, `restrictions: verified|failed|skipped (count) [state]` with an inherited-view note when applicable, macro inventory/findings, and issues with codes/messages.
- **Unresolved references:** up to 25 snippets per page, with reference kind and snippet.
- **Space permissions checklist:** source permission assignment counts by principal type and operation, with buttons to open the source and destination space overview pages. Space permissions are **not copied** — set them manually in Confluence.
- **Manifest SHA-256:** canonical hash of the copied manifest, destination identity and selection options.
- **Selection summary:** selected/excluded/re-parented counts and the selection rules used.
- **Export JSON / Export CSV:** metadata-only export (no page bodies) containing the verification report, page/folder/blog/restriction/re-parenting/comment/RBAC details, manifest hash and permission checklist. The export content is shown in a read-only text box for copying.
- **Deliver report:** **Attach JSON report to destination homepage** uploads the metadata-only JSON export as an attachment on the destination homepage; **Create report page in destination** creates a metadata-only `SpaceReplica report <job>` page under the destination homepage (summary, escaped metadata rows up to 500, manifest hash and checklist). Delivered artifacts persist in the destination until manually removed; they are never included in undo. Repeat deliveries use numbered filenames (`-2`, `-3`, …) and numbered report-page titles to avoid collisions.
- **Undo result:** after confirmation, shows pages/folders/blog posts/comments deleted, failed deletions and items that remained (including reasons).
- **Limitations:** the same list shown before copying.

Report links open the source/destination Confluence spaces.

### Delete a job

On the home screen, **Delete** (two-step confirm) cancels any running work and removes the job's data/report from app storage immediately. Deleting a job does not delete pages or spaces already created in Confluence.

## 5. What gets copied and what does not

### Copied

| Item | Details |
|---|---|
| Comments | Footer comments with replies are copied as footer threads. Inline comments (and replies) are converted to footer comments with a clear note because original highlight anchors cannot be faithfully recreated. Original authors and timestamps are not preserved; destination comments are attributed to the acting user at copy time. Included in preview, report, export and undo (job-created comments deleted before content). |
| Blog posts | Title, body, global labels, attachments (current version), view/edit restrictions, created date when Confluence accepts it, and rewritten internal links. Original author is not preserved; destination blog posts are authored by the acting user. Included in preview, selective copy, report, export and undo. |
| Pages, folders and hierarchy | Parent/child order preserved; sibling order and mixed page/folder trees preserved; folders copied with folder restrictions; pages stay inside copied folders; unsupported custom content types reported |
| Internal links | Same-space `<ri:page>` macros (title and space key), `/wiki/spaces/{KEY}/pages/...`, `/wiki/spaces/{KEY}/overview`, `/wiki/display/{KEY}/{Title}`, `/wiki/x/{token}`, `/wiki/pages/viewpage.action?pageId=...`; anchors, query strings and hashes preserved |
| Labels | Global labels (personal labels skipped and counted) |
| Attachments | Within size cap; existing destination attachment with same title and size is treated as already copied; file size verified |
| Page restrictions | Restriction state (open / edit-restricted / view-restricted) and direct read/update permissions for user/group principals, verified by read-back; group principals copied by group ID; view inheritance preserved, edit non-inheritance preserved; deactivated/missing principals cause a fail-closed restriction failure with an actionable message; over 500 direct entries fails closed |
| Titles | Collisions with existing destination titles or duplicate source titles get deterministic ` (copy)`, ` (copy 2)`, … suffixes; reported as title changes |

### Macro integrity audit (report only)

Every copied page is read-only audited for storage-format macros. The report lists macros per page and flags:

- Create-from-Template macros that target the source space key (or need template target review);
- macro parameters that still reference the source space key or a page title not in the copied page set (e.g., excluded by selection);
- Jira macros that may depend on Jira data/filters not copied;
- macros not in the built-in allowlist that may require an installed app.

Each finding includes a manual suggestion and notes that **macro parameters were not changed** (the app never auto-edits macro parameters). Pages with findings show a warning and `MACRO_AUDIT_FINDINGS`; summary shows macros audited and findings count.

### Not copied

- **Classic space permissions** — Confluence does not allow apps to write space permissions. New spaces are created private; use the report checklist and set permissions manually. On RBAC-enabled venues, optional role-assignment copying is available when the acting user can manage roles (see Space roles below) and never grants access the source did not give.
- **Page history, inline tasks, reactions, watchers, draft/archived pages and personal labels.**
- **Whiteboards, databases, Smart Links and other custom content types** (reported and skipped). Unsupported custom content types inside folders are reported and skipped.
- **Original blog post/comment authors and comment timestamps** — copied blog posts and comments are authored by the acting user at copy time; comment timestamps are not preserved. Inline comment anchors are not recreated; inline comments are converted to footer comments with a clear note.
- **Attachment version history** — only the current version is copied.
- **Raw text mentions** of the source space key (never rewritten).
- **External link validation** — external URLs and anchors are left untouched; the app does not fetch or validate external links. (Its only external request is Paddle's license-verification API during Pro activation.)
- **Attachments over 25 MB** — skipped and reported as `ATTACHMENT_TOO_LARGE`; copy larger files manually in Confluence.
- **Space themes, icons and space-level templates** — saved SpaceReplica templates are app-side reusable definitions, not Confluence space templates.

### Known limits

- Up to 500 pages per copy (largest scale verified through the UI with independent REST comparison).
- Free trial: one 25-page trial copy per Confluence site (including sites with 1–10 users); a failed trial can be retried from Recent jobs without granting extra pages. Trial and preview counts are stored in a Confluence app property and are not reset by reinstalling the app or deleting the job.
- Free previews: 5 previews per site in total (copy-plan and template substitution previews). Pro includes unlimited previews.
- Pro monthly allowance: 2,000 copied pages per Confluence site per UTC calendar month across all Pro copies; resets on the first day of the next month (UTC). Pages count when indexing begins; retrying the same copy does not count them again.
- Attachment size cap: 25 MB per file. Attachment bytes are processed in memory within Forge function limits.
- Very large pages or spaces may take time; work is chunked across background invocations (300s function timeout, 210s soft budget per chunk).
- Source-space URLs that cannot be mapped (e.g., blog posts, unknown pages, source space settings) are listed as unresolved rather than guessed.
- Confluence's v2 page-permission API allows up to 500 direct permission entries per page; pages above that are reported as failed and not copied with source content.
- Page/folder/blog restriction copying uses Confluence v2 restriction APIs; the deprecated v1 Content restrictions API is not used by the app (reported removal 2027-06-15). Exact restriction writes and state changes pass Confluence's `allow-self-lockout=true` where needed so an edit restriction can exclude the acting owner from update while still copying content; the final state/permission set is read back and verified.
- Very large spaces: copy work is split into chunks of 10 items by default; preview and copy run asynchronously. A 500-page copy on the development site completed in about 33 minutes; actual duration depends on attachments, API rate limits and concurrency.
- KVS/Forge platform limits apply; manifest and reports are chunked defensively.

## 6. Troubleshooting

| Symptom | What to check |
|---|---|
| "License not active" message | Open **Pricing** and purchase Pro, then activate inside SpaceReplica with the email address from your Paddle receipt. Free jobs remain limited to the one-time 25-page trial; contact support with your Paddle order ID if activation fails. |
| Free trial limit | The site's one free trial copy has already been used. Retry a failed trial from **Recent jobs** (this does not grant another trial), or upgrade to Pro for 500 pages per copy and 2,000 pages per site per month. Reinstalling the app does not reset the trial. |
| Preview limit | The site has used all 5 free previews. Upgrade to Pro for unlimited previews or contact support. |
| Monthly limit | The site has reached its 2,000-page Pro monthly allowance. Wait for the first day of next month (UTC) or contact support if you need a higher limit. |
| Usage limits unavailable or service paused | The app could not check the site's usage limits or trials/copies are temporarily paused. Try again shortly; if it continues, contact support. |
| Start copy disabled | Source and destination must be selected/valid; limitations acknowledgement must be checked; new-space key must be valid and unused; existing-space parent must belong to the destination. |
| 403 / permission error | You need view permission on the source, create-page permission in destination (or create-space permission for a new space), and the app must be installed with its scopes approved. Ask a Confluence admin to check app access. |
| Job stalled / timed out | The job status shows timed out or stopped responding. Use **Retry failed** to resume from the saved checkpoint. If it fails again, check Forge logs for error codes and contact support with the job ID and approximate time (do not send page content). |
| Restriction failed | Check the per-page issue message. A principal may be deactivated or no longer exist, the source may have more than 500 direct permission entries, or the acting user may lack permission to set restrictions. The page keeps only its placeholder and no source body was copied; fix the restriction or retry. |
| Attachment skipped | File exceeds the 25 MB attachment size cap. Copy the file manually in Confluence; smaller files can be retried. |
| Link unresolved | The link target is missing/ambiguous, is a source-space URL that cannot be mapped, or points to content that was not copied. Open the page and fix the listed reference. |
| Space permissions wrong | Expected: classic space permissions are not copied. Use the report checklist and set them in both spaces' Space settings → Permissions; on RBAC venues, opt in to space-role copy only if the acting user can manage roles and verify the reported result. |
| Template placeholders not substituted | Check the variable is defined and supplied/defaulted; unresolved placeholders remain unchanged and are reported as warnings. Macro parameters and link targets are protected unless you explicitly enable and confirm those options. |
| Report delivery failed | The destination space must still be accessible to you; delivery is owner-only and enabled after the job report exists. Attached report files/report pages remain until you remove them in Confluence. |
| Export content | The report screen shows exported JSON/CSV in a read-only text box; select and copy it into a file. Metadata only — page bodies and attachment bytes are never included. You can also deliver the JSON report as an attachment or metadata-only report page in the destination space. |
| Undo refused | An active job must be cancelled or finished before undo. Only pages created by that job are eligible; adopted/pre-existing pages, the destination homepage, ancestors with retained descendants and spaces remain. |
| Report missing | Jobs/reports are kept 30 days; deleted jobs are removed immediately. Check you are the user who created the job. |

## 7. Data, privacy and security

- Job metadata, manifests, mappings, states, copy previews, saved templates (per owner, max 50) and reports are stored in Forge Key-Value Store for 30 days; reports include page/folder/blog titles, counts, issue codes, snippets and RBAC status (previews include titles/tree, labels, attachment sizes, predicted unresolved snippets and no page bodies). Templates contain definitions/options/defaults and no page content.
- A small site-usage ledger is stored as a Confluence app property (`spacereplica.site-usage.v1`) to enforce the trial, free-preview and Pro monthly limits. It contains a random trial job ID, trial status/pages used/timestamps, previews used, monthly page count/month and an update timestamp; it contains no page content, titles, user identifiers or email addresses. It is intentionally not part of job data: it survives deleting a job and uninstalling/reinstalling the app so limits cannot be reset.
- Page bodies, comment text and attachment bytes are processed transiently in Forge function memory and are not stored in app storage.
- Undo deletes only destination pages, folders, blog posts and comments this job created, after a two-step confirmation; spaces, pre-existing/adopted content, the destination homepage and delivered report artifacts are never deleted.
- Reports delivered at your request (metadata-only JSON attachment or report page) are stored in your destination Confluence space until you remove them.
- No analytics, LLM, external content storage or public web-trigger endpoints. The only external call is Paddle's license-verification API for paid-license activation (checkout email and subscription status only; no Confluence content). The activation request sends the checkout email entered by the user and returns Paddle customer/subscription IDs, status and price ID; the app maps that price ID to the Pro plan band and caches the customer/subscription IDs, status, plan band, price ID and checked timestamp in Forge KVS as the Pro license state.
- Logs contain only random job IDs, stages, counts and error codes.
- Full details: Privacy Policy https://spacereplica.space/privacy/, DPA https://spacereplica.space/dpa/, Security Policy https://spacereplica.space/security/.

## 8. Pricing and licensing

- **Free:** one free trial copy per Confluence site, up to 25 pages (including sites with 1–10 users), plus 5 free previews per site in total (copy-plan and template substitution previews). A failed trial can be retried from Recent jobs without granting extra pages. Trial/preview limits are not reset by reinstalling the app.
- **Pro:** annual site license for one Confluence site, billed through Paddle as reseller and Merchant of Record, priced by the site's total active user count: **Pro 25** (1–25 users) $99/year, **Pro 50** (26–50) $189/year, **Pro 100** (51–100) $349/year, **Pro 250** (101–250) $649/year, **Pro 500** (251–500) $1,099/year, and **Enterprise** (501+ users) from $1,999/year via support. Every Pro band unlocks up to 500 pages per copy, 2,000 copied pages per site per calendar month (UTC), unlimited previews and all features.
- When a limit is reached, the app shows a clear message with links to upgrade to Pro or contact support. Trials or copies may be temporarily paused for maintenance; the app shows a notice instead of starting work.
- Activate Pro inside SpaceReplica using the email address from your Paddle receipt. One Pro license covers one Confluence site, and the annual price depends on the band selected at checkout. SpaceReplica does not read your Confluence user list: you must select the band matching your site's total active user count (including site admins and guests with Confluence access; excluding app/bot and deactivated accounts) and contact support to change bands if your site grows or shrinks. Upgrades are handled through Paddle with proration; downgrades take effect at the next renewal where applicable.
- Cancel renewal via the subscription-management link in your Paddle receipt or contact support. Refunds follow the [Refund Policy](/refund/) (14-day money-back guarantee for first purchase).
- See [Pricing](/pricing/) for checkout and [End User Terms](/terms/).

## 9. Support

- Documentation: https://spacereplica.space/docs/
- Support: https://spacereplica.space/support/ · adel@spacereplica.space
- Support hours: Monday–Friday (all working days; best-effort support)
- When contacting support, include the job ID, approximate time, site URL and error message/code shown in the app. Do not send page content or credentials.
- Provider: Adel Bentayeb.

## 10. FAQ

**Does SpaceReplica copy space permissions?** Classic space permissions cannot be written by apps. New spaces are created private and the report includes a manual checklist. On RBAC-enabled venues, opt-in space-role assignment copying is available when the acting user can manage roles; it reconciles new private spaces to the source role set, fails closed on extra assignments in existing destinations, verifies effective permissions and never grants access the source did not give.

**Does it copy comments, history or blog posts?** Footer comments and replies are copied; inline comments are converted to footer comments with a note and original authors/timestamps are not preserved. Blog posts are copied (title, body, labels, attachments, restrictions, created date when accepted, rewritten links; author becomes the acting user). Page history, inline tasks, reactions and watchers are not copied.

**Can I copy into an existing space?** Yes — choose an existing destination space and optionally a parent page.

**What happens to links between copied pages?** Same-space links are rewritten to destination pages/titles; external links and anchors are left as-is; unmappable source-space links are reported as unresolved.

**Can I close the browser during a copy?** Yes. The copy runs as a background job and progress/report remain available in Apps → SpaceReplica.

**What happens if a page fails?** The rest of the copy continues; the report shows failed/warning pages and issues; retry adopts existing pages without duplicating them. If page restrictions fail to apply or verify, source body, labels and attachments are not copied (the destination page remains a placeholder).

**How long is my data kept?** Jobs, previews, reports and saved templates are kept in app storage for 30 days or until you delete them immediately; templates are deletable by their owner at any time. Delivered report artifacts remain in your destination space until you remove them. Uninstalling the app follows Atlassian's Forge storage lifecycle for job/preview/template/report data. The separate site-usage ledger (trial/preview/monthly counters, no page content) is stored as a Confluence app property and deliberately survives uninstall/reinstall so limits cannot be reset.

**How does site-size pricing work?** Pro is an annual site license priced by the total number of active user accounts on your Confluence Cloud site, including site administrators and guests with Confluence access (excluding app/bot and deactivated accounts). Select the matching band at checkout; all bands include the same Pro features and limits (500 pages per copy, 2,000 pages per site per UTC month, unlimited previews). SpaceReplica does not read your user list, so accurate selection is required. Contact support to change bands — upgrades are prorated through Paddle and downgrades take effect at the next renewal where applicable. Sites with more than 500 users can request an Enterprise quote from $1,999/year.

**Which Confluence plans are supported?** Confluence Cloud sites where Forge apps can be installed. Check your site's app management policy before installing.

---

## Space templates

Save a reusable template for a source space with variable definitions/options, destination patterns (new private space name/key) or an existing destination space, and copy options. Templates are stored per owner in app storage (max 50; no page content; variable definitions/options/defaults and destination patterns are stored). Use **Space templates** on the home screen to create, edit, delete, preview substitutions and run a template. Variables use `{{name}}` placeholders and can be required/optional, with defaults, fixed options and maximum lengths. Substitutions apply to destination space name/key, page/folder titles, bodies (values XML-escaped) and labels; changes inside macro parameters or link targets are off by default and require both an explicit flag and confirmation. The substitution preview lists every selected item's substituted title, labels and body samples (first 100 pages) plus protected macro/link counts and unresolved placeholders. Unresolved placeholders remain unchanged in copied content and are reported as warnings. Space key sanitization strips non-alphanumeric characters because Confluence private-space keys are alphanumeric only.

Template automation: no public web trigger, Confluence Automation action or Rovo action ships in this app; run saved templates manually from Apps → SpaceReplica.


## Comments

When **Comments** is enabled (default), SpaceReplica copies page and blog footer comments and their replies as threaded footer comments. Inline comments and their replies are converted into footer comments with a visible note explaining that the original text-highlight anchor was not preserved (and showing the escaped source highlight text when available). Original comments are not attributed to their source authors or timestamps: the destination comments are created by the acting user at copy time. The preview shows total comments, thread count and inline conversions; the report and JSON/CSV export include per-item and summary comment counts. Undo deletes job-created comments in reverse creation order (children before parents) before deleting pages, folders and blog posts.


## Space roles and classic-space checklist

Classic Confluence space permissions cannot be written by apps; SpaceReplica shows a source permission summary and a classic-space checklist in the report, UI and JSON export.

On RBAC-enabled venues, opt-in **Space role assignments** copying is available (off by default). It requires the acting user to be able to manage roles in the destination and runs before any source content is written:

- New private destination: reconciled to the exact source role assignment set (including removing destination defaults that are not in the source).
- Existing destination: fails closed before content copy if any destination role assignment belongs to a principal absent from the source.
- Role definitions are validated; assignments and per-principal effective role permissions are read back and verified. On mismatch, previous destination assignments are restored where possible and the job fails before content copy. SpaceReplica never grants access the source did not give.
- RBAC role-assignment copying is covered by automated tests; because role models vary by Confluence site, verify the copied role assignments in a test space before relying on them in production.


## Export delivery

On the report screen, in addition to copyable JSON/CSV exports, you can opt in to deliver the report to the destination space:

- **Attach JSON report to destination homepage** — uploads `spacereplica-report-<jobId>.json` (metadata only, no page/comment bodies) as an attachment on the destination homepage.
- **Create report page in destination** — creates a page `SpaceReplica report <jobId>` under the destination homepage containing the report summary, escaped page/folder/blog metadata rows (first 500; full detail in export), manifest SHA-256 and the classic-space checklist.

Delivered report pages/attachments are separate artifacts and remain until manually removed. Both actions are owner-only and require the destination space to still be accessible.
