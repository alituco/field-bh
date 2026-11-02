/** Add semantic signup forms while preserving the reference's input row styles. */
export function withLaunchUpdatesForms(markup: string, device: "desktop" | "mobile") {
  let placement = 0;
  return withFieldrushLinks(markup).replace(
    /<div style="([^"]*)">(<input [^>]*aria-label="Email"[^>]*\/>)(<button data-fieldrush-action="subscribe"[^>]*>(?:Join the beta|Join the waitlist)<\/button>)<\/div>/g,
    (_row, style: string, input: string, button: string) => {
      const source = `${device}-${placement++ === 0 ? "hero" : "footer"}`;
      const statusId = `launch-updates-status-${source}`;
      const consentId = `launch-updates-consent-${source}`;
      const emailInput = input.replace(
        'type="email"',
        `type="email" name="email" required maxlength="254" autocomplete="email" inputmode="email" aria-describedby="${consentId} ${statusId}"`,
      );
      const submitButton = button.replace("<button ", '<button type="submit" ');
      const label = button.includes("Join the beta") ? "Join the Fieldrush beta" : "Join the Fieldrush waitlist";

      return `<form class="fieldrush-signup-form" data-launch-updates-source="${source}" aria-label="${label}" action="/api/launch-updates" method="post">
        <input type="hidden" name="source" value="${source}"/>
        <div style="${style}">${emailInput}${submitButton}</div>
        <div class="fieldrush-signup-honeypot" aria-hidden="true"><label>Leave this field blank<input name="website" type="text" tabindex="-1" autocomplete="off"/></label></div>
        <p class="fieldrush-signup-offer">Register your email on the waitlist to get 50% off.</p>
        <p class="fieldrush-signup-consent" id="${consentId}">By signing up, you agree to receive Fieldrush launch updates by email. Unsubscribe anytime. <a href="/launch-updates/privacy">Privacy</a> · <a href="/ad-measurement">Ad measurement</a></p>
        <p class="fieldrush-signup-status" id="${statusId}" role="status" aria-live="polite" aria-atomic="true"></p>
      </form>`;
    },
  );
}

export function withFieldrushLinks(markup: string) {
  return markup.replaceAll(
    "DM us",
    '<a href="https://www.instagram.com/playfieldrush/" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;text-underline-offset:3px">DM us</a>',
  ).replace(
    /<span (?:data-fieldrush-action="goAbout" )?style="([^"]*)">(About us|Help|Terms|Privacy|Contact)<\/span>/g,
    (_span, style: string, label: string) =>
      `<a href="${({ "About us": "/about", Help: "/#faq", Terms: "/terms", Privacy: "/privacy", Contact: "mailto:hello@fieldrush.gg" } as Record<string, string>)[label]}" style="${style};text-decoration:none">${label}</a>`,
  );
}
