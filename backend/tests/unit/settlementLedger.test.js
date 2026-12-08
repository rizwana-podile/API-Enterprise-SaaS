const test = require('node:test');
const assert = require('node:assert/strict');
const { DoubleEntryLedgerEngine } = require('../../services/marketplaceSettlementLedger');

test('postTransaction validates accounts and positive finite amounts', () => {
  const ledger = new DoubleEntryLedgerEngine();
  assert.throws(() => ledger.postTransaction('', 'acct-b', 100), /debitAccount/);
  assert.throws(() => ledger.postTransaction('acct-a', 'acct-a', 100), /distinct/);
  assert.throws(() => ledger.postTransaction('acct-a', 'acct-b', -50), /positive/);
  assert.throws(() => ledger.postTransaction('acct-a', 'acct-b', Number.NaN), /positive/);
});

test('postTransaction updates double-entry balances symmetrically with unique IDs', () => {
  const ledger = new DoubleEntryLedgerEngine();
  const tx1 = ledger.postTransaction('platform_escrow', 'provider_payout', 49.995, 'usd', ' Settlement ');
  const tx2 = ledger.postTransaction('platform_escrow', 'provider_payout', 10, 'USD');

  assert.notEqual(tx1.id, tx2.id);
  assert.equal(tx1.amount, 50);
  assert.equal(tx1.currency, 'USD');
  assert.equal(ledger.getBalance('platform_escrow'), -60);
  assert.equal(ledger.getBalance('provider_payout'), 60);
  assert.equal(ledger.journalEntries.length, 2);
});
