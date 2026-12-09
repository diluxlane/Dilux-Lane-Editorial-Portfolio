(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EnquiryDraft = factory();
})(typeof window !== 'undefined' ? window : this, function () {
  'use strict';
  const SUBJECT = 'Project meeting request';
  function body(data) {
    const lines = [
      'Hi Dilux,',
      '',
      "I'd like to book a Google Meet to discuss a project with you.",
      '',
      'Name: ' + data.name,
      'Email: ' + data.email,
      'Phone: ' + data.phone,
    ];
    if (data.message) lines.push('Project: ' + data.message);
    lines.push('', 'Could you share your availability?', '', 'Thank you!');
    return lines.join('\n');
  }
  function build(data, config) {
    const email = typeof config.primaryEmail === 'string' ? config.primaryEmail : '';
    const whatsapp = typeof config.whatsappNumber === 'string' ? config.whatsappNumber.replace(/\D/g, '') : '';
    const text = body(data);
    return {
      subject: SUBJECT,
      body: text,
      mailtoUrl: 'mailto:' + email + '?subject=' + encodeURIComponent(SUBJECT) + '&body=' + encodeURIComponent(text),
      whatsappUrl: 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(text),
    };
  }
  return { build };
});
