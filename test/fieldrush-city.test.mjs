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
  test(`${layout} reserves a single live schedule between game details and how to play`, () => {
    const parts = markup.split('<!-- fieldrush-cities -->');
    assert.equal(parts.length, 2);
    assert.match(parts[0], /data-sec="when"/);
    assert.match(parts[1], /^<div data-sec="how"/);
    assert.doesNotMatch(markup, /coming soon|no kickoff dates|switch to the US site/i);
    for (const part of parts) {
      assert.equal(part.match(/<div[ >]/g).length, part.match(/<\/div>/g).length);
    }
    assert.doesNotMatch(markup, /<script\b|\son[a-z]+=|href="javascript:/i);
    for (const section of ['when', 'tempe', 'faq', 'get']) {
      assert.ok(markup.includes(`data-sec="${section}"`), section);
    }
  });
}
