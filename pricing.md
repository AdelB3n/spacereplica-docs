---
layout: default
title: Pricing
description: SpaceReplica for Confluence pricing — free 25-page trial and Pro at $99/year per Confluence site.
permalink: /pricing/
---

<section class="page-hero">
  <div class="container">
    <span class="eyebrow"><span class="eyebrow-dot"></span>Pricing</span>
    <h1>Simple pricing for your whole Confluence site.</h1>
    <p>Copy a whole Confluence Cloud space — pages, folders, blog posts, footer comments, links, labels, attachments and restrictions — then review a per-page verification report. Forge-hosted on Atlassian Cloud.</p>
  </div>
</section>

<section class="pricing-section">
  <div class="container">
    <div class="pricing-grid">
      <article class="plan-card">
        <span class="plan-name">Free</span>
        <div class="plan-price">$0</div>
        <p class="plan-desc">Try SpaceReplica on your Confluence site.</p>
        <ul class="check-list">
          <li><strong>One free trial copy</strong> per Confluence site, up to <strong>25 pages</strong></li>
          <li><strong>5 free previews</strong> per site in total (copy-plan previews and template substitution previews)</li>
          <li>Includes sites with 1–10 users</li>
          <li>No credit card needed to install and run the trial</li>
        </ul>
        <a class="btn btn-outline btn-lg btn-block" href="{{ site.data.paddle.install_url | escape }}">Install free trial</a>
      </article>

      <article class="plan-card featured">
        <span class="plan-badge">Pro</span>
        <span class="plan-name">Pro — annual site license</span>
        <div class="plan-price">$99<span>/year per Confluence site</span></div>
        <p class="plan-desc">One license per site. No per-user pricing. Applicable taxes are calculated at checkout by Paddle.</p>
        <ul class="check-list">
          <li>Copy up to <strong>500 pages per copy</strong></li>
          <li><strong>2,000 copied pages per site per calendar month (UTC)</strong></li>
          <li>Unlimited previews</li>
          <li>Pages, folders, blogs, footer comments, links, labels, attachments, restrictions, templates, exports, report delivery and undo</li>
        </ul>
        <button id="paddle-buy" class="btn btn-primary btn-lg btn-block" type="button">Buy Pro — $99/year</button>
        <p id="paddle-status" role="status" style="margin:12px 0 0;font-size:13.5px;color:#5f6368;"></p>
      </article>
    </div>

    <div class="callout callout-blue">
      <strong>Paddle is the reseller and Merchant of Record for paid purchases made through this site.</strong> Paddle.com Market Limited handles checkout, payment, invoicing, applicable sales tax/VAT and refunds. The <a href="https://www.paddle.com/legal/buyer-terms" target="_blank" rel="noopener">Paddle Buyer Terms</a> apply to your purchase. Your card statement will show a Paddle descriptor.
    </div>

    <p>After purchase, activate Pro inside SpaceReplica using the <strong>email address from your Paddle receipt</strong>. During activation and periodic license re-checks, SpaceReplica sends that email address and its own Paddle API key to Paddle's license-verification API; no Confluence content is sent. Your license covers the Confluence site where you activate it. Keep your Paddle receipt for renewal or support.</p>

    <h2>Trial, preview and monthly limits</h2>
    <ul>
      <li><strong>One free trial copy per Confluence site:</strong> the trial copies up to <strong>25 pages</strong> and is available on every Confluence site, including sites with 1–10 users. It is one trial per site, not per user or per job.</li>
      <li><strong>Failed trial retry:</strong> if the trial copy fails, retry it with <strong>Retry failed</strong> in Recent jobs. Retrying does not grant another trial or extra pages.</li>
      <li><strong>Limits survive reinstall:</strong> the trial and preview counts are stored in a Confluence app property and are not reset by uninstalling/reinstalling the app or deleting the job.</li>
      <li><strong>5 free previews per site in total:</strong> starting a copy-plan preview or a template substitution preview consumes one preview. Pro includes unlimited previews.</li>
      <li><strong>Pro monthly allowance:</strong> up to <strong>2,000 copied pages per Confluence site per calendar month (UTC)</strong>, across all Pro copies on that site. The limit resets on the first day of the next month (UTC). Pages count when indexing begins; retrying the same copy does not count them again.</li>
      <li><strong>When a limit is reached:</strong> the app shows a clear message with links to upgrade to Pro or contact support. The app may also temporarily pause trials or copies for maintenance; in that case it shows a notice instead of starting work.</li>
    </ul>

    <h2>What Pro includes</h2>
    <ul>
      <li>Whole-space copy into a new private space or an existing space under a parent page</li>
      <li>Pages, nested folders, mixed sibling order, blog posts, footer comments/replies, global labels, attachments up to 25 MB, links and restrictions</li>
      <li>Selective subtree/label copy with async previews (unlimited on Pro)</li>
      <li>Reusable templates with variables and protected macro/link targets</li>
      <li>Verification report, macro audit, JSON/CSV export, metadata-only report delivery</li>
      <li>Opt-in RBAC space-role copy with verification; classic-space checklist otherwise</li>
      <li>Background jobs, cancel, retry/resume, job history, 30-day retention and safe undo</li>
    </ul>

    <h2>Limitations</h2>
    <ul>
      <li>Not copied: page history, whiteboards/databases, personal labels, attachment versions, classic space permissions, original blog/comment authors and timestamps; inline comments become footer comments with a note.</li>
      <li>Up to 500 pages per copy; Pro sites are also limited to 2,000 copied pages per calendar month (UTC).</li>
      <li>One 25-page free trial per Confluence site and 5 free previews per site in total; failed trials can be retried without granting extra pages.</li>
      <li>Attachments over 25 MB are skipped and reported.</li>
      <li>Same-site copy only (Confluence Cloud); no cross-site copy or ongoing sync.</li>
      <li>See <a href="{{ '/docs/' | relative_url }}">product documentation</a> for the full limitations list.</li>
    </ul>

    <h2>Billing, renewal and refunds</h2>
    <ul>
      <li>Pro is an annual subscription billed through Paddle. It renews annually unless cancelled before renewal.</li>
      <li>Cancel the renewal using the subscription-management link in your Paddle receipt email or contact us.</li>
      <li>See our <a href="{{ '/refund/' | relative_url }}">Refund Policy</a> and <a href="{{ '/terms/' | relative_url }}">End User Terms</a>.</li>
      <li>Questions before buying? Email <strong>adel@spacereplica.space</strong> or see <a href="{{ '/support/' | relative_url }}">Support</a>.</li>
    </ul>

    <h2 id="install">Install</h2>
    <div class="install-box">
      <div>
        <strong style="display:block;color:#202124;margin-bottom:4px;">Install SpaceReplica for Confluence</strong>
        <p>Installed on Confluence Cloud through its Forge installation link (site admin approval required). After installing, open <strong>Apps → SpaceReplica</strong> or follow the <a href="{{ '/docs/' | relative_url }}">documentation</a>.</p>
      </div>
      <a class="btn btn-primary btn-lg" href="{{ site.data.paddle.install_url | escape }}">Install SpaceReplica for Confluence</a>
    </div>
  </div>
</section>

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
