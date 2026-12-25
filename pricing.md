---
layout: default
title: Pricing
description: SpaceReplica for Confluence pricing — free 25-page trial and page-volume paid plans from $99/year per Confluence site, with no per-copy page limit.
permalink: /pricing/
---

<section class="page-hero">
  <div class="container">
    <span class="eyebrow"><span class="eyebrow-dot"></span>Pricing</span>
    <h1>Pricing that scales with the pages you copy.</h1>
    <p>Copy a whole Confluence Cloud space — pages, folders, blog posts, footer comments, links, labels, attachments and restrictions — then review a per-page verification report. Free to try; paid plans are annual page-volume plans for one Confluence site, with no per-copy page ceiling. Forge-hosted on Atlassian Cloud.</p>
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
          <li>Available on Confluence sites of any size</li>
          <li>No credit card needed to install and run the trial</li>
        </ul>
        <a class="btn btn-outline btn-lg btn-block" href="{{ site.data.paddle.install_url | escape }}">Install free trial</a>
      </article>

      {% for plan in site.data.paddle.plans %}
      <article class="plan-card pro-card" id="plan-{{ plan.key }}">
        <span class="plan-name">{{ plan.name }} — {{ plan.label }}</span>
        <div class="plan-price">{{ plan.price_amount }}<span>/year per Confluence site</span></div>
        <p class="plan-desc">{% if plan.unlimited %}Unlimited fair-use page allowance for one Confluence site.{% else %}Up to {{ plan.monthly_pages }} copied pages per UTC month for one Confluence site.{% endif %} No per-copy page ceiling. Applicable taxes are calculated at checkout by Paddle.</p>
        <ul class="check-list">
          {% if plan.unlimited %}
          <li><strong>Unlimited fair-use copied pages</strong> — no hard monthly ceiling</li>
          {% else %}
          <li><strong>{{ plan.monthly_pages }} copied pages per site per UTC month</strong></li>
          {% endif %}
          <li>No per-copy page limit — copy a very large space in one copy job</li>
          <li>Unlimited previews and all paid-plan features</li>
        </ul>
        {% if plan.price_id and plan.price_id != "" %}
        <button class="btn btn-primary btn-lg btn-block plan-buy" type="button" data-paddle-price-id="{{ plan.price_id | escape }}" data-plan="{{ plan.name | escape }}" data-price-display="{{ plan.price_display | escape }}">Buy {{ plan.name }} — {{ plan.price_display }}</button>
        {% else %}
        <a class="btn btn-outline btn-lg btn-block" href="mailto:{{ site.data.paddle.support_email }}?subject=SpaceReplica%20{{ plan.name | url_encode }}%20plan">Contact us to purchase</a>
        {% endif %}
      </article>
      {% endfor %}
    </div>
    <p class="plan-select-help plan-grid-help">Choose the monthly copied-page volume that fits your work, not your company size. A page is one copied page or blog post; folders, attachments, labels and comments do not count. Monthly allowances reset on the first day of each UTC month and do not roll over. Unlimited is fair use: usage is tracked for monitoring, with no hard monthly ceiling.</p>
    <p id="paddle-status" role="status" aria-live="polite" style="margin:12px 0 0;font-size:13.5px;color:#5f6368;"></p>
    <noscript><p role="status" style="margin:12px 0 0;font-size:13.5px;color:#5f6368;">Checkout requires JavaScript. Email {{ site.data.paddle.support_email }} to buy a plan.</p></noscript>

    <div class="callout callout-blue">
      <strong>Buy from inside SpaceReplica so Paddle links the plan to your site.</strong> The app shows a <strong>site code</strong> (for example <code>sr_…</code>) and its <strong>Buy pages</strong> button opens this page with that code. Keep the code on checkout: Paddle attaches it to your subscription as <code>custom_data.spacereplica_site</code>, and activation in SpaceReplica checks that it matches your Confluence site. One paid subscription covers one Confluence site. If you already bought a plan for another site, use the Buy pages button inside the site you want to activate.
    </div>

    <div class="callout callout-blue">
      <strong>Paddle is the reseller and Merchant of Record for paid purchases made through this site.</strong> Paddle.com Market Limited handles checkout, payment, invoicing, applicable sales tax/VAT and refunds. The <a href="https://www.paddle.com/legal/buyer-terms" target="_blank" rel="noopener">Paddle Buyer Terms</a> apply to your purchase. Your card statement will show a Paddle descriptor.
    </div>

    <p>After purchase, activate the plan inside SpaceReplica using the <strong>email address from your Paddle receipt</strong>. During activation and periodic license re-checks, SpaceReplica sends that email address and its own Paddle API key to Paddle's license-verification API and requires the active subscription's site code to match the Confluence site where you activate it; no Confluence content is sent. The app caches the Paddle customer/subscription IDs, status, price ID, plan key and site code as part of the license state. SpaceReplica does not read Confluence user lists. Keep your Paddle receipt for renewal or support.</p>

    <h2 id="plans">Paid plans by copied pages per month</h2>
    <p>Every paid plan includes the same features and no per-copy page ceiling. Choose the monthly copied-page allowance that fits your work; plans are annual and monthly allowances do not roll over.</p>
    <div class="pricing-table-wrap">
      <table class="pricing-table">
        <thead>
          <tr>
            <th scope="col">Plan</th>
            <th scope="col">Copied pages per UTC month</th>
            <th scope="col">Annual price (USD)</th>
          </tr>
        </thead>
        <tbody>
          {% for plan in site.data.paddle.plans %}
          <tr>
            <th scope="row">{{ plan.name }}</th>
            <td>{% if plan.unlimited %}Unlimited fair use{% else %}{{ plan.monthly_pages }}{% endif %}</td>
            <td><strong>{{ plan.price_display }}</strong></td>
          </tr>
          {% endfor %}
        </tbody>
      </table>
    </div>
    <p>All paid plans include unlimited previews, templates, exports, report delivery, undo, job history and the full feature list below. There is no 500-page per-copy limit: a single copy job can contain thousands of pages (limited only by the plan's monthly copied-page allowance, or fair use on Unlimited).</p>

    <h2>How page-volume pricing works</h2>
    <ul>
      <li><strong>Count copied pages, not company size.</strong> One copied page or blog post counts as one page. Folders, attachments, labels and comments do not count. The allowance is shared across all copies on one Confluence site per UTC calendar month and resets on the first day of the next month.</li>
      <li><strong>One subscription per Confluence site.</strong> Each paid subscription is bound to one site by the site code shown inside SpaceReplica. Paddle checkout receives that code as <code>custom_data.spacereplica_site</code>; activation checks the subscription's code against your site, and a subscription bought for another site is refused with a clear message. Buy through the <strong>Buy pages</strong> button inside the site you want to activate.</li>
      <li><strong>No per-copy ceiling.</strong> Copy a 500-page, 2,000-page, 5,000-page or larger space in one job. Copy work is chunked in the background. Starter, Growth and Scale enforce only their monthly copied-page allowance; Unlimited has no hard monthly ceiling and is subject to fair use.</li>
      <li><strong>Upgrades and plan changes.</strong> Contact <a href="mailto:{{ site.data.paddle.support_email }}">{{ site.data.paddle.support_email }}</a> to change plans. Upgrades are handled through Paddle with proration where applicable; downgrades take effect at the next renewal where supported.</li>
      <li><strong>Fair use on Unlimited.</strong> Unlimited tracks copied pages for monitoring but does not impose a hard monthly cap. We may contact a site if usage is clearly abusive or threatens service reliability; normal space copying is not restricted.</li>
    </ul>

    <h2>Trial, preview and monthly limits</h2>
    <ul>
      <li><strong>One free trial copy per Confluence site:</strong> the trial copies up to <strong>25 pages</strong>. It is one trial per site, not per user or per job.</li>
      <li><strong>Failed trial retry:</strong> if the trial copy fails, retry it with <strong>Retry failed</strong> in Recent jobs. Retrying does not grant another trial or extra pages.</li>
      <li><strong>Limits survive reinstall:</strong> the trial, preview and monthly counters are stored in a Confluence app property and are not reset by uninstalling/reinstalling the app or deleting the job.</li>
      <li><strong>5 free previews per site in total:</strong> starting a copy-plan preview or a template substitution preview consumes one preview. Paid plans include unlimited previews.</li>
      <li><strong>Paid monthly allowance:</strong> Starter, Growth and Scale allow <strong>500 / 2,000 / 5,000 copied pages per Confluence site per UTC calendar month</strong> across all paid copies on that site. The allowance resets on the first day of the next month (UTC). Pages count when indexing begins; retrying the same copy does not count them again. Unlimited has no hard monthly ceiling (fair use).</li>
      <li><strong>When a limit is reached:</strong> the app shows a clear message with links to change plan or contact support. The app may also temporarily pause trials or copies for maintenance; in that case it shows a notice instead of starting work.</li>
    </ul>

    <h2>What every paid plan includes</h2>
    <ul>
      <li>Whole-space copy into a new private space or an existing space under a parent page</li>
      <li>Pages, nested folders, mixed sibling order, blog posts, footer comments/replies, global labels, attachments up to 25 MB, links and restrictions</li>
      <li>Selective subtree/label copy with async previews (unlimited on paid plans)</li>
      <li>Reusable templates with variables and protected macro/link targets</li>
      <li>Verification report, macro audit, JSON/CSV export, metadata-only report delivery</li>
      <li>Opt-in RBAC space-role copy with verification; classic-space checklist otherwise</li>
      <li>Background jobs, cancel, retry/resume, job history, 30-day retention and safe undo</li>
    </ul>

    <h2>Limitations</h2>
    <ul>
      <li>Not copied: page history, whiteboards/databases, personal labels, attachment versions, classic space permissions, original blog/comment authors and timestamps; inline comments become footer comments with a note.</li>
      <li>Paid monthly allowances: Starter 500, Growth 2,000, Scale 5,000 copied pages per site per UTC calendar month; Unlimited is fair use with no hard monthly ceiling. There is no per-copy page limit.</li>
      <li>One 25-page free trial per Confluence site and 5 free previews per site in total; failed trials can be retried without granting extra pages.</li>
      <li>Attachments over 25 MB are skipped and reported.</li>
      <li>Same-site copy only (Confluence Cloud); no cross-site copy or ongoing sync.</li>
      <li>See <a href="{{ '/docs/' | relative_url }}">product documentation</a> for the full limitations list.</li>
    </ul>

    <h2>Billing, renewal and refunds</h2>
    <ul>
      <li>Each paid plan is an annual subscription for one Confluence site, billed through Paddle at the annual price for the page-volume plan selected at checkout. Prices are in USD; applicable taxes are calculated at checkout by Paddle.</li>
      <li>It renews annually at the same plan price unless cancelled or changed before renewal.</li>
      <li>Cancel the renewal using the subscription-management link in your Paddle receipt email or contact us. To change plans, contact us before renewal; upgrades are handled through Paddle with proration, and downgrades take effect at the next renewal where applicable.</li>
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
    var buyButtons = Array.prototype.slice.call(document.querySelectorAll('[data-paddle-price-id]'));
    var setStatus = function (message) {
      if (statusEl) statusEl.textContent = message;
    };
    var params = new URLSearchParams(window.location.search);
    var siteCode = (params.get('site') || '').trim();
    var siteValid = /^sr_[a-z0-9]{24}$/.test(siteCode);
    if (!siteValid && buyButtons.length > 0) {
      setStatus('Open SpaceReplica inside Confluence and click Buy pages so your Confluence site code (sr_…) is included with checkout.');
    }
    var supportEmail = '{{ site.data.paddle.support_email }}';
    try {
      if (window.Paddle) {
        {% if site.data.paddle.environment == 'sandbox' %}
        Paddle.Environment.set('sandbox');
        {% endif %}
        Paddle.Initialize({
          token: '{{ site.data.paddle.client_token }}',
          eventCallback: function (event) {
            if (event && event.name === 'checkout.completed') {
              setStatus('Purchase complete. Check your Paddle receipt email to activate the plan in SpaceReplica.');
            } else if (event && event.name === 'checkout.closed') {
              setStatus(siteValid ? '' : 'Open SpaceReplica inside Confluence and click Buy pages so your Confluence site code is included with checkout.');
            }
          }
        });
        buyButtons.forEach(function (buttonEl) {
          buttonEl.addEventListener('click', function () {
            var priceId = buttonEl.getAttribute('data-paddle-price-id');
            if (!priceId) {
              setStatus('This plan is not available yet. Email ' + supportEmail + '.');
              return;
            }
            if (!siteValid) {
              setStatus('Open SpaceReplica inside Confluence and click Buy pages so your Confluence site code (sr_…) is included with checkout. Buying without it means activation cannot match your site.');
              return;
            }
            var planName = buttonEl.getAttribute('data-plan') || 'selected plan';
            var priceDisplay = buttonEl.getAttribute('data-price-display') || '';
            setStatus('Opening secure Paddle checkout for ' + planName + ' (' + priceDisplay + ')…');
            Paddle.Checkout.open({
              items: [{ priceId: priceId, quantity: 1 }],
              customData: { spacereplica_site: siteCode }
            });
          });
        });
      } else {
        setStatus('Checkout failed to load. Email ' + supportEmail + '.');
        buyButtons.forEach(function (buttonEl) { buttonEl.disabled = true; });
      }
    } catch (e) {
      setStatus('Checkout failed to load. Email ' + supportEmail + '.');
    }
  })();
</script>
