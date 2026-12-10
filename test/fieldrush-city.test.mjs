import assert from 'node:assert/strict';
import test from 'node:test';
import { initialFieldrushCity, parseFieldrushCity } from '../app/lib/fieldrush-city.ts';
import { desktopHomeMarkup, mobileHomeMarkup } from '../app/components/fieldrushMarkup.ts';

test('an explicit supported city takes precedence over saved preference and timezone', () => {
  assert.equal(initialFieldrushCity('?city=phoenix', 'bahrain', 'Asia/Bahrain'), 'phoenix');
  assert.equal(initialFieldrushCity('?city=bahrain', 'phoenix', 'America/Phoenix'), 'bahrain');
  assert.equal(parseFieldrushCity('other'), null);
});

test('unsupported or absent URL choices fall back to a saved city, then timezone', () => {
  assert.equal(initialFieldrushCity('?city=unknown', 'bahrain', 'America/Phoenix'), 'bahrain');
  assert.equal(initialFieldrushCity('', null, 'Asia/Bahrain'), 'bahrain');
  assert.equal(initialFieldrushCity('', 'unknown', 'Europe/London'), 'phoenix');
});

for (const [layout, markup] of [['desktop', desktopHomeMarkup], ['mobile', mobileHomeMarkup]]) {
  test(`${layout} provides both selectable cities without preview dates or scripts`, () => {
    const cities = markup.split('data-sec="cities"')[1]?.split('data-sec=')[0];
    assert.ok(cities);
    assert.match(cities, /data-pick="phoenix" aria-pressed="true"/);
    assert.match(cities, /data-pick="bahrain" aria-pressed="false"/);
    assert.match(cities, /href="#get"/);
    assert.doesNotMatch(cities, /next week|spots? left|7:30|9:00/i);
    assert.doesNotMatch(markup, /<script\b|\son[a-z]+=|href="javascript:/i);
    for (const section of ['when', 'tempe', 'faq', 'get']) {
      assert.ok(markup.includes(`data-sec="${section}"`), section);
    }
  });
}
