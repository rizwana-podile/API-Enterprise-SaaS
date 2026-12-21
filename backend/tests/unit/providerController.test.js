const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const API = require('../../src/models/API');
const APIEndpoint = require('../../src/models/APIEndpoint');
const controller = require('../../src/controllers/providerController');
const makeRes = () => {
  let resolveDone;
  const done = new Promise((r) => { resolveDone = r; });
  return { statusCode: 200, body: null, done, status(c){this.statusCode=c;return this;}, json(d){this.body=d;resolveDone(d);return this;} };
};

describe('providerController endpoint authorization', () => {
  it('blocks non-owner provider from updating or deleting another provider endpoint', async () => {
    APIEndpoint.findById = async () => ({ _id: 'e1', api: 'api1', deleteOne: async () => {} });
    API.findById = async () => ({ _id: 'api1', provider: 'owner-1' });
    const r1 = makeRes();
    controller.updateEndpoint({ params: { id: 'e1' }, body: { name: 'Hack' }, user: { _id: 'other', role: 'provider' } }, r1, (e) => { throw e; });
    await r1.done;
    assert.equal(r1.statusCode, 403);
    const r2 = makeRes();
    controller.deleteEndpoint({ params: { id: 'e1' }, user: { _id: 'other', role: 'provider' } }, r2, (e) => { throw e; });
    await r2.done;
    assert.equal(r2.statusCode, 403);
  });
});
