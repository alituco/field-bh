export const APP_STORE_URL = "https://apps.apple.com/app/id6827873998";
export const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=gg.fieldrush.app";

const appStoreLinks = `<div class="fieldrush-store-links" role="group" aria-label="Download Fieldrush">
  <a href="${APP_STORE_URL}"><img src="/store-badges/app-store.svg" width="120" height="40" alt="Download Fieldrush on the App Store"></a>
  <a href="${GOOGLE_PLAY_URL}"><img src="/store-badges/google-play.svg" width="135" height="40" alt="Get Fieldrush on Google Play"></a>
</div>`;

const footerLinks: Record<string, string> = {
  "About us": "/about",
  Help: "/#faq",
  Terms: "/terms",
  Privacy: "/privacy",
  Contact: "mailto:hello@fieldrush.gg",
};

export function withFieldrushLinks(markup: string) {
  return markup.replaceAll("<!-- fieldrush-store-links -->", appStoreLinks).replace(
    /<span (?:data-fieldrush-action="goAbout" )?style="([^"]*)">(About us|Help|Terms|Privacy|Contact)<\/span>/g,
    (_span, style: string, label: string) =>
      `<a href="${footerLinks[label]}" style="${style};text-decoration:none">${label}</a>`,
  );
}
