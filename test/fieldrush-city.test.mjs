import assert from 'node:assert/strict';
import test from 'node:test';
import { parseFieldrushCity, resolveFieldrushCity } from '../app/lib/fieldrush-city.ts';
import { desktopHomeMarkup, mobileHomeMarkup } from '../app/components/fieldrushMarkup.ts';

test('an explicit city takes precedence over saved choice and connection country', () => {
  assert.equal(resolveFieldrushCity('phoenix', 'bahrain', 'BH'), 'phoenix');
  assert.equal(resolveFieldrushCity('bahrain', 'phoenix', 'US'), 'bahrain');
  assert.equal(parseFieldrushCity('other'), null);
});

test('valid preference precedes geolocation; Bahrain needs no client-side timezone', () => {
  assert.equal(resolveFieldrushCity(null, 'phoenix', 'BH'), 'phoenix');
  assert.equal(resolveFieldrushCity('unknown', 'bahrain', 'US'), 'bahrain');
  assert.equal(resolveFieldrushCity(null, null, 'BH'), 'bahrain');
  assert.equal(resolveFieldrushCity(null, null, 'US'), 'phoenix');
  assert.equal(resolveFieldrushCity(null, null, null), 'phoenix');
});

for (const [layout, markup] of [['desktop', desktopHomeMarkup], ['mobile', mobileHomeMarkup]]) {
  test(`${layout} links to the separate Bahrain view without preview fixtures or scripts`, () => {
    const cities = markup.split('data-sec="cities"')[1]?.split('data-sec=')[0];
    assert.ok(cities);
    assert.match(cities, /href="\/\?city=phoenix#cities" aria-current="page"/);
    assert.match(cities, /href="\/bahrain\?city=bahrain"/);
    assert.match(cities, /href="#get"/);
    assert.doesNotMatch(cities, /next week|spots? left|7:30|9:00/i);
    assert.doesNotMatch(markup, /<script\b|\son[a-z]+=|href="javascript:/i);
    for (const section of ['when', 'tempe', 'faq', 'get']) {
      assert.ok(markup.includes(`data-sec="${section}"`), section);
    }
  });
}
