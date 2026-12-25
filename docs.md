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

SpaceReplica is a Forge app. It runs as the user who starts the copy, uses Forge-hosted storage, and keeps Confluence content inside Atlassian Cloud. For paid-license activation, the app sends the checkout email entered for activation to Paddle's license API and checks customer/subscription status, configured price ID and the subscription's site code to verify the plan for this Confluence site; page, space, attachment and comment content is never sent to Paddle.

## 2. Requirements and permissions

- Confluence Cloud site with SpaceReplica installed.
- To copy: you need permission to view the source space and permission to create pages in the destination (or create a space if using the new-private-space option).
- To use an existing destination space: you need access to that space and knowledge of whether you can create pages there. The optional parent page must belong to the destination space.
- **Free trial:** one free trial copy per Confluence site, up to **25 pages**. A failed trial can be retried from **Recent jobs**; retrying does not grant another trial or extra pages. The trial is one per site and is not reset by uninstalling/reinstalling the app.
- **Free previews:** **5 previews per Confluence site in total** (copy-plan previews and template substitution previews). Starting a preview consumes one; paid plans include unlimited previews.
- **Paid plans:** annual page-volume plans for one Confluence site, billed through Paddle: **Starter** $99/year (500 copied pages per UTC month), **Growth** $299/year (2,000), **Scale** $699/year (5,000), and **Unlimited** $999/year (unlimited fair use, no hard monthly ceiling). There is **no per-copy page limit**; one copy job can contain a very large space, limited only by the plan's monthly copied-page allowance (or fair use on Unlimited). Pages and blog posts count when indexing begins; folders, attachments, labels and comments do not. Monthly allowances reset on the first day of the next month (UTC) and do not roll over. Activate inside the app with the email address from your Paddle receipt and a subscription bought through the app's **Buy pages** link, which carries your site code so Paddle binds the subscription to this Confluence site. One subscription covers one site.
- **When a limit is reached:** the app shows a clear message with links to change plan or contact support. Trials or copies may also be paused temporarily for maintenance; the app shows a notice instead of starting work.

## 3. Install and open

