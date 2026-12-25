---
layout: default
title: Pricing
permalink: /pricing/
---

# SpaceReplica for Confluence — Pricing

Copy a whole Confluence Cloud space — pages, folders, blog posts, footer comments, links, labels, attachments and restrictions — then review a per-page verification report. Forge-hosted on Atlassian Cloud.

![SpaceReplica for Confluence](/assets/logo_144x144.png){:style="width:96px;height:96px;"}

## Plans

| Plan | Price | Limits |
|---|---|---|
| **Free** | $0 | **One free trial copy per Confluence site**, up to **25 pages**, plus **5 free previews per site in total** (copy-plan previews and template substitution previews). Includes sites with 1–10 users. |
| **Pro — annual site license** | **$99/year per Confluence site** | Copy up to **500 pages per copy** and **2,000 pages per site per calendar month (UTC)**, with unlimited previews. Includes pages, folders, blogs, footer comments, links, labels, attachments, restrictions, templates, exports, report delivery and undo. |

One Pro license covers one Confluence site. No per-user pricing. Applicable taxes are calculated at checkout by Paddle.

## Trial, preview and monthly limits

- **One free trial copy per Confluence site:** the trial copies up to **25 pages** and is available on every Confluence site, including sites with 1–10 users. It is one trial per site, not per user or per job.
- **Failed trial retry:** if the trial copy fails, retry it with **Retry failed** in Recent jobs. Retrying does not grant another trial or extra pages.
- **Limits survive reinstall:** the trial and preview counts are stored in a Confluence app property and are not reset by uninstalling/reinstalling the app or deleting the job.
- **5 free previews per site in total:** starting a copy-plan preview or a template substitution preview consumes one preview. Pro includes unlimited previews.
- **Pro monthly allowance:** up to **2,000 copied pages per Confluence site per calendar month (UTC)**, across all Pro copies on that site. The limit resets on the first day of the next month (UTC). Pages count when indexing begins; retrying the same copy does not count them again.
- **When a limit is reached:** the app shows a clear message with links to upgrade to Pro or contact support. The app may also temporarily pause trials or copies for maintenance; in that case it shows a notice instead of starting work.

<div style="margin:1.5rem 0;">
  <a class="btn" href="{{ site.data.paddle.install_url }}" style="font-size:1.1rem;padding:0.7rem 1.4rem;margin-right:0.5rem;">Install free trial</a>
  <button id="paddle-buy" class="btn btn-primary" type="button" style="font-size:1.1rem;padding:0.7rem 1.4rem;">Buy Pro — $99/year</button>
  <p id="paddle-status" role="status" style="margin-top:0.75rem;"></p>
</div>

**Paddle is the reseller and Merchant of Record for paid purchases made through this site.** Paddle.com Market Limited handles checkout, payment, invoicing, applicable sales tax/VAT and refunds. The [Paddle Buyer Terms](https://www.paddle.com/legal/buyer-terms) apply to your purchase. Your card statement will show a Paddle descriptor.

After purchase, activate Pro inside SpaceReplica using the **email address from your Paddle receipt**. During activation and periodic license re-checks, SpaceReplica sends that email address and its own Paddle API key to Paddle's license-verification API; no Confluence content is sent. Your license covers the Confluence site where you activate it. Keep your Paddle receipt for renewal or support.

## What Pro includes

- Whole-space copy into a new private space or an existing space under a parent page
- Pages, nested folders, mixed sibling order, blog posts, footer comments/replies, global labels, attachments up to 25 MB, links and restrictions
- Selective subtree/label copy with async previews (unlimited on Pro)
- Reusable templates with variables and protected macro/link targets
- Verification report, macro audit, JSON/CSV export, metadata-only report delivery
- Opt-in RBAC space-role copy with verification; classic-space checklist otherwise
- Background jobs, cancel, retry/resume, job history, 30-day retention and safe undo

## Limitations

- Not copied: page history, whiteboards/databases, personal labels, attachment versions, classic space permissions, original blog/comment authors and timestamps; inline comments become footer comments with a note.
- Up to 500 pages per copy; Pro sites are also limited to 2,000 copied pages per calendar month (UTC).
- One 25-page free trial per Confluence site and 5 free previews per site in total; failed trials can be retried without granting extra pages.
- Attachments over 25 MB are skipped and reported.
- Same-site copy only (Confluence Cloud); no cross-site copy or ongoing sync.
- See [product documentation](/docs/) for the full limitations list.

## Billing, renewal and refunds

- Pro is an annual subscription billed through Paddle. It renews annually unless cancelled before renewal.
- Cancel the renewal using the subscription-management link in your Paddle receipt email or contact us.
- See our [Refund Policy](/refund/) and [End User Terms](/terms/).
- Questions before buying? Email **adel@spacereplica.space** or see [Support](/support/).

## Install

<a class="btn btn-primary" href="{{ site.data.paddle.install_url }}">Install SpaceReplica for Confluence</a>

SpaceReplica for Confluence is installed on Confluence Cloud through its Forge installation link (site admin approval required). After installing, open **Apps → SpaceReplica** or follow [documentation](/docs/).

<script src="https://cdn.paddle.com/paddle/v2/paddle.js"></script>
<script>
  (function () {
    var statusEl = document.getElementById('paddle-status');
    var buttonEl = document.getElementById('paddle-buy');
    try {
      if (window.Paddle) {
        {% if site.data.paddle.environment == 'sandbox' %}
        Paddle.Environment.set('sandbox');
        {% endif %}
        Paddle.Initialize({
          token: '{{ site.data.paddle.client_token }}',
          eventCallback: function (event) {
            if (event && event.name === 'checkout.completed') {
              statusEl.textContent = 'Purchase complete. Check your Paddle receipt email to activate Pro in SpaceReplica.';
            } else if (event && event.name === 'checkout.closed') {
              statusEl.textContent = '';
            }
          }
        });
        buttonEl.addEventListener('click', function () {
          statusEl.textContent = 'Opening secure Paddle checkout…';
          Paddle.Checkout.open({
            items: [{ priceId: '{{ site.data.paddle.price_id }}', quantity: 1 }]
          });
        });
      } else {
        statusEl.textContent = 'Checkout failed to load. Email adel@spacereplica.space.';
      }
    } catch (e) {
      statusEl.textContent = 'Checkout failed to load. Email adel@spacereplica.space.';
    }
  })();
</script>
