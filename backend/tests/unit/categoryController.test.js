const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const controller = require('../../src/controllers/categoryController');
const makeRes = () => ({ statusCode: 200, body: null, status(c){this.statusCode=c;return this;}, json(d){this.body=d;return this;} });

describe('categoryController validation', () => {
  it('rejects empty or non-alphanumeric names and invalid order', async () => {
    const r1 = makeRes();
    await controller.createCategory({ body: { name: '   ' } }, r1, (e) => { throw e; });
    assert.equal(r1.statusCode, 400);

    const r2 = makeRes();
    await controller.createCategory({ body: { name: '!!!' } }, r2, (e) => { throw e; });
    assert.equal(r2.statusCode, 400);

    const r3 = makeRes();
    await controller.createCategory({ body: { name: 'AI', order: -1 } }, r3, (e) => { throw e; });
    assert.equal(r3.statusCode, 400);
  });

  it('rejects invalid ObjectId on update/delete', async () => {
    const r1 = makeRes();
    await controller.updateCategory({ params: { id: 'bad' }, body: { name: 'Data' } }, r1, (e) => { throw e; });
    assert.equal(r1.statusCode, 400);
  });
});
