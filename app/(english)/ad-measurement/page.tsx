import Link from "next/link";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";
import "@/app/fieldrush-privacy.css";

export const metadata = pageMetadata({
  path: "/ad-measurement",
  title: "Website Ad Measurement | Fieldrush",
  description: "How Fieldrush measures website signups from Google Ads.",
});

export default function AdMeasurementPage() {
  return <div className="fieldrush-privacy-page">
    <header className="fieldrush-privacy-header">
      <div className="fieldrush-privacy-shell">
        <Link className="fieldrush-privacy-brand" href="/">Fieldrush</Link>
        <nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/privacy">Privacy</Link></nav>
      </div>
    </header>
    <main className="fieldrush-privacy-shell">
      <div className="fieldrush-privacy-intro">
        <h1>Website ad measurement</h1>
        <p className="fieldrush-privacy-updated">November 2, 2026</p>
      </div>
      <article className="fieldrush-privacy-notice" aria-label="Website ad measurement notice">
        <section>
          <h2>Why we use the Google tag</h2>
          <p>We use Google Ads conversion measurement to understand which ads lead to waitlist signups. The website reports a signup after your email has been saved successfully.</p>
          <p>The Google tag can use cookies, ad-click identifiers, page information, and technical browser and device information to connect a website visit and signup with an ad interaction. Google processes this information to provide advertising measurement.</p>
        </section>
        <section>
          <h2>Your email and your choices</h2>
          <p>Our signup conversion event does not include your email address or the contents of the signup form. We disable ad personalization signals in the website tag.</p>
          <p>You can manage cookies through your browser settings. Blocking the tag does not prevent you from joining the waitlist.</p>
          <p>Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a> and our <Link href="/launch-updates/privacy">launch updates privacy notice</Link> for how we manage your email.</p>
        </section>
        <section>
          <h2>Questions?</h2>
          <p>Contact <a href="mailto:hello@fieldrush.gg">hello@fieldrush.gg</a>.</p>
        </section>
      </article>
    </main>
  </div>;
}
