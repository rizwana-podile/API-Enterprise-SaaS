const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const Invoice = require('../../src/models/Invoice');
const controller = require('../../src/controllers/billingController');
const makeRes = () => {
  let resolveDone;
  const done = new Promise((r) => { resolveDone = r; });
  return { statusCode: 200, body: null, done, status(c){this.statusCode=c;return this;}, json(d){this.body=d;resolveDone(d);return this;} };
};

describe('billingController guards', () => {
  it('rejects invalid invoice ObjectId with 400', async () => {
    const res = makeRes();
    controller.getInvoiceDetails({ params: { id: 'bad-id' }, user: { _id: 'u1', role: 'consumer' } }, res, (e) => { throw e; });
    await res.done;
    assert.equal(res.statusCode, 400);
  });

  it('denies access when populated invoice user is missing for non-admin', async () => {
    Invoice.findById = () => ({ populate: () => ({ populate: () => ({ populate: async () => ({ user: null }) }) }) });
    const res = makeRes();
    controller.getInvoiceDetails({ params: { id: new mongoose.Types.ObjectId().toString() }, user: { _id: 'u1', role: 'consumer' } }, res, (e) => { throw e; });
    await res.done;
    assert.equal(res.statusCode, 403);
  });
});
