import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  createMessageRecord,
  createPortfolioRecord,
  generateReferenceCode,
  isValidEmail,
  isValidHttpUrl,
  prependSubmission,
  removeSubmissionById,
  validateMessageForm,
  validatePortfolioForm,
} from './submissions';

test('email validation accepts standard addresses and rejects malformed values', () => {
  assert.equal(isValidEmail('thesilentproductions@outlook.com'), true);
  assert.equal(isValidEmail('  director@studio.film  '), true);
  assert.equal(isValidEmail('missing-at.com'), false);
  assert.equal(isValidEmail('bad@domain'), false);
  assert.equal(isValidEmail(''), false);
});

test('portfolio URL validation enforces http or https protocols only', () => {
  assert.equal(isValidHttpUrl('https://vimeo.com/123456'), true);
  assert.equal(isValidHttpUrl('http://example.com/deck.pdf'), true);
  assert.equal(isValidHttpUrl('javascript:alert(1)'), false);
  assert.equal(isValidHttpUrl('vimeo.com/123456'), false);
  assert.equal(isValidHttpUrl(''), false);
});

test('validatePortfolioForm catches empty required fields and clears when valid', () => {
  const invalidErrors = validatePortfolioForm({
    track: 'director',
    name: 'A',
    email: 'nope',
    projectTitle: '',
    portfolioUrl: 'ftp://bad',
    note: 'Too short',
    availability: '',
    representation: '',
  });

  assert.ok(invalidErrors.name);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.projectTitle);
  assert.ok(invalidErrors.portfolioUrl);
  assert.ok(invalidErrors.note);

  const validErrors = validatePortfolioForm({
    track: 'director',
    name: 'Elena Navarro',
    email: 'elena@example.com',
    projectTitle: 'Still Water at Dusk',
    portfolioUrl: 'https://vimeo.com/987654321',
    note: 'An intimate 16mm feature study following two sisters inside an empty coastal theater.',
    availability: 'Autumn 2026',
    representation: '',
  });

  assert.deepEqual(validErrors, {});
});

test('validateMessageForm enforces required fields for artist and manager inquiries', () => {
  const invalid = validateMessageForm({
    senderRole: 'Manager / Talent Agent',
    name: '',
    agency: '',
    email: 'invalid',
    subject: 'Hi',
    message: 'Short',
  });

  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.subject);
  assert.ok(invalid.message);

  const valid = validateMessageForm({
    senderRole: 'Manager / Talent Agent',
    name: 'Marcus Reid',
    agency: 'Northgate Talent',
    email: 'marcus@northgate.example',
    subject: 'Client introduction for upcoming slate',
    message: 'Sharing availability and reel details for our lead actor this winter.',
  });

  assert.deepEqual(valid, {});
});

test('generateReferenceCode formats deterministic SP-YEAR-XXXX identifiers', () => {
  const date = new Date('2026-12-20T12:00:00Z');
  assert.equal(generateReferenceCode(date, 42), 'SP-2026-0042');
  assert.equal(generateReferenceCode(date, 12345), 'SP-2026-2345');
});

test('buildMailtoHref targets thesilentproductions@outlook.com with encoded parameters', () => {
  const href = buildMailtoHref('Pitch Deck & Script', 'Line 1\nLine 2');
  assert.equal(href.startsWith('mailto:thesilentproductions@outlook.com?subject='), true);
  assert.equal(href.includes(encodeURIComponent('Pitch Deck & Script')), true);
  assert.equal(href.includes(encodeURIComponent('Line 1\nLine 2')), true);
});

test('record creation and list helpers preserve immutability and newest-first order', () => {
  const date = new Date('2026-12-20T14:30:00Z');
  const portfolio = createPortfolioRecord(
    {
      track: 'cinematographer',
      name: 'Sora Takahashi',
      email: 'sora@lens.example',
      projectTitle: '2026 Cinematography Reel',
      portfolioUrl: 'https://example.com/reel',
      note: 'Selected low-light anamorphic sequences shot across Berlin and Kyoto.',
      availability: 'Q1 2027',
      representation: 'Lumen Artists',
    },
    date,
    718,
  );
  const message = createMessageRecord(
    {
      senderRole: 'Artist / Performer',
      name: 'Clara Osei',
      agency: '',
      email: 'clara@stage.example',
      subject: 'Winter Black-Box Residency',
      message: 'Reaching out regarding your open call for experimental theater ensembles.',
    },
    date,
    902,
  );

  assert.equal(portfolio.reference, 'SP-2026-0718');
  assert.equal(portfolio.kind, 'portfolio');
  assert.equal(portfolio.metaLine, 'Cinematographer / Colorist · Q1 2027 · Rep: Lumen Artists');
  assert.equal(message.reference, 'SP-2026-0902');
  assert.equal(message.kind, 'message');

  const combined = prependSubmission([portfolio], message);
  assert.equal(combined.length, 2);
  assert.equal(combined[0].id, message.id);

  const afterRemove = removeSubmissionById(combined, message.id);
  assert.equal(afterRemove.length, 1);
  assert.equal(afterRemove[0].id, portfolio.id);
});
