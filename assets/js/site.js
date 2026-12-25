(function () {
  'use strict';

  // Header elevation on scroll
  var header = document.getElementById('site-header');
  if (header) {
    var updateHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  // Mobile navigation
  var toggle = document.querySelector('.mobile-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (event) {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // "On this page" table of contents for the docs page
  var docsContainer = document.querySelector('.docs-container');
  var article = docsContainer && docsContainer.querySelector('.page-content');
  if (docsContainer && article) {
    var headings = Array.prototype.slice.call(article.querySelectorAll('h2'))
      .filter(function (h) { return h.textContent && h.textContent.trim(); });

    if (headings.length >= 3) {
      var toc = document.createElement('nav');
      toc.className = 'docs-toc';
      toc.setAttribute('aria-label', 'On this page');

      var tocTitle = document.createElement('h2');
      tocTitle.textContent = 'On this page';
      toc.appendChild(tocTitle);

      var list = document.createElement('ul');
      headings.forEach(function (heading, index) {
        if (!heading.id) {
          heading.id = 'section-' + (index + 1);
        }
        var item = document.createElement('li');
        var link = document.createElement('a');
        link.href = '#' + heading.id;
        link.textContent = heading.textContent.replace(/^\s*\d+(?:\.\d+)?[.)]?\s*/, '').trim() || heading.textContent.trim();
        item.appendChild(link);
        list.appendChild(item);
      });

      toc.appendChild(list);
      docsContainer.insertBefore(toc, article);
      docsContainer.classList.add('has-toc');
    }
  }
})();
