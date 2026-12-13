'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validate } = require('../validation.js');
const draft = require('../enquiry-draft.js');
const valid = { name: 'Élodie Martin', email: 'elodie@example.com', phone: '+33 (0)6 12 34 56 78', message: 'A product website.' };
const config = { primaryEmail: 'dilux@zyberlane.com', whatsappNumber: '94711524659' };

test('accepts international details and rejects malformed email and phone numbers', () => {
  for (const phone of ['+33 (0)6 12 34 56 78', '+91 98765 43210', '+1 202-555-0147', '0612345678']) assert.equal(validate({ ...valid, phone, message: '' }).valid, true);
  assert.equal(validate({ ...valid, name: '李' }).valid, true);
  for (const email of ['not-an-email', 'name@', 'a@b..com', 'a b@example.com', 'a@example.com\nBCC:test@example.com']) assert.ok(validate({ ...valid, email }).errors.email);
  for (const phone of ['123', 'call me tomorrow', '++33612345678', '1234567890123456']) assert.ok(validate({ ...valid, phone }).errors.phone);
});

test('country selection formats national numbers and avoids duplicated calling codes', () => {
  const cases = [
    ['FR', '06 12 34 56 78', '+33612345678'],
    ['FR', '+33 6 12 34 56 78', '+33612345678'],
    ['IN', '98765 43210', '+919876543210'],
    ['US', '(202) 555-0147', '+12025550147'],
    ['IT', '02 36618 300', '+390236618300'],
    ['LK', '077 123 4567', '+94771234567'],
  ];
  for (const [country, phone, expected] of cases) {
    const result = validate({ ...valid, country, phone });
    assert.equal(result.valid, true);
    assert.equal(result.data.phone, expected);
  }
  for (const [country, phone] of [['FR', '123'], ['XX', '0612345678'], ['FR', '+91 98765 43210'], ['IN', '987654321098765']]) {
    assert.ok(validate({ ...valid, country, phone }).errors.phone);
  }
});

test('draft builder targets the business inbox and the studio number only', () => {
  const { data } = validate({ ...valid, country: 'LK', phone: '077 123 4567' });
  const result = draft.build(data, config);
  assert.ok(result.mailtoUrl.startsWith('mailto:dilux@zyberlane.com?subject='));
  assert.ok(result.whatsappUrl.startsWith('https://wa.me/94711524659?text='));
  const body = decodeURIComponent(result.mailtoUrl.split('&body=')[1]);
  for (const value of ['Élodie Martin', 'elodie@example.com', '+94771234567', 'A product website.']) assert.ok(body.includes(value), `draft body includes ${value}`);
  assert.equal(body.includes('gireesh'), false);
  assert.equal(result.whatsappUrl.includes('\n'), false);
});

test('draft builder omits an empty project message and encodes newlines safely', () => {
  const result = draft.build({ name: 'A', email: 'a@b.co', phone: '+94711234567', message: '' }, config);
  assert.equal(result.body.includes('Project:'), false);
  assert.equal(result.mailtoUrl.includes('wa.me'), false);
  assert.equal(result.mailtoUrl.includes('\n'), false);
});

test('no phone number other than the studio number is shipped', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const root = path.join(__dirname, '..');
  const files = ['site-config.js', 'index.html', 'app.js', 'booking.js', 'enquiry-draft.js', 'validation.js', 'interactions.js'];
  for (const file of files) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    for (const found of text.match(/94\d{9}/g) || []) {
      assert.equal(found, '94711524659', file + ' ships an unexpected phone number');
    }
  }
});
