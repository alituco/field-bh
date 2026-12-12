import assert from 'node:assert/strict';
import test from 'node:test';
import { desktopHomeMarkup, mobileHomeMarkup, desktopAboutMarkup, mobileAboutMarkup } from '../app/components/fieldrushMarkup.ts';
import { withFieldrushLinks } from '../app/lib/fieldrush-links.ts';

const stores = [
  'https://apps.apple.com/app/id6827873998',
  'https://play.google.com/store/apps/details?id=gg.fieldrush.app',
];

for (const [layout, markup] of [['desktop', desktopHomeMarkup], ['mobile', mobileHomeMarkup]]) {
  test(`${layout} rewards keep division progress separate from referral prizes`, () => {
    const rewards = markup.split('data-sec="rewards"')[1]?.split('data-sec=')[0];
    assert.ok(rewards);
    assert.doesNotMatch(rewards, /wallet|credit|\$7\b|move up, play free/i);
    assert.match(rewards, /Division 3 starts at a skill rating of 1,100/);
    assert.match(rewards, /top 5 eligible referrers each win a \$50 Amazon\.com gift card/i);
    assert.match(rewards, /href="\/referral-rules"/);
  });

  test(`${layout} homepage offers both stores in the hero and download section`, () => {
    const html = withFieldrushLinks(markup);
    const hero = html.split('data-sec="when"')[0];
    const download = html.split('data-sec="get"')[1]?.split('data-sec=')[0];
    assert.ok(download, 'The download section must serve existing /#get links');
    for (const section of [hero, download]) {
      for (const store of stores) {
        assert.ok(section.includes(`href="${store}"`), store);
      }
    }
    assert.match(html, /Download the app now/i);
    assert.doesNotMatch(html, /<form\b|type="email"|Join the (?:beta|waitlist)|app launches November/i);
    assert.doesNotMatch(html, /<sc-|\{\{|image-slot|Goes here once/);
    assert.match(html, /href="\/refunds"/);
    assert.match(html, /href="\/referral-rules"/);
    assert.doesNotMatch(html, /You both get \$5|three hours before kickoff for a full refund/);
  });
}

test('homepage and About footers have functional policy and help links', () => {
  for (const markup of [desktopHomeMarkup, mobileHomeMarkup, desktopAboutMarkup, mobileAboutMarkup]) {
    const html = withFieldrushLinks(markup);
    for (const href of ['/terms', '/privacy', '/#faq', '/about', 'mailto:hello@fieldrush.gg']) {
      assert.ok(html.includes(`href="${href}"`), href);
    }
  }
});
