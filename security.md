---
layout: default
title: Security Policy
permalink: /security/
---
# Security Policy — SpaceReplica for Confluence

**Last updated:** 2026-12-25

## Overview

SpaceReplica for Confluence is a Confluence Cloud app built on Atlassian Forge. It copies a Confluence Cloud space into a destination space and produces a verification report. This policy explains how we handle security and how to report vulnerabilities.

## Architecture and data handling

- **Hosting:** Forge functions, Forge Key-Value Store, a Confluence app-property usage ledger, native Forge UI, async events queue and a daily scheduled trigger. No external servers, remote backend, containers, LLM, analytics, or public web-trigger endpoints.
- **Limited external egress:** the only external request is Paddle's license-verification API for paid-license activation and periodic licence re-checks (`sandbox-api.paddle.com` in development, `api.paddle.com` in production). The request sends the checkout email entered by the user and the App's Paddle API key, then reads customer/subscription status, price ID and the subscription's site code; the app requires the site code to match this Confluence site and caches the email, Paddle customer/subscription IDs, status, price ID, mapped plan key and site code in Forge KVS (`license:paddle:state`). No Confluence page, space, attachment, comment, account-ID, profile data, user list or group membership is sent. No remotes or external OAuth providers. Copied-space End-User Data stays inside Atlassian Cloud and Forge-hosted storage. The public pricing page passes this site's code to Paddle checkout as `customData.spacereplica_site` so one subscription is bound to one Confluence site.
- **Authentication and authorization:** Confluence API calls run as the acting user (`api.asUser()`) using offline user impersonation, so Confluence permissions apply. Job operations verify the job owner's Atlassian account ID. The background consumer loads the stored job owner and refuses jobs without a valid owner. Paid-app license state is checked in resolvers and the worker.
- **Scopes:** twenty-two least-privilege scopes — `storage:app`, Confluence app-data read/write (site trial/preview/monthly usage ledger), space/page/folder/attachment/label read/write scopes (blog posts use page scopes), hierarchical-content read, comment read/write/delete, space.permission read/write (RBAC role assignments, gated behind a disabled-by-default opt-in), and delete scopes for confirmed undo of only job-created pages, folders, blog posts and comments; no admin, Jira, email, or user-management scopes.
- **Data minimization:** page bodies and attachment bytes are processed transiently in Forge function memory; app storage holds job metadata, hierarchy, mappings, copy preview metadata, counts, saved space templates (owned per user, no page bodies) and verification reports for 30 days, plus one paid plan licence cache entry (`license:paddle:state`: checkout email, Paddle customer/subscription IDs, status, price ID, mapped plan key, site code and checked timestamp) while installed; a metadata-only report delivered at the owner's request is written to the destination space until manually removed. A small Confluence app property (`spacereplica.site-usage.v1`, schema version 2) holds a random per-site activation code (`siteCode`), trial status/random job ID, preview count, monthly page count, month and timestamps for site binding and limit enforcement (no page content, titles, user identifiers or emails). Paid plans are based on copied pages per month, not company size; the App does not read user lists or group memberships. Logs contain only random job IDs, stage names, counts and error codes.
- **Input and transport controls:** strict validation of IDs/inputs; no per-copy page limit (copy work is chunked across background invocations); one 25-page free trial per site, 5 free previews per site, paid monthly allowances of 500 / 2,000 / 5,000 pages per site per UTC month for Starter / Growth / Scale with no hard monthly ceiling on Unlimited (fair use); operator pause switch for trials/all copies; 25 MB attachment size cap; download host/path allowlisting (`https://*.atlassian.net`, `/wiki/` or `/rest/`); multipart filename sanitization; bounded retries with backoff; sanitized errors that never expose API response bodies.
- **Retention and deletion:** jobs, previews and reports auto-purge after 30 days via a daily scheduled trigger; users can delete a job immediately from the app. Undo deletes only destination pages, folders, blog posts and comments mapped as created by that job (`createdByJob: true`) after two-step confirmation, comments before content and deepest-first; it never deletes spaces, pre-existing/adopted content, the destination homepage, delivered report artifacts, or ancestors with retained descendants. Forge's hosted-storage lifecycle applies on uninstall for job/preview/template/report data; the small site-usage ledger is deliberately retained in the Confluence site across uninstall/reinstall so limits cannot be reset. The paid plan licence cache is overwritten on each activation/re-check and removed under Forge's uninstall lifecycle; it is not part of the 30-day job purge.
- **Dependencies:** runtime dependencies are pinned; production dependency audit (`npm audit --omit=dev`) is run in CI and reported 0 vulnerabilities at the 2026-12-21 build. Dev-only CLI tooling advisories are tracked separately and are not part of the deployed app.

For full details see the Privacy Policy, DPA and Product Documentation.

## Supported versions

Security fixes are applied to the current production deployment of the app in the Forge production environment. Because Forge apps are hosted and updated centrally, there are no customer-managed versions to patch; customers receive fixes after we deploy a new production version. We aim to fix confirmed vulnerabilities promptly and in line with the security requirements applicable to our Atlassian Forge app.

## Reporting a vulnerability

Please email **adel@spacereplica.space** with:

- a description of the issue and its potential impact;
- steps to reproduce (proof-of-concept or screenshots if possible);
- the Confluence site/app version and approximate time;
- whether you want public credit and a contact method.

Do not include customer data, secrets, or active exploitation of other customers' sites. Please give us a reasonable opportunity to investigate and fix the issue before public disclosure. We will acknowledge receipt on a best-effort basis and keep you updated on remediation.

We do not currently operate a paid bug bounty program; report handling is best effort. We may refer platform-level issues to Atlassian's security process where appropriate.

## Incident response

If we become aware of a security incident affecting the app, we will:

1. Contain and investigate the issue, and deploy a fix or roll back through Forge where needed;
2. Notify Atlassian and affected customers as required by applicable law and our Atlassian Forge/developer terms (we aim to notify affected customers without undue delay and, where feasible, within 72 hours of becoming aware of a personal data breach);
3. Provide available information about the incident and remediation steps.

## Compliance and certifications

Atlassian Forge provides the underlying hosting, encryption, tenant isolation and data residency capabilities under Atlassian's security program. We do not currently hold separate SOC 2, ISO 27001 or other certifications for the app. We do not claim Atlassian's certifications as our own.

## Contact

Adel Bentayeb  
Security contact: adel@spacereplica.space  
Policy URL: https://spacereplica.space/security/
Effective date: 2026-12-25
