const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const Favorite = require('../../src/models/Favorite');
const API = require('../../src/models/API');
const controller = require('../../src/controllers/favoriteController');
const makeRes = () => {
  let resolveDone;
  const done = new Promise((r) => { resolveDone = r; });
  return { statusCode: 200, body: null, done, status(c){this.statusCode=c;return this;}, json(d){this.body=d;resolveDone(d);return this;} };
};

describe('favoriteController guards', () => {
  it('rejects invalid ObjectId with 400 and missing API with 404', async () => {
    const r1 = makeRes();
    controller.toggleFavorite({ params: { apiId: 'bad' }, user: { _id: 'u1' } }, r1, (e) => { throw e; });
    await r1.done;
    assert.equal(r1.statusCode, 400);

    Favorite.findOne = async () => null;
    API.findById = async () => null;
    const r2 = makeRes();
    controller.toggleFavorite({ params: { apiId: new mongoose.Types.ObjectId().toString() }, user: { _id: 'u1' } }, r2, (e) => { throw e; });
    await r2.done;
    assert.equal(r2.statusCode, 404);
  });
});
