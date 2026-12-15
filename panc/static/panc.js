// PANC project page: example-set switch (teaser), dataset tabs, BibTeX copy, back-to-top.
(function () {
  'use strict';

  // ---------------------------------------------------------------- teaser: same image, different examples
  var VERDICT = {
    none: '<span class="c-base">Unsupervised:</span> whatever is salient',
    dog: '<span class="c-panc">PANC:</span> the dog',
    person: '<span class="c-panc">PANC:</span> the people'
  };
  var stage = document.getElementById('stage');
  if (stage) {
    var buttons = stage.querySelectorAll('.choices button');
    var setState = function (state) {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.state === state)); });
      stage.querySelectorAll('[data-for]').forEach(function (el) {
        el.classList.toggle('on', el.dataset.for === state);
      });
      var mk = document.getElementById('mask-frame');
      if (mk) mk.classList.toggle('is-panc', state !== 'none');
      var vd = document.getElementById('verdict');
      if (vd) vd.innerHTML = VERDICT[state];
    };
    // cycle through the three example sets until the visitor picks one (not with reduced motion)
    var order = ['dog', 'person', 'none'];
    var timer = null;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!still) {
      var i = 0;
      timer = setInterval(function () { i = (i + 1) % order.length; setState(order[i]); }, 3200);
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        if (timer) { clearInterval(timer); timer = null; }
        setState(b.dataset.state);
      });
    });
    setState('dog');
  }

  // ---------------------------------------------------------------- dataset tabs
  var tablist = document.querySelector('[role="tablist"]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t, false); });
      t.addEventListener('keydown', function (e) {
        var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
        if (j === null) return;
        e.preventDefault();
        select(tabs[(j + tabs.length) % tabs.length], true);
      });
    });
  }

  // ---------------------------------------------------------------- BibTeX copy
  var copyBtn = document.getElementById('copy-bibtex');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = document.getElementById('bibtex-code').textContent;
      var label = copyBtn.querySelector('span');
      var done = function () {
        copyBtn.classList.add('done');
        label.textContent = 'Copied';
        setTimeout(function () { copyBtn.classList.remove('done'); label.textContent = 'Copy'; }, 1800);
      };
      var fallback = function () {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { if (document.execCommand('copy')) done(); } catch (e) { /* ignore */ }
        document.body.removeChild(ta);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });
  }

  // ---------------------------------------------------------------- back to top
  var top = document.getElementById('to-top');
  if (top) {
    var onScroll = function () { top.classList.toggle('show', window.scrollY > 700); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    top.addEventListener('click', function () { window.scrollTo({ top: 0 }); });
  }
})();
