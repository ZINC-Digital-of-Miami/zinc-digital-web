// page.ts — blog filters (layer + topic) and the three-step inquiry form.
import {trackRfp,trackContent} from '../lib/rfp-tracking';
import {trackLead} from '../lib/analytics';
export function initBlog() {
  const root = document.querySelector<HTMLElement>('[data-blog]');
  if (!root) return;
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-blog-list] > [data-layer]'));
  const count = root.querySelector<HTMLElement>('[data-result-count]')!;
  const empty = root.querySelector<HTMLElement>('[data-empty]')!;
  const layerSelect = root.querySelector<HTMLSelectElement>('[data-layer-select]')!;
  const topicSelect = root.querySelector<HTMLSelectElement>('[data-topic-select]')!;
  let layer = 'All', topic = 'All';
  const apply = () => {
    let n = 0;
    cards.forEach((c) => { const show = (layer === 'All' || c.dataset.layer === layer) && (topic === 'All' || (c.dataset.topics || '').split(' ').includes(topic)); c.hidden = !show; if (show) n++; });
    count.textContent = n + ' article' + (n === 1 ? '' : 's');
    empty.hidden = n > 0;
    layerSelect.value = layer;
    topicSelect.value = topic;
    root.querySelectorAll<HTMLButtonElement>('[data-clear-filter]').forEach(button => { button.disabled = layer === 'All' && topic === 'All'; });
    root.querySelector('[data-blog-list]')?.classList.add('in');
  };
  root.addEventListener('change', (event) => {
    if (event.target !== layerSelect && event.target !== topicSelect) return;
    layer = layerSelect.value;
    topic = topicSelect.value;
    apply();
    trackContent('blog_filter_change',{service_slug:topic==='All'?undefined:topic,content_layer:layer},window.gtag,window.clarity);
  });
  root.addEventListener('click', (event) => {
    if (!(event.target as Element).closest('[data-clear-filter]')) return;
    layer = 'All'; topic = 'All'; apply();
    trackContent('blog_filter_reset',{},window.gtag,window.clarity);
  });
  const want = new URLSearchParams(location.search).get('layer');
  if (want && ['Build', 'Demand', 'Intelligence'].includes(want)) { layer = want; apply(); }
}

