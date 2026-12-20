import assert from 'node:assert/strict';
import test from 'node:test';
import { marketCookieOptions, resolveFieldrushCity } from '../app/lib/fieldrush-city.ts';

test('new visitors see the nearer market even outside the two home countries', () => {
  for (const [country, latitude, longitude, expected] of [
    ['SA', '26.42', '50.09', 'bahrain'], // Dammam
    ['GB', '51.51', '-0.13', 'bahrain'], // London
    ['CA', '49.28', '-123.12', 'phoenix'], // Vancouver
    [null, '0', '179.9', 'phoenix'], // Across the date line
    [null, '0', '-179.9', 'phoenix'],
    [null, '0', '0', 'bahrain'],
  ]) {
    assert.equal(resolveFieldrushCity(null, null, country, latitude, longitude), expected);
  }
});

test('a manual choice beats the saved market, and both beat IP coordinates', () => {
  assert.equal(resolveFieldrushCity('phoenix', 'bahrain', 'BH', '26.22', '50.59'), 'phoenix');
  assert.equal(resolveFieldrushCity('bahrain', 'phoenix', 'US', '33.45', '-112.07'), 'bahrain');
  assert.equal(resolveFieldrushCity(null, 'phoenix', 'BH', '26.22', '50.59'), 'phoenix');
  assert.equal(resolveFieldrushCity('invalid', 'bahrain', 'US', '33.45', '-112.07'), 'bahrain');
  assert.equal(resolveFieldrushCity('invalid', 'invalid', 'US', '26.22', '50.59'), 'bahrain');
});

test('missing, malformed or out-of-range coordinates fall back to country', () => {
  for (const [latitude, longitude] of [
    [null, '50.59'], ['33.45', null], ['', '50.59'], ['33.45', '  '],
    ['NaN', '-112.07'], ['0x20', '50.59'], ['26.22', '50.59x'], ['26.22', '50,51'],
    ['90.1', '50.59'], ['-91', '50.59'], ['26.22', '180.1'], ['26.22', '-181'],
  ]) {
    assert.equal(resolveFieldrushCity(null, null, 'BH', latitude, longitude), 'bahrain');
    assert.equal(resolveFieldrushCity(null, null, 'US', latitude, longitude), 'phoenix');
    assert.equal(resolveFieldrushCity(null, null, null, latitude, longitude), 'phoenix');
  }
});

test('manual choices use a site-wide HTTP-only preference for 180 days', () => {
  assert.deepEqual(marketCookieOptions(true), {
    path: '/', maxAge: 15_552_000, sameSite: 'lax', httpOnly: true, secure: true,
  });
  assert.equal(marketCookieOptions(false).secure, false);
});
