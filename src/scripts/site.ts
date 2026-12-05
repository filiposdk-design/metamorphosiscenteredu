// Site-wide behaviour. Progressive enhancement: every page works without JavaScript.

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Header: compact state on scroll ── */
function initHeader() {
  const header = $('[data-header]');
  if (!header) return;
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 48);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ── Desktop mega menu ── */
function initMega() {
  const trigger = $<HTMLButtonElement>('[data-mega-trigger]');
  const panel = $('[data-mega]');
  if (!trigger || !panel) return;
  let closeTimer: number | undefined;
  const set = (open: boolean) => {
    trigger.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('is-open', open);
  };
  trigger.addEventListener('click', () => set(trigger.getAttribute('aria-expanded') !== 'true'));
  const header = trigger.closest('header')!;
  const openSoon = () => { window.clearTimeout(closeTimer); set(true); };
  const closeSoon = () => { closeTimer = window.setTimeout(() => set(false), 160); };
  if (window.matchMedia('(hover: hover)').matches) {
    trigger.addEventListener('mouseenter', openSoon);
    trigger.addEventListener('mouseleave', closeSoon);
    panel.addEventListener('mouseenter', openSoon);
    panel.addEventListener('mouseleave', closeSoon);
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') { set(false); trigger.focus(); }
  });
  document.addEventListener('click', (e) => { if (!header.contains(e.target as Node)) set(false); });
  panel.addEventListener('focusout', (e) => {
    if (!header.contains(e.relatedTarget as Node)) set(false);
  });
}

/* ── Mobile menu (dialog with focus trap) ── */
function initMobileMenu() {
  const menu = $('[data-menu]');
  const openBtn = $<HTMLButtonElement>('[data-menu-open]');
  const closeBtn = $<HTMLButtonElement>('[data-menu-close]');
  if (!menu || !openBtn || !closeBtn) return;
  const focusables = () => $$<HTMLElement>('a[href], button:not([disabled])', menu);
  const open = () => {
    menu.classList.add('is-open');
    openBtn.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    closeBtn.focus();
  };
  const close = () => {
    menu.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    openBtn.focus();
  };
  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  menu.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) close(); });
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    if (e.key !== 'Tab') return;
    const f = focusables();
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (m) => { if (m.matches && menu.classList.contains('is-open')) close(); });
}

/* ── Accordions ── */
function initAccordions() {
  $$<HTMLButtonElement>('[data-acc-trigger]').forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls') || '');
    if (!panel) return;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
      panel.toggleAttribute('inert', !open);
    });
  });
}

/* ── Scroll reveal ── */
function initReveal() {
  const items = $$('.reveal');
  if (!items.length) return;
  if (reduceMotion || !('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('[data-stagger]').forEach((group) => {
    $$('.reveal', group).forEach((el, i) => el.style.setProperty('--d', `${i * 60}ms`));
  });
  items.forEach((el) => io.observe(el));
}

/* ── Method timeline: gold line draws as the section scrolls ── */
function initTimeline() {
  const section = $('[data-timeline]');
  const fill = $('[data-timeline-fill]');
  if (!section || !fill) return;
  if (reduceMotion) { fill.style.setProperty('--progress', '100%'); return; }
  let ticking = false;
  const update = () => {
    const r = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.2)));
    fill.style.setProperty('--progress', `${(p * 100).toFixed(1)}%`);
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ── Sticky mobile CTA: visible once the main CTA scrolls out of view ── */
function initStickyCta() {
  const bar = $('[data-sticky-cta]');
  const anchor = $('[data-sticky-anchor]');
  if (!bar || !anchor || !('IntersectionObserver' in window)) return;
  const footer = $('footer');
  let anchorVisible = true, footerVisible = false;
  const render = () => {
    const show = !anchorVisible && !footerVisible && anchor.getBoundingClientRect().top < 0;
    bar.classList.toggle('is-visible', show);
    bar.toggleAttribute('inert', !show);
  };
  new IntersectionObserver(([e]) => { anchorVisible = e.isIntersecting; render(); }).observe(anchor);
  if (footer) new IntersectionObserver(([e]) => { footerVisible = e.isIntersecting; render(); }).observe(footer);
  bar.setAttribute('inert', '');
}