export function initForm(form = document.querySelector<HTMLFormElement>('[data-inquiry-form]')) {
  if (!form || form.closest('dialog:not([open])')) return;
  // First consent can arrive after the form opens. Count only a current view,
  // once per form. A drawer closed before consent can still be reopened.
  const reportView = () => {
    if (form.dataset.viewed || form.closest('dialog:not([open])') || (!window.gtag && !window.clarity)) return;
    form.dataset.viewed = 'true';
    trackRfp('rfp_form_view', {service_slug: form.dataset.serviceSlug}, window.gtag, window.clarity);
  };
  if (form.dataset.initialized) { reportView(); return; }
  form.dataset.initialized = 'true';
  const steps = Array.from(form.querySelectorAll<HTMLFieldSetElement>('[data-step]'));
  const bars = Array.from(form.querySelectorAll<HTMLElement>('[data-step-bar]'));
  const next = form.querySelector<HTMLButtonElement>('[data-next]')!;
  const back = form.querySelector<HTMLButtonElement>('[data-back]')!;
  const label = form.querySelector<HTMLElement>('[data-step-label]')!;
  const error = form.querySelector<HTMLElement>('[data-form-error]')!;
  const names: Record<string,string> = { name: 'Name', company: 'Company', email: 'Work email', website: 'Website URL', budget: 'Monthly budget', timeline: 'Timeline', message: 'Message' };
  const clearFieldError = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    field.removeAttribute('aria-invalid');
    const id = field.id + '-error';
    const described = (field.getAttribute('aria-describedby') || '').split(' ').filter((x) => x && x !== id);
    if (described.length) field.setAttribute('aria-describedby', described.join(' ')); else field.removeAttribute('aria-describedby');
    form.querySelector('#' + CSS.escape(id))?.remove();
  };
  const showFieldError = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    clearFieldError(field);
    const help = document.createElement('span'); help.id = field.id + '-error'; help.className = 'p-err';
    help.setAttribute('aria-hidden', 'true'); // Read through describedby, without changing the wrapped label's name.
    help.style.cssText = 'display:block;margin:0;text-transform:none';
    help.textContent = field.validity.valueMissing ? (names[field.name] || 'This field') + ' is required.' : field.type === 'email' ? 'Enter a valid work email address.' : field.type === 'url' ? 'Enter the full website URL, starting with https://.' : 'Check this value and try again.';
    field.closest('label')?.append(help); field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', [field.getAttribute('aria-describedby'), help.id].filter(Boolean).join(' '));
  };
  const track = (event: Parameters<typeof trackRfp>[0], error_type?: string) => trackRfp(event, {error_type,service_slug:form.dataset.serviceSlug}, window.gtag, window.clarity);
  let started = false;
  const start = () => { if (!started) { started = true; track('rfp_form_start'); } };
  const seenSteps = new Set<number>();
  let step = 0;
  // Progressive enhancement: server markup is the one-page no-JS form; JS turns it into three steps.
  form.querySelectorAll<HTMLElement>('[data-js-only],[data-js-ctrls]').forEach((el) => { el.hidden = false; });
  form.querySelectorAll<HTMLElement>('[data-nojs-note],[data-nojs-submit]').forEach((el) => { el.hidden = true; });
  const pre = new URLSearchParams(location.search).getAll('service');
  const preselected = pre.length === 1 && Array.from(form.querySelectorAll<HTMLInputElement>('[data-service]')).some(f=>f.value===pre[0]) ? pre[0] : undefined;
  if (preselected && !form.closest('dialog')) { form.dataset.serviceSlug=preselected; form.querySelectorAll<HTMLInputElement>('[data-service]').forEach(f=>{f.checked=f.value===preselected;}); }
  const source = form.querySelector<HTMLInputElement>('[name=source_path]');
  if(source?.value==='/contact/')try{const ref=new URL(document.referrer);if(ref.origin===location.origin&&/^\/blog\/[a-z0-9-]+\/$/.test(ref.pathname))source.value=ref.pathname;}catch{}
  reportView();
  window.addEventListener('zinc:consent', reportView, {once:true});
  const show = (focus = false) => {
    if (!seenSteps.has(step)) { seenSteps.add(step); if (step === 1) track('rfp_scope_view'); if (step === 2) track('rfp_context_view'); }
    steps.forEach((el, i) => { el.hidden = i !== step; });
    bars.forEach((b, i) => b.classList.toggle('on', i <= step));
    back.hidden = step === 0;
    next.textContent = step === 2 ? 'Request a proposal' : 'Continue';
    label.textContent = 'Step ' + (step + 1) + ' of 3';
    if (focus) error.textContent = ''; // keep a server-rendered error (/contact/send/) on first paint
    if (focus) steps[step].querySelector<HTMLElement>('input,select,textarea')?.focus();
  };
  const advance = () => {
    if (next.disabled) return;
    start();
    const fields = Array.from(steps[step].querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input:not([type=checkbox]),select,textarea'));
    const bad = fields.find((f) => !f.checkValidity());
    fields.forEach(clearFieldError);
    if (bad) { showFieldError(bad); error.textContent = 'Check the highlighted field to continue.'; bad.focus({ preventScroll: true }); bad.scrollIntoView({ block: 'center' }); return; }
    if (step === 1 && !form.querySelector<HTMLInputElement>('[data-service]:checked')) {
      error.textContent = 'Choose at least one service to continue.';
      form.querySelectorAll<HTMLInputElement>('[data-service]').forEach((f) => { f.setAttribute('aria-invalid','true'); f.setAttribute('aria-describedby',error.id); });
      form.querySelector<HTMLInputElement>('[data-service]')?.focus(); return;
    }
    if (step < 2) { step++; show(true); return; }
    track('rfp_submit_attempt');
    next.style.minWidth = next.offsetWidth + 'px'; next.disabled = true; back.disabled = true; next.textContent = 'Sending…'; form.setAttribute('aria-busy','true');
    const body: Record<string, string | string[]> = { service: [] };
    new FormData(form).forEach((v, k) => { if (typeof v !== 'string') return; if (k === 'service') (body.service as string[]).push(v); else body[k] = v; });
    let failureRecorded = false;
    fetch(form.dataset.endpoint || '/api/inquiries/', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(body) })
      .then(async (r) => {
        const result = await r.json().catch(() => ({}));
        if (!r.ok || result.ok !== true) {
          failureRecorded = true;
          track('rfp_submit_error',r.status === 403 ? 'blocked' : r.status === 429 ? 'rate_limit' : r.status === 422 ? 'validation' : 'server');
          const field = result.field === 'services' ? form.querySelector<HTMLInputElement>('[data-service]') : typeof result.field === 'string' ? form.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[name="' + CSS.escape(result.field) + '"]') : null;
          const invalidStep = field ? steps.findIndex(el => el.contains(field)) : -1;
          if (field && invalidStep >= 0) {
            step = invalidStep; next.disabled = false; back.disabled = false; form.removeAttribute('aria-busy'); show(true);
            if (result.field === 'services') {
              error.textContent = 'Choose at least one service to continue.';
              form.querySelectorAll<HTMLInputElement>('[data-service]').forEach(f => { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', error.id); });
            } else { showFieldError(field); error.textContent = 'Check the highlighted field to continue.'; }
            field.focus({ preventScroll: true }); field.scrollIntoView({ block: 'center' });
            return;
          }
          throw new Error(result.error || (r.status === 403 ? 'This request could not be accepted. Proposal forms are available to US connections only' : 'Send failed'));
        }
        await trackLead(result, window.gtag, window.zincAdsConversionLabel,form.dataset.serviceSlug,window.clarity); location.assign(form.dataset.thanks || '/thanks/');
      })
      .catch((e) => { if (!failureRecorded) track('rfp_submit_error','network'); next.disabled = false; back.disabled = false; show(); form.removeAttribute('aria-busy'); error.textContent = e.message + '. Please try again, or email hello@zincdigital.co.'; });
  };
  next.addEventListener('click', advance);
  back.addEventListener('click', () => { if (next.disabled) return; step = Math.max(0, step - 1); show(true); });
  form.addEventListener('submit', (e) => { e.preventDefault(); advance(); });
  form.addEventListener('input', (e) => {
    start();
    const field=e.target;
    if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
      if(field.matches('[data-service]') && form.querySelector('[data-service]:checked')) { form.querySelectorAll<HTMLInputElement>('[data-service]').forEach(f=>{f.removeAttribute('aria-invalid');f.removeAttribute('aria-describedby');});error.textContent=''; }
      else if(field.getAttribute('aria-invalid')==='true'&&field.checkValidity()){clearFieldError(field);error.textContent='';}
    }
  });
  form.addEventListener('keydown', (e) => { if (!e.isComposing && e.key === 'Enter' && e.target instanceof HTMLInputElement && e.target.type !== 'checkbox') { e.preventDefault(); advance(); } });
  show();
}
