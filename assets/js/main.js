/**
 * EXPOMAKERS — site interactions
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var header = document.querySelector('[data-header]');
  var toggle = document.querySelector('[data-nav-toggle]');
  var panel = document.querySelector('[data-nav-panel]');
  var mq = window.matchMedia('(max-width: 960px)');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);

    try {
      localStorage.setItem('expomakers-theme', theme);
    } catch (e) {
      /* ignore */
    }

    syncThemeChips();
  }

  function syncThemeChips() {
    var current = getTheme();

    document.querySelectorAll('[data-theme-set]').forEach(function (btn) {
      var on = btn.getAttribute('data-theme-set') === current;

      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  document.querySelectorAll('[data-theme-switch]').forEach(function (wrap) {
    wrap.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-theme-set]');

      if (!btn) return;

      setTheme(btn.getAttribute('data-theme-set'));
    });
  });

  syncThemeChips();

  var utility = document.querySelector('[data-utility]');
  var utilityBtn = document.querySelector('[data-utility-trigger]');
  var utilityPanel = document.querySelector('[data-utility-panel]');

  function setUtilityOpen(open) {
    if (!utility || !utilityBtn || !utilityPanel) return;

    utility.classList.toggle('is-open', open);
    utilityBtn.setAttribute('aria-expanded', open ? 'true' : 'false');

    if (open) {
      utilityPanel.removeAttribute('hidden');
    } else {
      utilityPanel.setAttribute('hidden', '');
    }
  }

  if (utilityBtn && utilityPanel) {
    utilityBtn.addEventListener('click', function (event) {
      event.stopPropagation();

      setUtilityOpen(!utility.classList.contains('is-open'));
    });

    document.addEventListener('click', function (event) {
      if (utility && !utility.contains(event.target)) {
        setUtilityOpen(false);
      }
    });
  }

  function setNavOpen(open) {
    if (!toggle || !panel) return;

    body.classList.toggle('nav-open', open);

    toggle.setAttribute(
      'aria-expanded',
      open ? 'true' : 'false'
    );

    toggle.setAttribute(
      'aria-label',
      open
        ? (toggle.getAttribute('data-label-close') || 'Close menu')
        : (toggle.getAttribute('data-label-open') || 'Open menu')
    );

    if (open) {
      /*
       * Always open the mobile menu at the top.
       * This prevents reopening it halfway down the menu.
       */
      panel.scrollTop = 0;

      /*
       * Close the 3-dot utility panel when the main
       * mobile navigation opens.
       */
      setUtilityOpen(false);

      var first = panel.querySelector('a, button');

      if (first) {
        first.focus({
          preventScroll: true
        });
      }
    }
  }

  if (toggle && panel) {
    toggle.addEventListener('click', function () {
      setNavOpen(!body.classList.contains('nav-open'));
    });

    panel.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (mq.matches) {
          setNavOpen(false);
        }
      });
    });

    mq.addEventListener('change', function (event) {
      if (!event.matches) {
        setNavOpen(false);
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;

    if (utility && utility.classList.contains('is-open')) {
      setUtilityOpen(false);

      if (utilityBtn) {
        utilityBtn.focus();
      }

      return;
    }

    if (body.classList.contains('nav-open')) {
      setNavOpen(false);

      if (toggle) {
        toggle.focus();
      }
    }
  });

  var alertEl = document.querySelector('[data-form-alert]');

  if (alertEl) {
    alertEl.focus();
  }

  var form = document.querySelector('[data-contact-form]');

  if (form) {
    form.addEventListener('submit', function (event) {
      var name = form.querySelector('#name');
      var email = form.querySelector('#email');
      var message = form.querySelector('#message');
      var privacy = form.querySelector('[name="privacy"]');

      var invalid = false;

      [name, email, message].forEach(function (field) {
        if (!field) return;

        var ok =
          field.value.trim() !== '' &&
          (
            field.type !== 'email' ||
            field.checkValidity()
          );

        field.classList.toggle('is-invalid', !ok);

        if (!ok) {
          invalid = true;
        }
      });

      if (privacy && !privacy.checked) {
        invalid = true;
        privacy.classList.add('is-invalid');
      }

      if (invalid) {
        event.preventDefault();

        var firstBad = form.querySelector('.is-invalid');

        if (firstBad && firstBad.focus) {
          firstBad.focus();
        }
      }
    });
  }

  if (header) {
    var onScroll = function () {
      header.classList.toggle(
        'is-scrolled',
        window.scrollY > 12
      );
    };

    onScroll();

    window.addEventListener(
      'scroll',
      onScroll,
      {
        passive: true
      }
    );
  }

  var filterBar = document.querySelector('[data-exp-filters]');
  var expGrid = document.querySelector('[data-exp-grid]');

  if (filterBar && expGrid) {
    filterBar.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-filter]');

      if (!btn) return;

      var filter = btn.getAttribute('data-filter');

      filterBar
        .querySelectorAll('[data-filter]')
        .forEach(function (el) {
          var active = el === btn;

          el.classList.toggle('is-active', active);

          el.setAttribute(
            'aria-pressed',
            active ? 'true' : 'false'
          );
        });

      expGrid
        .querySelectorAll('[data-category]')
        .forEach(function (card) {
          var show =
            filter === 'all' ||
            card.getAttribute('data-category') === filter;

          card.hidden = !show;
        });
    });
  }

  if (
    !reduceMotion &&
    'IntersectionObserver' in window
  ) {
    var revealEls =
      document.querySelectorAll('[data-reveal]');

    if (revealEls.length) {
      var io =
        new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                io.unobserve(entry.target);
              }
            });
          },
          {
            threshold: 0.12,
            rootMargin: '0px 0px -8% 0px'
          }
        );

      revealEls.forEach(function (el, i) {
        el.style.transitionDelay =
          Math.min(i % 6, 5) * 70 + 'ms';

        io.observe(el);
      });
    }
  } else {
    document
      .querySelectorAll('[data-reveal]')
      .forEach(function (el) {
        el.classList.add('is-visible');
      });
  }
})();