/* ── Hide dated items whose last day has passed (the site is static) ── */
function hidePast() {
  const today = new Date().toISOString().slice(0, 10);
  $$('[data-end]').forEach((el) => {
    if ((el.dataset.end || '9999') < today) el.hidden = true;
  });
  $$('[data-if-empty]').forEach((wrap) => {
    const list = $(wrap.dataset.ifEmpty!, wrap);
    const empty = $('[data-empty-state]', wrap);
    if (list && empty) empty.hidden = Array.from(list.children).some((c) => !(c as HTMLElement).hidden);
  });
}

/* ── Forms (Netlify Forms, AJAX with graceful fallback) ── */
function initForms() {
  $$<HTMLFormElement>('form[data-ajax]').forEach((form) => {
    const status = $('[data-form-status]', form.parentElement || form);
    const button = $<HTMLButtonElement>('button[type="submit"]', form);
    const msg = (key: string) => form.dataset[key] || '';

    const showStatus = (kind: 'success' | 'error', text: string) => {
      if (!status) return;
      status.hidden = false;
      status.className = `form-status is-${kind}`;
      const textEl = $('[data-form-status-text]', status);
      if (textEl) textEl.textContent = text;
      $$('[data-status-icon]', status).forEach((i) => (i.hidden = i.dataset.statusIcon !== kind));
      status.focus();
    };

    const fieldError = (input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, text: string | null) => {
      const id = `${input.id}-error`;
      let el = document.getElementById(id);
      if (text) {
        input.setAttribute('aria-invalid', 'true');
        if (!el) {
          el = document.createElement('p');
          el.id = id;
          el.className = 'field-error';
          (input.closest('.field, .checkbox') || input).insertAdjacentElement('afterend', el);
          input.setAttribute('aria-describedby', [input.getAttribute('aria-describedby'), id].filter(Boolean).join(' '));
        }
        el.textContent = text;
      } else {
        input.removeAttribute('aria-invalid');
        el?.remove();
      }
    };

    const validate = () => {
      let firstInvalid: HTMLElement | null = null;
      $$<HTMLInputElement>('input, textarea, select', form).forEach((input) => {
        if (input.type === 'hidden' || input.name === 'bot-field') return;
        let error: string | null = null;
        if (input.type === 'file' && input.files && input.files[0]) {
          const f = input.files[0];
          if (f.type !== 'application/pdf' || f.size > 5 * 1024 * 1024) error = 'Το αρχείο πρέπει να είναι PDF έως 5MB.';
        } else if (!input.checkValidity()) {
          if (input.validity.valueMissing) error = input.type === 'checkbox' ? 'Χρειαζόμαστε τη συγκατάθεσή σου για να συνεχίσουμε.' : 'Συμπλήρωσε αυτό το πεδίο.';
          else if (input.validity.typeMismatch && input.type === 'email') error = 'Αυτό το email δεν φαίνεται σωστό. Το ξαναδοκιμάζεις;';
          else error = 'Έλεγξε αυτό το πεδίο.';
        }
        fieldError(input, error);
        if (error && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) (firstInvalid as HTMLElement).focus();
      return !firstInvalid;
    };

    form.setAttribute('novalidate', '');
    form.addEventListener('input', (e) => {
      const t = e.target as HTMLInputElement;
      if (t.getAttribute('aria-invalid') === 'true' && t.checkValidity()) fieldError(t, null);
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validate()) return;
      const original = button?.innerHTML;
      if (button) { button.disabled = true; button.textContent = 'Αποστολή…'; }
      try {
        const data = new FormData(form);
        const hasFile = $$<HTMLInputElement>('input[type="file"]', form).some((i) => i.files?.length);
        const res = await fetch(form.getAttribute('action') || '/', hasFile
          ? { method: 'POST', body: data }
          : { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data as unknown as Record<string, string>).toString() });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        if (form.dataset.hideOnSuccess !== undefined) form.hidden = true;
        showStatus('success', msg('success'));
      } catch {
        showStatus('error', msg('error'));
      } finally {
        if (button && original) { button.disabled = false; button.innerHTML = original; }
      }
    });
  });
}

document.documentElement.classList.add('js');
initHeader();
initMega();
initMobileMenu();
initAccordions();
hidePast();
initReveal();
initTimeline();
initStickyCta();
initForms();
