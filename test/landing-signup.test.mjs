import assert from 'node:assert/strict';
import test from 'node:test';
import { desktopHomeMarkup, mobileHomeMarkup, desktopAboutMarkup, mobileAboutMarkup } from '../app/components/fieldrushMarkup.ts';
import { withLaunchUpdatesForms, withFieldrushLinks } from '../app/components/fieldrushSignupMarkup.ts';

test('both beta and waitlist CTAs submit real accessible forms with their original placements', () => {
  for (const [device, markup] of [['desktop', desktopHomeMarkup], ['mobile', mobileHomeMarkup]]) {
    const html = withLaunchUpdatesForms(markup, device);
    assert.equal((html.match(/<form /g) || []).length, 2);
    for (const placement of ['hero', 'footer']) {
      assert.ok(html.includes(`data-launch-updates-source="${device}-${placement}"`));
      assert.ok(html.includes(`id="launch-updates-status-${device}-${placement}"`));
    }
    assert.equal((html.match(/type="submit"/g) || []).length, 2);
    assert.equal((html.match(/name="email" required/g) || []).length, 2);
    assert.equal((html.match(/action="\/api\/launch-updates"/g) || []).length, 2);
    assert.match(html, /Join the beta/);
    assert.match(html, /Join the waitlist/);
    assert.doesNotMatch(html, /<sc-|\{\{|image-slot|Goes here once/);
    assert.match(html, /href="\/refunds"/);
    assert.match(html, /href="\/referral-rules"/);
    assert.match(html, /href="https:\/\/www.instagram.com\/playfieldrush\/"/);
    assert.doesNotMatch(html, /You both get \$5|three hours before kickoff for a full refund/);
  }
});

test('homepage and About footers have functional policy and help links', () => {
  for (const markup of [desktopHomeMarkup, mobileHomeMarkup, desktopAboutMarkup, mobileAboutMarkup]) {
    const html = withFieldrushLinks(markup);
    for (const href of ['/terms', '/privacy', '/#faq', '/about', 'mailto:hello@fieldrush.gg']) {
      assert.ok(html.includes(`href="${href}"`), href);
    }
  }
});
