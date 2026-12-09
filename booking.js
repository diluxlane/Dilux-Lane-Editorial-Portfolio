(() => {
  'use strict';
  const dialog = document.getElementById('call-dialog');
  const form = document.getElementById('call-form');
  const success = document.getElementById('call-success');
  const formError = document.getElementById('form-error');
  const title = document.getElementById('call-title');
  const description = document.getElementById('call-description');
  const country = document.getElementById('call-country');
  const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });
  const countries = window.libphonenumber.getCountries().map((code) => ({
    code, name: countryNames.of(code), dialCode: window.libphonenumber.getCountryCallingCode(code),
  })).sort((a, b) => a.name.localeCompare(b.name, 'en'));
  country.replaceChildren(...countries.map(({ code, name, dialCode }) => new Option(`+${dialCode} · ${name}`, code, code === 'LK', code === 'LK')));
  country.addEventListener('change', () => {
    form.elements.namedItem('phone').removeAttribute('aria-invalid');
    document.getElementById('phone-error').hidden = true;
  });
  let opener;
  let submitted = false;
  let pageScroll = 0;

  const fields = ['name', 'email', 'phone', 'message'];
  function setErrors(errors) {
    fields.forEach((name) => {
      const field = form.elements.namedItem(name);
      const error = document.getElementById(name + '-error');
      error.textContent = errors[name] || '';
      error.hidden = !errors[name];
      if (errors[name]) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    });
  }
  function openForm(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
    event.preventDefault();
    opener = event.currentTarget;
    if (submitted) {
      submitted = false;
      success.hidden = true;
      form.hidden = false;
      title.hidden = false;
      description.hidden = false;
      setErrors({});
    }
    if (dialog.open) return;
    pageScroll = window.scrollY;
    document.body.style.setProperty('--dialog-scroll', '-' + pageScroll + 'px');
    document.body.classList.add('dialog-open');
    dialog.showModal();
    dialog.scrollTop = 0;
    // Keep the mobile keyboard closed until the visitor chooses a field.
    dialog.querySelector('[data-close-dialog]').focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-book-call]').forEach((button) => button.addEventListener('click', openForm));
  dialog.querySelectorAll('[data-close-dialog]').forEach((button) => button.addEventListener('click', () => dialog.close()));
  let backdropDown = false;
  dialog.addEventListener('pointerdown', (event) => { backdropDown = event.target === dialog; });
  dialog.addEventListener('click', (event) => {
    if (backdropDown && event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
    backdropDown = false;
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    document.body.style.removeProperty('--dialog-scroll');
    window.scrollTo({ top: pageScroll, behavior: 'instant' });
    opener?.focus({ preventScroll: true });
  });
  form.addEventListener('input', (event) => {
    const name = event.target.name;
    if (!fields.includes(name)) return;
    event.target.removeAttribute('aria-invalid');
    document.getElementById(name + '-error').hidden = true;
  });
  // Frontend-only demonstration: validation runs in the browser, then the visitor
  // sends the enquiry themselves through a ready-made WhatsApp or email draft.
  // Nothing is transmitted, persisted or booked by this site.
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    formError.hidden = true;
    const input = Object.fromEntries(new FormData(form));
    if (input.website) {
      formError.textContent = 'Unable to submit this enquiry.';
      formError.hidden = false;
      return;
    }
    const { data, errors, valid } = window.EnquiryValidation.validate(input);
    setErrors(errors);
    if (!valid) {
      form.elements.namedItem(Object.keys(errors)[0]).focus();
      return;
    }
    const draft = window.EnquiryDraft.build(data, window.SITE_CONFIG || {});
    success.querySelector('[data-draft-whatsapp]').href = draft.whatsappUrl;
    success.querySelector('[data-draft-email]').href = draft.mailtoUrl;
    submitted = true;
    form.reset();
    form.hidden = true;
    title.hidden = true;
    description.hidden = true;
    success.hidden = false;
    if (dialog.open) success.focus();
  });
})();
