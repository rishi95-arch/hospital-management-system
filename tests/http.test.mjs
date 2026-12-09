import test from 'node:test';
import assert from 'node:assert/strict';
import { email, integer, recordId, text, ApiError } from '../netlify/functions/lib/http.mts';
import { safeDatabaseError } from '../netlify/functions/lib/db.mts';
import { appointmentValues } from '../netlify/functions/api.mts';

test('text trims surrounding whitespace and enforces length', () => {
  assert.equal(text('  CarePoint  ', 'Name', 20), 'CarePoint');
  assert.throws(() => text('', 'Name', 20), ApiError);
  assert.throws(() => text('long name', 'Name', 4), ApiError);
});

test('email accepts optional empty values and validates addresses', () => {
  assert.equal(email(''), null);
  assert.equal(email('admin@example.test'), 'admin@example.test');
  assert.throws(() => email('bad-address'), ApiError);
});

test('integer and record ID reject values outside the allowed range', () => {
  assert.equal(integer('34', 'Age', 0, 120), 34);
  assert.equal(recordId('5'), 5);
  assert.throws(() => integer(121, 'Age', 0, 120), ApiError);
  assert.throws(() => recordId('0'), ApiError);
});

test('database diagnostics return identifiers only, never raw error text', () => {
  const info = safeDatabaseError({
    name: 'Error', code: 'ECONNREFUSED', sqlState: '08001', message: 'secret-value-at-example',
  });
  assert.deepEqual(info, { type: 'Error', code: 'ECONNREFUSED', sqlState: '08001' });
  assert.equal(JSON.stringify(info).includes('secret-value'), false);
});

test('appointment inputs must contain a real calendar date and valid time', () => {
  const values = appointmentValues({ patientId: 1, doctorId: 2, date: '2026-12-31', time: '09:30' });
  assert.deepEqual(values.slice(0, 4), [1, 2, '2026-12-31', '09:30:00']);
  assert.throws(() => appointmentValues({ patientId: 1, doctorId: 2, date: '2026-02-31', time: '09:30' }), ApiError);
  assert.throws(() => appointmentValues({ patientId: 1, doctorId: 2, date: '2026-12-31', time: '25:90' }), ApiError);
});
