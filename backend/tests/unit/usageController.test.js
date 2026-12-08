const test = require('node:test');
const assert = require('node:assert/strict');
const usageController = require('../../src/controllers/usageController');
const UsageLog = require('../../src/models/UsageLog');

function createRes() {
  let resolveDone;
  const done = new Promise((resolve) => {
    resolveDone = resolve;
  });
  return {
    statusCode: 200,
    body: null,
    done,
    status(code) { this.statusCode = code; return this; },
    json(data) { this.body = data; resolveDone(data); return this; }
  };
}

test('parsePagination clamps negative pages and oversized limits', () => {
  assert.deepEqual(usageController._helpers.parsePagination('-3', '5000'), { pageNum: 1, limitNum: 100, skip: 0 });
  assert.deepEqual(usageController._helpers.parsePagination('2', '20'), { pageNum: 2, limitNum: 20, skip: 20 });
});

test('getMyUsageLogs rejects invalid apiId ObjectId with 400', async () => {
  const res = createRes();
  await usageController.getMyUsageLogs(
    { query: { apiId: 'not-an-objectid' }, user: { _id: '507f1f77bcf86cd799439011' } },
    res,
    (e) => { throw e; }
  );
  assert.equal(res.statusCode, 400);
});

test('getMyUsageStats returns 0% successRate when totalRequests is 0', async () => {
  const origCount = UsageLog.countDocuments;
  const origAgg = UsageLog.aggregate;
  UsageLog.countDocuments = async () => 0;
  UsageLog.aggregate = async () => [];
  try {
    const res = createRes();
    await Promise.all([
      usageController.getMyUsageStats({ user: { _id: '507f1f77bcf86cd799439011' } }, res, (e) => { throw e; }),
      res.done
    ]);
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.data.successRate, 0);
    assert.equal(res.body.data.avgResponseTime, 0);
  } finally {
    UsageLog.countDocuments = origCount;
    UsageLog.aggregate = origAgg;
  }
});
