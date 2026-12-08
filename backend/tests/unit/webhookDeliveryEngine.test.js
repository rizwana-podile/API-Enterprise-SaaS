const test = require('node:test');
const assert = require('node:assert/strict');
const { WebhookDeliveryEngine } = require('../../services/webhookDeliveryEngine');

test('signPayload validates secret and supports object serialization', () => {
  const engine = new WebhookDeliveryEngine();
  assert.throws(() => engine.signPayload('', { event: 'test' }), /secret/);
  assert.throws(() => engine.signPayload('sec-123', 12345), /payload/);

  const sig = engine.signPayload('sec-123', { event: 'invoice.paid', amount: 50 });
  assert.match(sig, /^[a-f0-9]{64}$/);
});

test('verifySignature performs constant-time validation and rejects malformed signatures', () => {
  const engine = new WebhookDeliveryEngine();
  const payload = JSON.stringify({ event: 'api.published' });
  const sig = engine.signPayload('whsec_test_key', payload);

  assert.equal(engine.verifySignature('whsec_test_key', payload, sig.toUpperCase()), true);
  assert.equal(engine.verifySignature('whsec_test_key', payload, 'not-hex'), false);
  assert.equal(engine.verifySignature('whsec_test_key', payload, '0'.repeat(64)), false);
  assert.equal(engine.verifySignature('wrong_secret', payload, sig), false);
});
