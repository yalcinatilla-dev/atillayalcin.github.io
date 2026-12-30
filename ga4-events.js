/* ATILLA YALCIN — Unified GA4 (G-VD4G2HY46Y) & Key Event Conversion Tracker */
(function () {
  var GA_ID = 'G-VD4G2HY46Y';

  /* 1. Canonical URL hygiene: normalize /index.html -> / before GA4 config */
  try {
    if (window.location.pathname === '/index.html' && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '/' + window.location.search + window.location.hash);
    }
  } catch (e) {}

  /* 2. Queue-safe gtag shim (captures events even before gtag.js finishes loading) */
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
  }

  function normalizedPath() {
    var p = window.location.pathname || '/';
    return p === '/index.html' ? '/' : p;
  }

  function normalizedUrl() {
    return window.location.origin + normalizedPath() + window.location.search;
  }

  /* 3. Idempotent, LCP-friendly GA4 loader */
  var scriptInjected = false;
  function loadGtagScript() {
    if (scriptInjected) return;
    scriptInjected = true;
    var existing = document.querySelector('script[src*="googletagmanager.com/gtag/js"]');
    if (!existing) {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
      document.head.appendChild(s);
    }
  }

  if (!window.__ayGa4Configured) {
    window.__ayGa4Configured = true;
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, {
      page_path: normalizedPath(),
      page_location: normalizedUrl(),
      anonymize_ip: true
    });

    var triggerLoad = function () {
      loadGtagScript();
    };
    if (document.readyState === 'complete') {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(triggerLoad, { timeout: 1200 });
      } else {
        setTimeout(triggerLoad, 300);
      }
    } else {
      window.addEventListener('load', function () {
        if ('requestIdleCallback' in window) {
          window.requestIdleCallback(triggerLoad, { timeout: 1200 });
        } else {
          setTimeout(triggerLoad, 400);
        }
      }, { once: true });
    }
    ['pointerdown', 'keydown'].forEach(function (evt) {
      window.addEventListener(evt, triggerLoad, { once: true, passive: true });
    });
  }

  function sendEvent(name, params) {
    loadGtagScript();
    var payload = Object.assign({ page_path: normalizedPath() }, params || {});
    try {
      window.gtag('event', name, payload);
    } catch (e) {}
  }

  function cleanText(el) {
    return ((el && (el.getAttribute('aria-label') || el.textContent)) || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 80);
  }

  function detectLocation(el) {
    if (!el || !el.closest) return 'body';
    if (el.closest('nav, header, .nav, .top-bar, .site-topnav, .at-util-bar')) return 'header_nav';
    if (el.closest('.mobile-drawer')) return 'mobile_drawer';
    if (el.closest('footer, .site-footer')) return 'footer';
    if (el.closest('#paketler, .pricing, .tiers')) return 'pricing_packages';
    if (el.closest('#wa-simulator, .simulator, .wa-box, .wa-card')) return 'whatsapp_simulator';
    if (el.closest('#ai-uretici')) return 'ai_ready_generator';
    if (el.closest('#contact, .agent-cta')) return 'contact_section';
    if (el.closest('#hero, .hero, .about-hero')) return 'hero';
    return 'page_body';
  }

  function readOptionalVal(id) {
    var el = document.getElementById(id);
    return el && typeof el.value === 'string' ? el.value.trim().slice(0, 60) : '';
  }

  /* 4. Conversion & Engagement Event Delegation */
  document.addEventListener('click', function (ev) {
    var target = ev.target && ev.target.closest ? ev.target.closest('a, button') : null;
    if (!target) return;

    var tag = target.tagName.toLowerCase();
    var href = tag === 'a' ? (target.getAttribute('href') || '') : '';
    var id = target.id || '';
    var label = cleanText(target);
    var loc = detectLocation(target);

    /* A. Primary Key Event: generate_lead (WhatsApp / Email / Phone) */
    if (/wa\.me|api\.whatsapp\.com/i.test(href)) {
      var pkg = readOptionalVal('sim-pkg') || (target.getAttribute('data-package') || '');
      var sector = readOptionalVal('sim-sector') || readOptionalVal('sel-sector') || '';
      sendEvent('generate_lead', {
        lead_channel: 'whatsapp',
        cta_location: loc,
        cta_text: label || 'WhatsApp',
        package_tier: pkg || 'unspecified',
        sector: sector || 'unspecified',
        currency: 'TRY',
        value: 1
      });
      return;
    }

    if (/^mailto:/i.test(href)) {
      var emailTarget = href.replace(/^mailto:/i, '').split('?')[0];
      sendEvent('generate_lead', {
        lead_channel: 'email',
        contact_target: emailTarget,
        cta_location: loc,
        cta_text: label || emailTarget,
        currency: 'TRY',
        value: 1
      });
      return;
    }

    if (/^tel:/i.test(href)) {
      sendEvent('generate_lead', {
        lead_channel: 'phone',
        cta_location: loc,
        cta_text: label || 'Phone',
        currency: 'TRY',
        value: 1
      });
      return;
    }

    /* B. PDF / Brief Downloads */
    if (/\.pdf(\?|$)/i.test(href)) {
      sendEvent('file_download', {
        file_name: href.split('/').pop().split('?')[0],
        file_extension: 'pdf',
        cta_location: loc
      });
      return;
    }

    if (target.getAttribute('onclick') && target.getAttribute('onclick').indexOf('downloadBriefSpec') !== -1) {
      sendEvent('brief_download', {
        tool_name: 'signature_3d_studio',
        cta_text: label
      });
      return;
    }

    /* C. WhatsApp Copy Intent & Free AI-Ready Code Copy */
    if (id === 'copy-wa-btn' || id === 'btn-copy-wa' || id === 'btn-copy-link') {
      sendEvent('whatsapp_copy_intent', {
        copy_type: id === 'btn-copy-link' ? 'wa_deeplink' : 'wa_message',
        cta_location: loc,
        cta_text: label
      });
      return;
    }

    if (id === 'copy-gen-btn' || id === 'cp') {
      var activeTab = document.querySelector('.code-tab.active, .tab.active');
      sendEvent('tool_code_copy', {
        tool_name: 'ai_ready_generator',
        code_tab: activeTab ? (activeTab.getAttribute('data-ctab') || activeTab.getAttribute('data-t') || cleanText(activeTab)) : 'unknown'
      });
      return;
    }

    /* D. Outbound Professional Profiles */
    if (/^https?:\/\//i.test(href) && href.indexOf('atillayalcin.ai') === -1) {
      var platform = '';
      if (/linkedin\.com/i.test(href)) platform = 'linkedin';
      else if (/github\.com|github\.io/i.test(href)) platform = 'github';
      else if (/substack\.com/i.test(href)) platform = 'substack';
      else if (/producthunt\.com/i.test(href)) platform = 'producthunt';
      else if (/npmjs\.com/i.test(href)) platform = 'npm';

      if (platform) {
        sendEvent('outbound_profile_click', {
          outbound_platform: platform,
          link_url: href.slice(0, 120),
          cta_location: loc
        });
      }
      return;
    }

    /* E. Interactive Tool & Package Intent */
    if (target.classList.contains('preset-btn')) {
      sendEvent('simulator_interact', {
        tool_name: 'procurement_twin',
        preset_name: label
      });
    } else if (href === 'signature-3d.html' || href === '/signature-3d.html' || href.indexOf('web-tasarim.html#paketler') !== -1) {
      sendEvent('select_package_cta', {
        destination: href,
        cta_location: loc,
        cta_text: label
      });
    }
  }, true);

  /* F. Package Tier Selector Change on Web Tasarım */
  document.addEventListener('change', function (ev) {
    var el = ev.target;
    if (!el || !el.id) return;
    if (el.id === 'sim-pkg') {
      sendEvent('select_package', {
        package_tier: el.value,
        sector: readOptionalVal('sim-sector') || 'unspecified'
      });
    }
  });

  /* G. Scroll Depth Milestones (50% & 90%) */
  var scrollFired = {};
  function onScroll() {
    var doc = document.documentElement;
    var scrollTop = window.scrollY || doc.scrollTop || 0;
    var maxScroll = (doc.scrollHeight || 0) - window.innerHeight;
    if (maxScroll <= 200) return;
    var pct = Math.round((scrollTop / maxScroll) * 100);
    [50, 90].forEach(function (m) {
      if (pct >= m && !scrollFired[m]) {
        scrollFired[m] = true;
        sendEvent('scroll_depth', { percent_scrolled: m });
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();
