import Script from "next/script";
import { GOOGLE_ADS_ID } from "../lib/google-ads";

export function GoogleAdsTag() {
  // Keep local development and Vercel previews out of the real Ads account.
  if (process.env.VERCEL_ENV !== "production") return null;

  return <>
    <Script id="fieldrush-google-ads" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      function gtag(){window.dataLayer.push(arguments);}
      gtag('set', 'allow_ad_personalization_signals', false);
      gtag('js', new Date());
      gtag('config', '${GOOGLE_ADS_ID}');
    `}</Script>
    <Script
      id="fieldrush-google-ads-loader"
      src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
      strategy="afterInteractive"
    />
  </>;
}
