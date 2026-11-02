import Link from "next/link";
import "@/app/fieldrush-privacy.css";

export function FieldrushPrivacyContent() {
  return (
    <div className="fieldrush-privacy-page">
      <a className="fieldrush-privacy-skip" href="#privacy-content">
        Skip to privacy notice
      </a>
      <header className="fieldrush-privacy-header">
        <div className="fieldrush-privacy-shell">
          <Link className="fieldrush-privacy-brand" href="/" aria-label="Fieldrush home">
            Fieldrush
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <a href="mailto:hello@fieldrush.gg">Contact</a>
          </nav>
        </div>
      </header>

      <main id="privacy-content" className="fieldrush-privacy-shell">
        <div className="fieldrush-privacy-intro">
          <p className="fieldrush-privacy-eyebrow">YOUR EMAIL, YOUR CHOICE</p>
          <h1>Launch updates privacy</h1>
          <p className="fieldrush-privacy-lead">
            Signing up saves your email for future Fieldrush launch news. No welcome
            email is sent when you join.
          </p>
          <p className="fieldrush-privacy-updated">Updated October 12, 2026</p>
        </div>

        <article className="fieldrush-privacy-notice" aria-label="Launch updates privacy notice">
          <section aria-labelledby="privacy-scope">
            <h2 id="privacy-scope">What this notice covers</h2>
            <p>
              This notice describes the launch updates signup on fieldrush.gg. It
              covers the information you submit through that form and how we manage
              the resulting email list.
            </p>
          </section>

          <section aria-labelledby="privacy-information">
            <h2 id="privacy-information">What we save and why</h2>
            <p>
              We save your email address, the time you signed up, and which signup
              form you used. We use these details to manage the launch updates list,
              record your signup, and contact you with Fieldrush launch news later.
            </p>
            <p>
              Repeated signups do not create extra copies of your contact or replace
              your original signup details.
            </p>
          </section>

          <section aria-labelledby="privacy-providers">
            <h2 id="privacy-providers">Where the information goes</h2>
            <p>
              We use Supabase to store the email list in our production database.
              Your email and signup details are shared with Supabase for that purpose.
            </p>
            <p>
              The website also processes technical request information to serve the
              site and protect the signup form. The signup route temporarily uses
              a protected hash of your IP address to limit repeated submissions;
              it does not add your IP address to the email list. Our hosting provider may process request
              information as part of operating the website.
            </p>
          </section>

          <section aria-labelledby="privacy-choice">
            <h2 id="privacy-choice">Removing your email</h2>
            <p>
              We keep signup details while managing the launch updates list. You can
              ask us to remove your email by contacting{" "}
              <a href="mailto:hello@fieldrush.gg">hello@fieldrush.gg</a> from the
              address you signed up with.
            </p>
            <p>
              Future launch update emails will include a way to unsubscribe. You can
              also use the contact address above at any time to ask about your signup
              information.
            </p>
          </section>
        </article>

        <div className="fieldrush-privacy-contact">
          <p>For website advertising measurement added November 2, 2026, see our <Link href="/ad-measurement">ad measurement notice</Link>.</p>
          <h2>Need help with your signup?</h2>
          <a href="mailto:hello@fieldrush.gg">Email hello@fieldrush.gg</a>
        </div>
      </main>

      <footer className="fieldrush-privacy-footer">
        <div className="fieldrush-privacy-shell">
          <span>Fieldrush. Every game counts.</span>
          <Link href="/">Back to Fieldrush</Link>
        </div>
      </footer>
    </div>
  );
}