1. Install SpaceReplica using the Install button on the [Pricing](/pricing/#install) page (the site admin approves the app's permissions). Contact [support](/support/) if the link is unavailable.
2. In Confluence, open **Apps → SpaceReplica** (global page route `/wiki/apps/space-replica`).
3. The home screen shows **New space copy**, **Refresh**, and your job history for the last 30 days.

## 4. Copy a space — step by step

### Step 1: Source

1. Select a source space from the searchable list. Only spaces you can view are listed.
2. Select **Scan source space** to see an estimated page count, folder-parent count and a large-space warning when the space is above the preview warning threshold (500 pages).
3. There is no per-copy page limit: pages above 500 are allowed and the exact count is confirmed during indexing. Without an active paid plan, the one-time trial is limited to 25 pages; source spaces above 25 pages are refused before a trial job starts, and the preview shows the trial limit. Free previews are limited to 5 per site in total; paid plans include unlimited previews. Paid sites have the monthly copied-page allowance of their plan (Starter 500, Growth 2,000, Scale 5,000; Unlimited has no hard monthly ceiling and is fair use); when a Starter/Growth/Scale allowance is reached, new copies are refused until the next UTC month or until you change plan/support is contacted. Spaces above the preview warning threshold show a large-space notice and the exact count is confirmed during indexing.
4. **Space templates** on the home screen let you save a source space reference, variable definitions/options, destination name/key patterns and copy options; preview the full substitution set and run the template later. Templates are per owner (max 50) and store no page content; see the Space templates section below.

### Step 1b: Select pages and preview (optional but recommended)

Before copying you can narrow the manifest and preview the copy in detail:

- **Include subtrees** — comma-separated numeric Confluence page IDs; only those pages and all their descendants are copied.
- **Exclude subtrees** — comma-separated page IDs; those pages and all their descendants are removed.
- **Include labels** — copy only pages carrying at least one listed global label (case-insensitive).
- **Exclude labels** — remove pages carrying any listed global label.

**Preview copy plan** runs an asynchronous preview job (so large spaces do not hit resolver timeouts) and shows: selected vs readable page count; excluded pages by subtree, label and unreadable count; the selected page tree (BFS order); estimated time (estimate based on 200- and 500-page copies measured on the dev site, about 14 pages/minute; concurrent jobs, attachment downloads and API rate limits can change the duration); attachment count/total bytes and over-cap skips; title collisions; predicted unresolved references; re-parented pages; the selection rules; and the trial page limit when applicable. Starting a preview on a site without a paid plan consumes one of the site's 5 free previews; if the site has no previews left, the app shows an upgrade/contact message instead of starting the preview.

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
- **External link validation** — external URLs and anchors are left untouched; the app does not fetch or validate external links. (Its only external request is Paddle's license-verification API during paid plan activation.)
- **Attachments over 25 MB** — skipped and reported as `ATTACHMENT_TOO_LARGE`; copy larger files manually in Confluence.
- **Space themes, icons and space-level templates** — saved SpaceReplica templates are app-side reusable definitions, not Confluence space templates.

### Known limits

- No per-copy page limit (the old 500-page per-copy cap was removed). Copying is chunked in the background across worker invocations; a 500-page copy on the development site completed in about 33 minutes, and larger spaces continue across more chunks.
- Free trial: one 25-page trial copy per Confluence site; a failed trial can be retried from Recent jobs without granting extra pages. Trial, preview and monthly counters are stored in a Confluence app property and are not reset by reinstalling the app or deleting the job.
- Free previews: 5 previews per site in total (copy-plan and template substitution previews). Paid plans include unlimited previews.
- Paid monthly allowance: Starter 500, Growth 2,000 or Scale 5,000 copied pages per Confluence site per UTC calendar month across all paid copies; resets on the first day of the next month (UTC). Unlimited has no hard monthly ceiling and is fair use. Pages and blog posts count when indexing begins; retrying the same copy does not count them again.
- Attachment size cap: 25 MB per file. Attachment bytes are processed in memory within Forge function limits.
- Very large pages or spaces may take time; work is chunked across background invocations (900s async worker timeout for indexing, 210s soft budget per copy chunk).
- Source-space URLs that cannot be mapped (e.g., blog posts, unknown pages, source space settings) are listed as unresolved rather than guessed.
- Confluence's v2 page-permission API allows up to 500 direct permission entries per page; pages above that are reported as failed and not copied with source content.
- Page/folder/blog restriction copying uses Confluence v2 restriction APIs; the deprecated v1 Content restrictions API is not used by the app (reported removal 2027-06-15). Exact restriction writes and state changes pass Confluence's `allow-self-lockout=true` where needed so an edit restriction can exclude the acting owner from update while still copying content; the final state/permission set is read back and verified.
- Very large spaces: copy work is split into chunks of 25 items by default (configurable 1–25); preview and copy run asynchronously. A 500-page copy on the development site completed in about 33 minutes; actual duration depends on attachments, API rate limits and concurrency. There is no per-copy page ceiling, so 1,000-, 5,000- or larger-page spaces run across more chunks.
- KVS/Forge platform limits apply; manifest and reports are chunked defensively.

## 6. Troubleshooting

| Symptom | What to check |
|---|---|
| "License not active" message | Click **Buy pages** inside SpaceReplica so checkout includes this site's code, purchase a page plan, then activate inside SpaceReplica with the email address from your Paddle receipt. If activation says the subscription is linked to another site, buy through the Buy pages link in this site (one subscription covers one site) or contact support with your Paddle order ID. |
| Free trial limit | The site's one free trial copy has already been used. Retry a failed trial from **Recent jobs** (this does not grant another trial), or choose a page plan (Starter 500, Growth 2,000, Scale 5,000, or Unlimited fair use) with no per-copy page limit. Reinstalling the app does not reset the trial. |
| Preview limit | The site has used all 5 free previews. Choose a paid plan for unlimited previews or contact support. |
| Monthly limit | The site has reached its plan's monthly copied-page allowance (Starter 500, Growth 2,000, Scale 5,000; Unlimited has no hard ceiling). Wait for the first day of next month (UTC), change plan, or contact support. |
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
- A small site-usage ledger is stored as a Confluence app property (`spacereplica.site-usage.v1`) to enforce the trial, free-preview and paid monthly limits. It contains a random per-site activation code (`siteCode`, format `sr_…`), a random trial job ID, trial status/pages used/timestamps, previews used, monthly page count/month and an update timestamp; it contains no page content, titles, user identifiers or email addresses. Existing version 1 ledgers are migrated to version 2 and assigned a site code on first use. It is intentionally not part of job data: it survives deleting a job and uninstalling/reinstalling the app so limits cannot be reset and the site code stays stable.
- Page bodies, comment text and attachment bytes are processed transiently in Forge function memory and are not stored in app storage.
- Undo deletes only destination pages, folders, blog posts and comments this job created, after a two-step confirmation; spaces, pre-existing/adopted content, the destination homepage and delivered report artifacts are never deleted.
- Reports delivered at your request (metadata-only JSON attachment or report page) are stored in your destination Confluence space until you remove them.
- No analytics, LLM, external content storage or public web-trigger endpoints. The only external call is Paddle's license-verification API for paid-license activation (checkout email, subscription status, price ID and the subscription's site code; no Confluence content). The pricing page's Buy pages link passes this site's code to Paddle checkout as `customData.spacereplica_site`. Activation sends the checkout email entered by the user and requires an active configured subscription whose `custom_data.spacereplica_site` matches this site's code; the app maps the price ID to a page plan and caches the customer/subscription IDs, status, site code, plan key, price ID and checked timestamp in Forge KVS as the license state.
- Logs contain only random job IDs, stages, counts and error codes.
- Full details: Privacy Policy https://spacereplica.space/privacy/, DPA https://spacereplica.space/dpa/, Security Policy https://spacereplica.space/security/.

## 8. Pricing and licensing

- **Free:** one free trial copy per Confluence site, up to 25 pages, plus 5 free previews per site in total (copy-plan and template substitution previews). A failed trial can be retried from Recent jobs without granting extra pages. Trial/preview limits are not reset by reinstalling the app.
- **Paid page plans:** annual plans for one Confluence site, billed through Paddle as reseller and Merchant of Record: **Starter** $99/year (500 copied pages per UTC month), **Growth** $299/year (2,000), **Scale** $699/year (5,000), and **Unlimited** $999/year (unlimited fair use; usage is tracked, with no hard monthly ceiling). There is no per-copy page limit; every plan includes unlimited previews and all features. Folders, attachments, labels and comments do not count toward the allowance; monthly allowances reset on the first day of the next UTC month and do not roll over.
- When a limit is reached, the app shows a clear message with links to change plan or contact support. Trials or copies may be temporarily paused for maintenance; the app shows a notice instead of starting work.
- Use the **Buy pages** button inside SpaceReplica so the pricing page receives this site's code and Paddle checkout attaches it as `customData.spacereplica_site`. One paid subscription covers one Confluence site. After purchase, activate inside SpaceReplica using the email address from your Paddle receipt; activation requires the subscription's site code to match this site (a subscription bought for another site is refused with a clear message). SpaceReplica does not read Confluence user lists. Contact support to change plans; upgrades are handled through Paddle with proration and downgrades take effect at the next renewal where applicable.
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

**How does page-volume pricing work?** Paid plans are annual plans for one Confluence site, priced by the copied pages allowed per UTC month — not by company size or user count: **Starter** 500 pages $99/year, **Growth** 2,000 pages $299/year, **Scale** 5,000 pages $699/year, and **Unlimited** fair use $999/year. There is no per-copy page limit, so a large space can be copied in one job. Folders, attachments, labels and comments do not count; monthly allowances reset on the first day of the next UTC month and do not roll over. SpaceReplica does not read user lists. Each subscription is bound to one Confluence site via the site code passed from the app's **Buy pages** link to Paddle checkout; activate the plan inside that same site with your Paddle receipt email. Contact support to change plans — upgrades are prorated through Paddle and downgrades take effect at the next renewal where applicable.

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
