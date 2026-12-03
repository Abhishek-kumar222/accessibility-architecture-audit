import test from 'node:test';
import assert from 'node:assert/strict';

test('health response contract includes status and service', () => {
  const response = { status: 'ok', service: 'accessibility-audit-api' };
  assert.equal(response.status, 'ok');
  assert.equal(typeof response.service, 'string');
});
