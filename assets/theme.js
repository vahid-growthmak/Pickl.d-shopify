/*
 * Pickl.d theme behaviour. Vanilla JS, no dependencies.
 *
 *   1 header      measured height, announcement rotor, menu drawer, condensed state
 *   2 cart        add, quantity changes and the drawer (Cart AJAX API + section rendering)
 *   3 buy boxes   pack and purchase type, shared by every buy box and the sticky bar
 *   4 faq         accordions (one open per page) and the questions by moment tabs
 *   5 gallery     product images
 *   6 ?for=       message match for ads and the moment tiles
 *   7 motion      first visit curtain, scroll progress, reveals
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var params = new URLSearchParams(window.location.search);

  var data = {};
  try {
    data = JSON.parse($('#pk-packs').textContent);
  } catch (e) {
    data = { packs: [], strings: {}, routes: {} };
  }

  /* ---------------------------------------------------------------- */
  /* 1. Header                                                         */
  /* ---------------------------------------------------------------- */

  function initHeader() {
    var header = $('.pk-header');
    if (!header) return;

    /* The header is fixed, so its measured height is published for the heroes to clear. */
    var publish = function () {
      var h = Math.round(header.getBoundingClientRect().height);
      if (h > 0) root.style.setProperty('--pk-header-h', h + 'px');
    };
    publish();
    if ('ResizeObserver' in window) new ResizeObserver(publish).observe(header);
    window.addEventListener('orientationchange', publish);

    var condense = function () {
      var on = window.scrollY > 80;
      if (header.getAttribute('data-condensed') !== String(on)) {
        if (on || header.hasAttribute('data-condensed')) header.setAttribute('data-condensed', String(on));
      }
    };
    if (root.getAttribute('data-motion') === 'on') {
      window.addEventListener('scroll', condense, { passive: true });
      condense();
    }

    /* Announcements rotate every 5 seconds on phones; a tap pauses them. */
    var rotor = $('.pk-announce__rotor', header);
    var messages = $$('.pk-announce__row li', header).map(function (li) { return li.textContent.trim(); });
    if (rotor && messages.length > 1) {
      var i = 0;
      var paused = false;
      var tick = function () {
        if (paused) return;
        i = (i + 1) % messages.length;
        var next = document.createElement('span');
        next.className = 'pk-announce__msg';
        next.setAttribute('aria-live', 'off');
        next.textContent = messages[i];
        rotor.replaceChildren(next);
      };
      window.setInterval(tick, 5000);
      rotor.addEventListener('click', function () {
        paused = !paused;
        rotor.setAttribute('aria-label', paused ? data.strings.resume : data.strings.pause);
        rotor.firstElementChild.setAttribute('aria-live', paused ? 'polite' : 'off');
      });
    }

    /* Mobile menu */
    var menu = $('.pk-header__menu', header);
    var drawer = $('#pk-drawer', header);
    var scrim = $('.pk-drawer__scrim', header);
    if (!menu || !drawer) return;
    var open = false;

    function setOpen(next) {
      if (next === open) return;
      open = next;
      var gutter = window.innerWidth - root.clientWidth;
      root.style.overflow = open ? 'hidden' : '';
      root.style.paddingRight = open && gutter > 0 ? gutter + 'px' : '';
      if (open) header.setAttribute('data-menu-open', 'true');
      else header.removeAttribute('data-menu-open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? data.strings.closeMenu : data.strings.openMenu);
      drawer.setAttribute('data-open', String(open));
      drawer.inert = !open;
      if (scrim) scrim.setAttribute('data-open', String(open));
      if (open) {
        var first = $('a, button', drawer);
        if (first) first.focus();
      }
    }

    menu.addEventListener('click', function () { setOpen(!open); });
    if (scrim) scrim.addEventListener('click', function () { setOpen(false); });
    drawer.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        menu.focus();
      }
    });
  }

  /* ---------------------------------------------------------------- */
  /* 2. Cart                                                           */
  /* ---------------------------------------------------------------- */

  var cart = {
    open: false,
    lastFocus: null,

    setOpen: function (next) {
      var panel = $('.pk-cart');
      var scrim = $('.pk-cart__scrim');
      if (!panel) return;
      if (next && !cart.open) cart.lastFocus = document.activeElement;
      cart.open = next;
      panel.setAttribute('data-open', String(next));
      panel.inert = !next;
      if (scrim) scrim.setAttribute('data-open', String(next));
      if (next) {
        var close = $('.pk-cart__close', panel);
        if (close) close.focus();
      } else if (cart.lastFocus && document.contains(cart.lastFocus)) {
        cart.lastFocus.focus();
      }
    },

    /* Swap in the freshly rendered drawer and update the header count. */
    apply: function (html) {
      if (!html) return;
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var next = $('[data-cart-body]', doc);
      var now = $('[data-cart-body]');
      if (next && now) {
        now.replaceChildren.apply(now, Array.prototype.slice.call(next.childNodes));
        var count = next.getAttribute('data-cart-count') || '0';
        now.setAttribute('data-cart-count', count);
        $$('[data-cart-total-count]').forEach(function (el) { el.textContent = count; });
        $$('[data-cart-open]').forEach(function (el) {
          if (data.strings.cartLabel) el.setAttribute('aria-label', data.strings.cartLabel.replace('[count]', count));
        });
      }
    },

    send: function (url, body) {
      body.sections = ['cart-drawer'];
      body.sections_url = window.location.pathname;
      return fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body)
      }).then(function (res) {
        return res.json().then(function (json) {
          if (!res.ok || json.status === 422 || json.errors) throw new Error(json.description || json.errors || json.message || '');
          return json;
        });
      });
    },

    add: function (item) {
      return cart.send(data.routes.add + '.js', { items: [item] }).then(function (json) {
        cart.apply(json.sections && json.sections['cart-drawer']);
        cart.setOpen(true);
      });
    },

    change: function (line, quantity) {
      return cart.send(data.routes.change + '.js', { line: line, quantity: quantity }).then(function (json) {
        cart.apply(json.sections && json.sections['cart-drawer']);
      });
    }
  };

  function busy(button, promise, onError) {
    button.setAttribute('aria-busy', 'true');
    promise
      .catch(function (err) { onError((err && err.message) || data.strings.error); })
      .finally(function () { button.removeAttribute('aria-busy'); });
  }

  function cartError(message) {
    var el = $('[data-cart-error]');
    if (!el) return;
    el.textContent = message || data.strings.error;
    el.hidden = false;
    cart.setOpen(true);
  }

  function initCart() {
    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-cart-open]');
      if (opener) {
        e.preventDefault();
        cart.setOpen(true);
        return;
      }
      if (e.target.closest('[data-cart-close]')) {
        cart.setOpen(false);
        return;
      }
      var qty = e.target.closest('[data-cart-qty]');
      if (qty) {
        busy(qty, cart.change(Number(qty.getAttribute('data-line')), Number(qty.getAttribute('data-cart-qty'))), cartError);
        return;
      }
      var add = e.target.closest('[data-pk-add]');
      if (add && add.getAttribute('aria-busy') !== 'true') {
        var item = { id: Number(add.getAttribute('data-pk-add')), quantity: 1 };
        busy(add, cart.add(item), cartError);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && cart.open) cart.setOpen(false);
    });
  }

  /* ---------------------------------------------------------------- */
  /* 3. Buy boxes and sticky bar                                       */
  /* ---------------------------------------------------------------- */

  function initBuyBoxes() {
    var boxes = $$('[data-pk-buybox]');
    var packs = data.packs || [];
    var state = { pack: null, mode: 'once' };

    var byId = function (id) { return packs.find(function (p) { return String(p.id) === String(id); }); };
    var byShots = function (n) {
      return packs.find(function (p) { return String(p.shots) === String(n) && p.available; });
    };
    var label = function (p) { return p.available ? (state.mode === 'subscribe' ? p.subscribe : p.once) : data.strings.soldOut; };

    /* A ?pack= deep link (ads, other pages) wins over the page's own pack. */
    var initial = byShots(params.get('pack'));
    if (!initial && boxes.length) initial = byId($('[data-pk-variant]', boxes[0]).value);
    if (!initial) initial = byShots(data.defaultPack) || packs[0];
    state.pack = initial || null;
    if (boxes.length && data.plan && $('[data-pk-preset-mode="subscribe"]', boxes[0])) state.mode = 'subscribe';

    /* The subscription is offered only on some packs (14 and 28 shots). */
    function fitPackToMode() {
      if (state.mode !== 'subscribe' || !state.pack || state.pack.sub !== false) return;
      state.pack = packs.find(function (p) { return p.sub !== false && p.available && String(p.shots) === String(data.defaultPack); })
        || packs.find(function (p) { return p.sub !== false && p.available; })
        || state.pack;
    }
    fitPackToMode();

    var bar = $('[data-pk-sticky]');
    var wa = $('[data-pk-wa]');

    function paint() {
      boxes.forEach(function (box) {
        var known = state.pack && $('[data-variant-id="' + state.pack.id + '"]', box);
        if (known) {
          $('[data-pk-variant]', box).value = state.pack.id;
          $$('.pk-pack', box).forEach(function (card) {
            card.setAttribute('aria-checked', String(card === known));
            var p = byId(card.getAttribute('data-variant-id'));
            if (p) card.disabled = !p.available || (state.mode === 'subscribe' && p.sub === false);
          });
          var subLabel = $('[data-pk-main-add]', box).getAttribute('data-pk-sub-label');
          $('[data-pk-add-label]', box).textContent = (subLabel && state.mode === 'subscribe' && state.pack.available)
            ? subLabel.replace('[count]', state.pack.shots)
            : label(state.pack);
          $('[data-pk-main-add]', box).disabled = !state.pack.available;
        }
        var plan = $('[data-pk-plan]', box);
        if (plan) plan.value = state.mode === 'subscribe' ? plan.getAttribute('data-pk-plan-id') : '';
        $$('[data-pk-mode]', box).forEach(function (b) {
          b.setAttribute('aria-checked', String(b.getAttribute('data-pk-mode') === state.mode));
        });
        var sub = $('[data-pk-subline]', box);
        if (sub) sub.hidden = state.mode !== 'subscribe';
        box.setAttribute('data-mode', state.mode);
      });
      if (bar && state.pack) {
        var subscribing = state.mode === 'subscribe' && data.plan;
        $('[data-pk-sticky-l1]', bar).textContent = subscribing ? state.pack.line1Sub : state.pack.line1;
        $('[data-pk-sticky-l2]', bar).textContent = subscribing ? state.pack.line2Sub : state.pack.line2;
        $('[data-pk-sticky-add]', bar).disabled = !state.pack.available;
      }
    }

    function item() {
      var it = { id: Number(state.pack.id), quantity: 1 };
      if (state.mode === 'subscribe' && data.plan) it.selling_plan = data.plan;
      return it;
    }

    boxes.forEach(function (box) {
      box.addEventListener('click', function (e) {
        var card = e.target.closest('.pk-pack');
        if (card && !card.disabled) {
          var picked = byId(card.getAttribute('data-variant-id'));
          if (picked) state.pack = picked;
          paint();
          return;
        }
        var mode = e.target.closest('[data-pk-mode]');
        if (mode) {
          state.mode = mode.getAttribute('data-pk-mode');
          fitPackToMode();
          paint();
        }
      });

      box.addEventListener('submit', function (e) {
        if (!state.pack) return;
        e.preventDefault();
        var err = $('[data-pk-error]', box);
        if (err) err.hidden = true;
        busy($('[data-pk-main-add]', box), cart.add(item()), function (message) {
          if (err) {
            err.textContent = message;
            err.hidden = false;
          }
        });
      });
    });

    /* The sticky bar shows once the main Add to cart button has scrolled out of view.
       On pages with no buy box that ask for the bar (data-pk-sticky-free), the first
       section stands in for the button. */
    var main = $('[data-pk-main-add]');
    if (!main && bar && bar.hasAttribute('data-pk-sticky-free')) main = $('#content > .shopify-section');
    if (bar && main && state.pack && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var e = entries[entries.length - 1];
        var show = !(e.isIntersecting || e.boundingClientRect.top > 0);
        bar.setAttribute('data-show', String(show));
        bar.setAttribute('aria-hidden', String(!show));
        bar.inert = !show;
        if (wa) wa.setAttribute('data-lift', String(show));
      }).observe(main);
      $('[data-pk-sticky-add]', bar).addEventListener('click', function (e) {
        busy(e.currentTarget, cart.add(item()), cartError);
      });
    }

    paint();
  }

  /* ---------------------------------------------------------------- */
  /* 4. FAQ                                                            */
  /* ---------------------------------------------------------------- */

  function setFaq(el, open) {
    el.setAttribute('data-open', String(open));
    var btn = $('.pk-faqitem__btn', el);
    var panel = $('.pk-faqitem__panel', el);
    btn.setAttribute('aria-expanded', String(open));
    panel.setAttribute('data-open', String(open));
    panel.setAttribute('aria-hidden', String(!open));
  }

  function initFaq() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.pk-faqitem__btn');
      if (!btn) return;
      var el = btn.closest('.pk-faqitem');
      var open = el.getAttribute('data-open') !== 'true';
      var tab = btn.closest('[role="tabpanel"]');
      var scope = tab || btn.closest('[data-faq-scope]') || document;
      $$('.pk-faqitem', scope).forEach(function (other) {
        var sameScope = tab ? true : !other.closest('[role="tabpanel"]');
        if (other !== el && sameScope) setFaq(other, false);
      });
      setFaq(el, open);
    });

    $$('.pk-ftabs').forEach(function (group) {
      var tabs = $$('[role="tab"]', group);
      var select = function (tab, focus) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        });
        if (focus) tab.focus();
      };
      tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () { select(tab); });
        tab.addEventListener('keydown', function (e) {
          var next = -1;
          if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
          else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = tabs.length - 1;
          if (next < 0) return;
          e.preventDefault();
          select(tabs[next], true);
        });
      });
      var wanted = tabs.find(function (t) { return t.getAttribute('data-tab') === params.get('for'); });
      if (wanted) select(wanted);
    });
  }

  /* ---------------------------------------------------------------- */
  /* 5. Product gallery                                                */
  /* ---------------------------------------------------------------- */

  function initGallery() {
    $$('.pk-gallery').forEach(function (gallery) {
      var track = $('.pk-gallery__track', gallery);
      var slides = track.children.length;
      var buttons = $$('[data-gallery-to]', gallery);
      var prev = $('.pk-gallery__arrow--prev', gallery);
      var next = $('.pk-gallery__arrow--next', gallery);
      var index = 0;

      function paint() {
        buttons.forEach(function (b) {
          b.setAttribute('aria-current', String(Number(b.getAttribute('data-gallery-to')) === index));
        });
        if (prev) prev.disabled = index === 0;
        if (next) next.disabled = index === slides - 1;
      }
      function goTo(i) {
        var to = Math.min(Math.max(i, 0), slides - 1);
        track.scrollTo({ left: to * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
      }

      var frame = 0;
      track.addEventListener('scroll', function () {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(function () {
          var i = Math.min(Math.max(Math.round(track.scrollLeft / track.clientWidth), 0), slides - 1);
          if (i !== index) {
            index = i;
            paint();
          }
        });
      }, { passive: true });
      buttons.forEach(function (b) {
        b.addEventListener('click', function () { goTo(Number(b.getAttribute('data-gallery-to'))); });
      });
      if (prev) prev.addEventListener('click', function () { goTo(index - 1); });
      if (next) next.addEventListener('click', function () { goTo(index + 1); });
      paint();
    });
  }

  /* ---------------------------------------------------------------- */
  /* 6. ?for= message match                                            */
  /* ---------------------------------------------------------------- */

  function initFor() {
    var value = params.get('for');
    if (['cramp', 'gym', 'match', 'hangover'].indexOf(value) === -1) return;
    $$('[data-for-scope]').forEach(function (el) { el.setAttribute('data-for', value); });
  }

  /* ---------------------------------------------------------------- */
  /* 7. Motion                                                         */
  /* ---------------------------------------------------------------- */

  var EASE = 'cubic-bezier(0.215, 0.61, 0.355, 1)';

  function initMotion() {
    var loader = $('.pk-loader');
    if (root.getAttribute('data-motion') !== 'on') return;

    if (loader && !root.hasAttribute('data-seen')) {
      try { sessionStorage.setItem('pk-seen', '1'); } catch (e) { /* storage blocked */ }
      var mark = $('.pk-loader__mark', loader);
      var rule = $('.pk-loader__rule i', loader);
      mark.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: EASE, fill: 'forwards' });
      rule.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 500, delay: 250, easing: 'ease-in-out', fill: 'forwards' });
      loader.animate([{ transform: 'none' }, { transform: 'translateY(-100%)' }], { duration: 700, delay: 800, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' })
        .finished.then(function () { loader.style.display = 'none'; });
    }

    var bar = $('.pk-progress i');
    if (bar) {
      var progress = function () {
        var max = root.scrollHeight - window.innerHeight;
        bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ')';
      };
      window.addEventListener('scroll', progress, { passive: true });
      window.addEventListener('resize', progress);
      progress();
    }

    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;

    /* Groups rise into view one child after another, once. */
    var groups = [
      ['.pk-head', 30, 750, 80],
      ['.pk-packs', 26, 600, 70, '.pk-pack'],
      ['.pk-faq', 26, 600, 70],
      ['.pk-journey', 28, 700, 140]
    ];
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        var g = entry.target.pkReveal;
        g.kids.forEach(function (kid, i) {
          kid.style.opacity = '';
          kid.animate(
            [{ opacity: 0, transform: 'translateY(' + g.y + 'px)' }, { opacity: 1, transform: 'none' }],
            { duration: g.duration, delay: i * g.stagger, easing: EASE, fill: 'backwards' }
          );
        });
      });
    }, { rootMargin: '0px 0px -13% 0px' });

    groups.forEach(function (def) {
      $$(def[0]).forEach(function (el) {
        var kids = def[4] ? $$(def[4], el) : Array.prototype.slice.call(el.children);
        if (!kids.length) return;
        el.pkReveal = { kids: kids, y: def[1], duration: def[2], stagger: def[3] };
        kids.forEach(function (kid) { kid.style.opacity = '0'; });
        io.observe(el);
      });
    });
  }

  /* Customer address forms: state options for the chosen country. */
  function initAddresses() {
    $$('[data-pk-country]').forEach(function (country) {
      var province = document.getElementById(country.getAttribute('data-pk-country'));
      var wanted = country.getAttribute('data-default');
      if (wanted) country.value = wanted;
      var fill = function () {
        var option = country.options[country.selectedIndex];
        var list = [];
        try { list = JSON.parse(option.getAttribute('data-provinces') || '[]'); } catch (e) { /* no states */ }
        province.replaceChildren.apply(province, list.map(function (p) { return new Option(p[1], p[0]); }));
        if (province.getAttribute('data-default')) province.value = province.getAttribute('data-default');
        province.closest('.pk-field').hidden = list.length === 0;
      };
      country.addEventListener('change', fill);
      fill();
    });
  }

  /* Hero photo carousel: cross-fades every 5 s, pauses on hover, focus or the
     pause button, never runs on its own for reduced motion, swipes on touch. */
  function initCarousels(root) {
    $$('[data-pk-carousel]', root).forEach(function (el) {
      var slides = $$('[data-pk-slide]', el);
      var dots = $$('[data-pk-dot]', el);
      var pause = $('[data-pk-carousel-pause]', el);
      if (slides.length < 2 || el.pkCarousel) return;
      var index = 0;
      var timer = null;
      var paused = reduce;
      var held = false;
      /* Slide text lives beside the photos, in the same hero. */
      var hero = el.closest('.pk-mhero');
      var msgWrap = hero ? $('.pk-mhero__msgs', hero) : null;
      var msgs = msgWrap ? $$('[data-pk-msg]', msgWrap) : [];

      var show = function (n) {
        index = (n + slides.length) % slides.length;
        if (msgs.length) {
          var key = slides[index].getAttribute('data-pk-msg-key') || 'default';
          msgs.forEach(function (msg) {
            var on = msg.getAttribute('data-pk-msg') === key;
            msg.classList.toggle('is-active', on);
            msg.setAttribute('aria-hidden', on ? 'false' : 'true');
            if (on) msg.removeAttribute('inert');
            else msg.setAttribute('inert', '');
          });
        }
        slides.forEach(function (slide, k) {
          slide.classList.toggle('is-active', k === index);
          slide.setAttribute('aria-hidden', k === index ? 'false' : 'true');
        });
        dots.forEach(function (dot, k) {
          if (k === index) dot.setAttribute('aria-current', 'true');
          else dot.removeAttribute('aria-current');
        });
      };
      var stop = function () { clearInterval(timer); timer = null; };
      var start = function () {
        stop();
        if (!paused && !held && !document.hidden) timer = setInterval(function () { show(index + 1); }, 5000);
      };
      var setPaused = function (next) {
        paused = next;
        if (pause) {
          pause.classList.toggle('is-paused', paused);
          pause.setAttribute('aria-label', paused ? 'Play photos' : 'Pause photos');
        }
        start();
      };

      dots.forEach(function (dot) {
        dot.addEventListener('click', function () { show(Number(dot.getAttribute('data-pk-dot'))); start(); });
      });
      if (pause) pause.addEventListener('click', function () { setPaused(!paused); });
      el.addEventListener('mouseenter', function () { held = true; stop(); });
      el.addEventListener('mouseleave', function () { held = false; start(); });
      el.addEventListener('focusin', function () { held = true; stop(); });
      el.addEventListener('focusout', function (e) { if (!el.contains(e.relatedTarget)) { held = false; start(); } });
      /* Hold the slide while someone reads or tabs through its text. */
      if (msgWrap) {
        msgWrap.addEventListener('mouseenter', function () { held = true; stop(); });
        msgWrap.addEventListener('mouseleave', function () { held = false; start(); });
        msgWrap.addEventListener('focusin', function () { held = true; stop(); });
        msgWrap.addEventListener('focusout', function (e) { if (!msgWrap.contains(e.relatedTarget)) { held = false; start(); } });
      }
      document.addEventListener('visibilitychange', start);

      var frame = $('.pk-mhero__frame', el);
      var x0 = null;
      frame.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') x0 = e.clientX; });
      frame.addEventListener('pointerup', function (e) {
        if (x0 === null) return;
        var dx = e.clientX - x0;
        x0 = null;
        if (Math.abs(dx) > 40) { show(index + (dx < 0 ? 1 : -1)); start(); }
      });
      frame.addEventListener('pointercancel', function () { x0 = null; });

      el.pkCarousel = { show: function (slide) { var k = slides.indexOf(slide); if (k > -1) { show(k); setPaused(true); } } };
      setPaused(paused);
    });
  }

  initHeader();
  initCart();
  initCarousels();
  initBuyBoxes();
  initFaq();
  initGallery();
  initFor();
  initMotion();
  initAddresses();

  /* Theme editor: a re-rendered section needs its behaviour again. */
  if (window.Shopify && window.Shopify.designMode) {
    document.addEventListener('shopify:section:load', function (e) {
      if ($('[data-pk-buybox]', e.target)) initBuyBoxes();
      if ($('.pk-gallery', e.target)) initGallery();
      initCarousels(e.target);
    });
    /* Selecting a photo slide in the editor brings it into view and holds it. */
    document.addEventListener('shopify:block:select', function (e) {
      var carousel = e.target.closest && e.target.closest('[data-pk-carousel]');
      if (carousel && carousel.pkCarousel) carousel.pkCarousel.show(e.target);
    });
  }
})();
