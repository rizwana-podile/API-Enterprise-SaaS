const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const Subscription = require('../../src/models/Subscription');
const APIKey = require('../../src/models/APIKey');
const UsageLog = require('../../src/models/UsageLog');
const Favorite = require('../../src/models/Favorite');
const Transaction = require('../../src/models/Transaction');
const controller = require('../../src/controllers/consumerController');
const makeRes = () => {
  let resolveDone;
  const done = new Promise((r) => { resolveDone = r; });
  return { statusCode: 200, body: null, done, status(c){this.statusCode=c;return this;}, json(d){this.body=d;resolveDone(d);return this;} };
};

describe('consumerController overview guards', () => {
  it('handles NaN transaction amounts and invalid log timestamps safely', async () => {
    Subscription.find = () => ({ populate: () => ({ populate: async () => [] }) });
    APIKey.countDocuments = async () => 1;
    Favorite.countDocuments = async () => 2;
    Transaction.find = async () => [{ amount: NaN }, { amount: 49.99 }];
    UsageLog.countDocuments = async () => 3;
    UsageLog.find = (q) => q.timestamp
      ? Promise.resolve([{ timestamp: 'invalid', statusCode: 200 }, { timestamp: new Date(), statusCode: 200 }])
      : ({ populate: () => ({ sort: () => ({ limit: async () => [] }) }) });
    const res = makeRes();
    controller.getConsumerOverview({ user: { _id: 'u1' } }, res, (e) => { throw e; });
    await res.done;
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.data.stats.monthlySpending, 49.99);
  });
});
