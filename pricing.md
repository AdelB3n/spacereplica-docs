---
layout: default
title: Pricing
description: SpaceReplica for Confluence pricing — free 25-page trial and Pro plans from $99/year per Confluence site, priced by site user count.
permalink: /pricing/
---

<section class="page-hero">
  <div class="container">
    <span class="eyebrow"><span class="eyebrow-dot"></span>Pricing</span>
    <h1>Pricing that scales with your Confluence site.</h1>
    <p>Copy a whole Confluence Cloud space — pages, folders, blog posts, footer comments, links, labels, attachments and restrictions — then review a per-page verification report. Free to try; Pro annual site licenses are priced by your Confluence site's total user count. Forge-hosted on Atlassian Cloud.</p>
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

      {% assign default_plan = site.data.paddle.plans.first %}
      <article class="plan-card featured">
        <span class="plan-badge">Pro</span>
        <span class="plan-name">Pro — annual site license</span>
        <div class="plan-price" id="plan-price" aria-live="polite">{{ default_plan.price_amount }}<span>/year per Confluence site</span></div>
        <p class="plan-desc" id="plan-desc">Selected band: <strong id="plan-band">{{ default_plan.label }}</strong>. All Pro features included in every band. Applicable taxes are calculated at checkout by Paddle.</p>

        <div class="plan-select-wrap">
          <label class="plan-select-label" for="plan-select">Confluence site users</label>
          <select id="plan-select" class="plan-select" aria-describedby="plan-select-help">
            {% for plan in site.data.paddle.plans %}
            <option value="{{ plan.price_id | escape }}" data-band="{{ plan.label | escape }}" data-price-amount="{{ plan.price_amount | escape }}" data-price-display="{{ plan.price_display | escape }}"{% if forloop.first %} selected{% endif %}>{{ plan.label }} — {{ plan.price_display }}</option>
            {% endfor %}
          </select>
          <p class="plan-select-help" id="plan-select-help">Count all active user accounts on your Confluence Cloud site — including site admins and guests with Confluence access, excluding app/bot accounts and deactivated accounts — and select the matching band. SpaceReplica does not read your user list; accurate selection is required.</p>
        </div>

        <ul class="check-list">
          <li>Copy up to <strong>500 pages per copy</strong></li>
          <li><strong>2,000 copied pages per site per calendar month (UTC)</strong></li>
          <li>Unlimited previews</li>
          <li>Pages, folders, blogs, footer comments, links, labels, attachments, restrictions, templates, exports, report delivery and undo</li>
        </ul>
        <button id="paddle-buy" class="btn btn-primary btn-lg btn-block" type="button">Buy Pro — {{ default_plan.price_display }}</button>
        <p id="paddle-status" role="status" aria-live="polite" style="margin:12px 0 0;font-size:13.5px;color:#5f6368;"></p>
        <noscript><p role="status" style="margin:12px 0 0;font-size:13.5px;color:#5f6368;">Checkout requires JavaScript. Email adel@spacereplica.space to buy a Pro plan.</p></noscript>
      </article>
    </div>

    <div class="callout callout-blue">
      <strong>More than 500 users?</strong> Enterprise annual site licenses start at <strong>{{ site.data.paddle.enterprise.price_display }}</strong>. Email <a href="mailto:{{ site.data.paddle.enterprise.contact_email }}?subject=SpaceReplica%20Enterprise%20(501%2B%20users)">{{ site.data.paddle.enterprise.contact_email }}</a> with your Confluence site URL and total active user count for a quote and Paddle checkout. All Pro features are included; standard app limits apply unless agreed separately in writing.
    </div>

    <div class="callout callout-blue">
      <strong>Paddle is the reseller and Merchant of Record for paid purchases made through this site.</strong> Paddle.com Market Limited handles checkout, payment, invoicing, applicable sales tax/VAT and refunds. The <a href="https://www.paddle.com/legal/buyer-terms" target="_blank" rel="noopener">Paddle Buyer Terms</a> apply to your purchase. Your card statement will show a Paddle descriptor.
    </div>

    <p>After purchase, activate Pro inside SpaceReplica using the <strong>email address from your Paddle receipt</strong>. During activation and periodic license re-checks, SpaceReplica sends that email address and its own Paddle API key to Paddle's license-verification API; no Confluence content is sent. Your license covers the Confluence site where you activate it, and the app records the Paddle price ID for your selected band as part of the license state. SpaceReplica does not read your Confluence user list. Keep your Paddle receipt for renewal or support.</p>

    <h2 id="plans">Pro plans by Confluence site users</h2>
    <p>Every Pro band includes exactly the same Pro features and limits — the band only sets the annual price based on the size of your Confluence site. Choose the band that matches your site's total active user count.</p>
    <div class="pricing-table-wrap">
      <table class="pricing-table">
        <thead>
          <tr>
            <th scope="col">Plan</th>
            <th scope="col">Confluence site users</th>
            <th scope="col">Annual price (USD)</th>
          </tr>
        </thead>
        <tbody>
          {% for plan in site.data.paddle.plans %}
          <tr>
            <th scope="row">Pro {{ plan.key | remove: 'pro' }}</th>
            <td>{{ plan.label }}</td>
            <td><strong>{{ plan.price_display }}</strong></td>
          </tr>
          {% endfor %}
          <tr>
            <th scope="row">Enterprise</th>
            <td>{{ site.data.paddle.enterprise.label }}</td>
            <td><strong>{{ site.data.paddle.enterprise.price_display }}</strong> (contact us)</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>All Pro plans include up to 500 pages per copy, 2,000 copied pages per site per UTC calendar month, unlimited previews and the full feature list below. Enterprise plans include all Pro features; contact us to confirm limits and the annual quote for sites above 500 users.</p>

    <h2>How site-size pricing works</h2>
    <ul>
      <li><strong>Count your Confluence site users.</strong> The band is based on the total number of active user accounts on the Confluence Cloud site where you use SpaceReplica — including site administrators and guests with Confluence access. Do not count app/bot accounts or deactivated accounts.</li>
      <li><strong>Same features at every band.</strong> The band changes only the annual price; every Pro plan has the same limits (500 pages per copy and 2,000 copied pages per site per UTC month) and features (unlimited previews, templates, exports, report delivery, undo and more).</li>
      <li><strong>One license per Confluence site.</strong> Each Confluence site needs its own license and its own user-count band. The license is activated on the site where you use SpaceReplica.</li>
      <li><strong>Self-declared, accuracy required.</strong> SpaceReplica does not read your Confluence user list or verify your user count at checkout. You select the band and confirm it matches your site's total active users. We may ask you to confirm your user count and move to the correct band if it changes.</li>
      <li><strong>Changing bands.</strong> If your site grows or shrinks, contact <a href="mailto:adel@spacereplica.space">adel@spacereplica.space</a>. Upgrades are handled through Paddle with proration; downgrades take effect at the next renewal where applicable.</li>
      <li><strong>More than 500 users.</strong> Enterprise annual site licenses start at {{ site.data.paddle.enterprise.price_display }}; contact us for a quote and Paddle checkout.</li>
    </ul>

    <h2>Trial, preview and monthly limits</h2>
    <ul>
      <li><strong>One free trial copy per Confluence site:</strong> the trial copies up to <strong>25 pages</strong> and is available on every Confluence site, including sites with 1–10 users. It is one trial per site, not per user or per job.</li>
      <li><strong>Failed trial retry:</strong> if the trial copy fails, retry it with <strong>Retry failed</strong> in Recent jobs. Retrying does not grant another trial or extra pages.</li>
      <li><strong>Limits survive reinstall:</strong> the trial and preview counts are stored in a Confluence app property and are not reset by uninstalling/reinstalling the app or deleting the job.</li>
      <li><strong>5 free previews per site in total:</strong> starting a copy-plan preview or a template substitution preview consumes one preview. Pro includes unlimited previews.</li>
      <li><strong>Pro monthly allowance (all bands):</strong> up to <strong>2,000 copied pages per Confluence site per calendar month (UTC)</strong>, across all Pro copies on that site. The limit resets on the first day of the next month (UTC). Pages count when indexing begins; retrying the same copy does not count them again.</li>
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
      <li>Up to 500 pages per copy; every Pro band is also limited to 2,000 copied pages per site per UTC calendar month. Site-size bands change only the annual price, not these limits.</li>
      <li>One 25-page free trial per Confluence site and 5 free previews per site in total; failed trials can be retried without granting extra pages.</li>
      <li>Attachments over 25 MB are skipped and reported.</li>
      <li>Same-site copy only (Confluence Cloud); no cross-site copy or ongoing sync.</li>
      <li>See <a href="{{ '/docs/' | relative_url }}">product documentation</a> for the full limitations list.</li>
    </ul>

    <h2>Billing, renewal and refunds</h2>
    <ul>
      <li>Pro is an annual subscription for one Confluence site, billed through Paddle at the annual price for the site-size band selected at checkout. Prices are in USD; applicable taxes are calculated at checkout by Paddle.</li>
      <li>It renews annually at the same band price unless cancelled or changed before renewal.</li>
      <li>Cancel the renewal using the subscription-management link in your Paddle receipt email or contact us. To change bands, contact us before renewal; upgrades are handled through Paddle with proration, and downgrades take effect at the next renewal where applicable.</li>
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
    var selectEl = document.getElementById('plan-select');
    var priceEl = document.getElementById('plan-price');
    var bandEl = document.getElementById('plan-band');
    var selectedOption = function () {
      return selectEl && selectEl.options[selectEl.selectedIndex];
    };
    var updatePlanDisplay = function () {
      var option = selectedOption();
      if (!option) return;
      var band = option.getAttribute('data-band') || option.textContent;
      var priceAmount = option.getAttribute('data-price-amount') || '';
      var priceDisplay = option.getAttribute('data-price-display') || '';
      if (priceEl) {
        priceEl.textContent = priceAmount;
        var suffix = document.createElement('span');
        suffix.textContent = '/year per Confluence site';
        priceEl.appendChild(suffix);
      }
      if (bandEl) bandEl.textContent = band;
      if (buttonEl) buttonEl.textContent = 'Buy Pro — ' + priceDisplay;
    };
    if (selectEl) {
      selectEl.addEventListener('change', function () {
        updatePlanDisplay();
        if (statusEl) statusEl.textContent = '';
      });
      updatePlanDisplay();
    }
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
          var option = selectedOption();
          if (!option || !option.value) {
            statusEl.textContent = 'Select a Pro plan band to continue.';
            return;
          }
          var band = option.getAttribute('data-band') || 'selected band';
          var priceDisplay = option.getAttribute('data-price-display') || '';
          statusEl.textContent = 'Opening secure Paddle checkout for ' + band + ' (' + priceDisplay + ')…';
          Paddle.Checkout.open({
            items: [{ priceId: option.value, quantity: 1 }]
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
