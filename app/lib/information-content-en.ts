import type { InformationPageCopy, InformationPageKey } from "./information-types";

export const englishInformationPages: Record<InformationPageKey, InformationPageCopy> = {
  privacy: {
    eyebrow: "YOUR DATA",
    title: "Privacy Policy",
    description: "This policy explains what Field collects, why we use it, who we share it with, and the choices available to you.",
    updatedLabel: "Last updated",
    updatedValue: "11 August 2026",
    notice: "Field is currently in private development and Season Zero testing. We do not sell personal data or use it for third-party advertising.",
    sections: [
      {
        id: "scope",
        title: "1. Who this policy covers",
        paragraphs: [
          "This policy applies to field.bh, Field's mobile app, Season Zero applications, match operations, support, recordings, and related Field services in Bahrain.",
          "Field is the controller of the personal data described here unless a different controller is identified when you use a specific service.",
        ],
      },
      {
        id: "data",
        title: "2. Information we collect",
        paragraphs: ["The information we collect depends on how you use Field."],
        bullets: [
          "Waitlist and contact information: name, email, phone number, age, preferred position, participation interest, language, and venue-enquiry details.",
          "Account and profile information: phone number, date of birth, display name, username, profile photo, playing position, clan membership, and settings.",
          "Football activity: bookings, attendance, parties, lineups, results, goals, assists, ratings, rankings, reliability history, reports, appeals, and support requests.",
          "Payment information: charge references, amount, currency, payment status, refunds, and Field Wallet records. Full card details are handled by our payment provider and are not intended to be stored by Field.",
          "Media: match recordings, highlights, clips, titles, privacy settings, and viewing activity.",
          "Technical information: IP address, device and browser details, app diagnostics, security events, and the language preference stored on your device.",
        ],
      },
      {
        id: "use",
        title: "3. How we use information",
        paragraphs: [
          "We use personal data to operate Field, including to create accounts, organize matches, process bookings and payments, verify attendance and results, calculate ratings, show player and clan history, produce recordings, provide support, enforce safety and reliability rules, prevent abuse, and improve the service.",
          "We process data where needed to provide the service you request, comply with law, protect Field and its community, or where you have given consent. You may withdraw consent where consent is the basis for processing, without affecting earlier lawful use.",
        ],
      },
      {
        id: "sharing",
        title: "4. When information is shared",
        paragraphs: ["Field shares only what is reasonably needed to provide and protect the service."],
        bullets: [
          "Other users may see profile, clan, match, rating, ranking, result, and public-clip information according to the product's visibility settings.",
          "Referees and authorized administrators receive match and safety information needed to operate games and review incidents.",
          "Service providers may process data for hosting, database, authentication, communications, payments, video delivery, diagnostics, and app distribution. These currently include Supabase, Vercel, Tap Payments, Twilio, Cloudflare, and Apple where their service is used.",
          "We may disclose information when required by law, to protect people or the service, or as part of a business reorganization subject to appropriate safeguards.",
        ],
      },
      {
        id: "international",
        title: "5. International processing",
        paragraphs: ["Some providers may process or store information outside Bahrain. Where required, Field uses appropriate contractual, technical, or legal safeguards for those transfers."],
      },
      {
        id: "retention",
        title: "6. How long information is kept",
        paragraphs: [
          "We retain information only for as long as reasonably needed to operate accounts, preserve verified match and rating history, resolve disputes, prevent fraud, and meet legal, accounting, or safety obligations.",
          "Waitlist data is kept while pilot recruitment is active and for a reasonable follow-up period. Deletion requests are assessed against records Field must retain, such as payment, audit, moderation, and official match records.",
        ],
      },
      {
        id: "minors",
        title: "7. Younger users",
        paragraphs: ["The Season Zero waitlist accepts applications from age 12. Match eligibility may use a higher minimum age and is shown before booking. Where consent from a parent or guardian is legally required, Field will request it before the relevant participation or processing takes place."],
      },
      {
        id: "choices",
        title: "8. Your choices and rights",
        paragraphs: [
          "Subject to Bahrain law and applicable exceptions, you may request access to your personal data, correction of inaccurate data, blocking or erasure, or object to certain processing. You may also withdraw consent where processing relies on consent.",
          "You can change clip visibility and some profile information in the app. For other requests, contact hello@field.bh. We may need to verify your identity before acting.",
        ],
      },
      {
        id: "security",
        title: "9. Security and changes",
        paragraphs: [
          "We use access controls, environment separation, audit records, encrypted connections, and other reasonable safeguards. No system is completely secure, so please protect your account and tell us promptly about suspected misuse.",
          "We may update this policy as Field develops. Material changes will be dated here and, where appropriate, communicated in the app or before you continue using an affected service.",
        ],
      },
    ],
    contactHeading: "Privacy questions or requests",
    contactBody: "Email hello@field.bh with the subject “Privacy request”. Please do not send passwords, payment card details, or unnecessary identity documents by email.",
  },
  terms: {
    eyebrow: "THE RULES OF PLAY",
    title: "Terms and Conditions",
    description: "These terms govern your access to Field's website, app, organized matches, rankings, recordings, and related services.",
    updatedLabel: "Last updated",
    updatedValue: "11 August 2026",
    notice: "Field is in private development. Season Zero access is limited, and applying to the waitlist does not guarantee selection or commit you to payment.",
    sections: [
      {
        id: "agreement",
        title: "1. Agreement and eligibility",
        paragraphs: [
          "By creating an account, booking a match, or using a Field service, you agree to these terms and the policies shown at checkout or in the app. If you do not agree, do not use the affected service.",
          "You must provide accurate information and meet the age, location, skill, safety, and other eligibility requirements shown for a match. A parent or guardian must approve participation where required by law or Field's match rules.",
        ],
      },
      {
        id: "accounts",
        title: "2. Accounts and access",
        paragraphs: [
          "Keep your login method secure and do not impersonate another person. Staging-only profile switching and test accounts are development tools and are not available in production.",
          "Field may limit applications, invitations, bookings, or features during a private pilot. Accounts and invitations are personal unless Field explicitly says they may be transferred.",
        ],
      },
      {
        id: "matches",
        title: "3. Matches, bookings, and payment",
        paragraphs: [
          "A booking is confirmed only after Field records successful payment or expressly marks the place as confirmed. The app shows the match date, time, venue, price, position or clan, status, and any reliability deposit before confirmation.",
          "Match schedules, venues, opponents, and operational details may change for safety or practical reasons. Field will communicate material changes and apply the refund policy where a match is cancelled or materially affected.",
        ],
      },
      {
        id: "conduct",
        title: "4. Conduct, attendance, and safety",
        paragraphs: [
          "Players, clans, leaders, referees, and guests must act safely and respectfully, follow venue and referee instructions, and avoid violence, harassment, discrimination, cheating, fraud, or deliberate disruption.",
          "Field may record attendance outcomes, reliability strikes, warnings, restrictions, forfeits, suspensions, and bans under the policy attached to the match. Decisions are audited and may be appealed through the available review process.",
          "Football involves physical risk. You are responsible for deciding whether you are fit to participate, using suitable equipment, and following medical advice. Nothing in these terms removes rights or responsibilities that cannot lawfully be excluded.",
        ],
      },
      {
        id: "rankings",
        title: "5. Results, ratings, and rankings",
        paragraphs: [
          "Field may treat referee-verified or administratively reviewed match data as official. Player and clan ratings, divisions, rankings, statistics, and history are product records, not professional certifications, scouting guarantees, or promises of selection.",
          "Field may correct errors, void corrupted results, recalibrate provisional rankings, or preserve an audit trail where evidence requires it. Season Zero rankings may be recalibrated before a later season.",
        ],
      },
      {
        id: "recordings",
        title: "6. Recordings and clips",
        paragraphs: [
          "Where a match is identified as recorded, participation may involve capture of your image, voice, play, and match activity for replay, highlights, moderation, and Field promotion consistent with the privacy notice and any consent required by law.",
          "You may create clips only from footage made available to you and must use them lawfully and respectfully. Do not upload or share content that infringes rights, exposes private information, misleads viewers, or targets another person abusively.",
        ],
      },
      {
        id: "moderation",
        title: "7. Reports and enforcement",
        paragraphs: ["Users may report players, clans, matches, or service issues. Field may investigate, preserve evidence, restrict access, reverse an action, or refer serious matters to a venue or authority. Reports must be honest and made in good faith."],
      },
      {
        id: "ownership",
        title: "8. Field content and service availability",
        paragraphs: [
          "The FIELD name, software, visual identity, official data presentation, and Field-produced materials belong to Field or its licensors. These terms give you a limited, personal right to use the service; they do not transfer ownership.",
          "Private-development features may change, pause, or be withdrawn. We aim to keep Field reliable, but do not promise uninterrupted availability, a particular opponent, a recording for every game, or permanent availability of every clip.",
        ],
      },
      {
        id: "ending",
        title: "9. Suspension, liability, and governing law",
        paragraphs: [
          "Field may suspend or close access for serious or repeated rule breaches, safety risks, fraud, non-payment, legal requirements, or misuse. Where appropriate, we will explain the decision and available review route.",
          "To the extent permitted by law, Field is responsible only for loss reasonably caused by its breach of these terms. Nothing excludes liability that cannot legally be excluded or limits mandatory consumer rights.",
          "These terms are governed by the laws of the Kingdom of Bahrain. Bahrain's courts have jurisdiction, subject to any mandatory consumer dispute process or right that applies.",
        ],
      },
    ],
    contactHeading: "Questions about these terms",
    contactBody: "Email hello@field.bh. The contracting legal entity and commercial-registration details will be shown before Field begins accepting public paid bookings and on applicable checkout or receipt records.",
  },
  refunds: {
    eyebrow: "CANCELLATIONS & MONEY",
    title: "Return and Refund Policy",
    description: "Field sells participation in organized football services rather than physical goods. This policy explains cancellation refunds, deposits, and failed bookings.",
    updatedLabel: "Last updated",
    updatedValue: "11 August 2026",
    notice: "Every paid booking stores the policy version that applied at checkout. A later policy change does not retroactively change that confirmed booking.",
    summary: [
      { label: "24+ hours before kickoff", value: "100% refund", detail: "No cancellation strike under the current standard policy." },
      { label: "10–24 hours before kickoff", value: "50% refund", detail: "A late-cancellation reliability consequence applies." },
      { label: "Less than 10 hours", value: "No refund", detail: "Very-late cancellation consequences apply." },
      { label: "Field or venue cancellation", value: "100% refund", detail: "No reliability strike for the affected player or clan." },
    ],
    sections: [
      {
        id: "scope",
        title: "1. What this policy covers",
        paragraphs: [
          "This policy covers paid solo bookings, clan match fees, conditional reliability deposits, and other match charges shown by Field. There is no physical product to return.",
          "The exact refund, reliability consequence, and deposit outcome is shown before a user confirms cancellation and is calculated using Field's server time in Bahrain.",
        ],
      },
      {
        id: "standard",
        title: "2. Standard player and clan cancellations",
        paragraphs: [
          "Under the current standard policy, cancelling at least 24 hours before kickoff returns 100% of the base match fee. Cancelling from 10 hours up to 24 hours before kickoff returns 50%. Cancelling less than 10 hours before kickoff, after kickoff, or not attending returns 0% of the base fee.",
          "Solo and clan consequences are calculated separately, but the standard refund percentages are currently the same. The app shows any strikes or forfeit effect before cancellation.",
        ],
      },
      {
        id: "field-cancellation",
        title: "3. Field, venue, or administrative cancellation",
        paragraphs: [
          "If Field or the venue cancels a match and the player or clan is not at fault, the affected base fee is refunded in full and no reliability strike applies. An administrator may also approve a full refund when resolving missing or disputed match data.",
          "If a match is stopped, forfeited, abandoned, or disputed because of participant conduct, the reviewed outcome and the policy attached to that match determine the refund.",
        ],
      },
      {
        id: "deposits",
        title: "4. Reliability deposits",
        paragraphs: [
          "A conditional reliability deposit may be charged when a player or clan reaches the active-strike threshold. The deposit is separate from the base match fee and is clearly itemized before payment.",
          "Under the current policy, an eligible on-time player receives the deposit back as Field Wallet credit after the match is settled. Clan deposits return after an eligible clean completion. Late attendance, specified late cancellations, forfeits, or no-shows may forfeit the deposit. The checkout and cancellation preview show the exact outcome.",
        ],
      },
      {
        id: "failed-booking",
        title: "5. Payment received but booking not completed",
        paragraphs: [
          "If payment succeeds but Field cannot finalize the booking, the transaction is marked for reconciliation. Field will either confirm the intended booking safely or issue the amount due back without charging the user twice.",
          "Keep the payment reference and contact hello@field.bh if the status remains unresolved. Do not repeat payment unless the app clearly confirms that the earlier attempt failed or expired.",
        ],
      },
      {
        id: "destination",
        title: "6. Refund destination and timing",
        paragraphs: [
          "Policy refunds are currently credited to Field Wallet unless Field states otherwise or applicable law requires another method. Processor reversals or payment corrections may return to the original payment method.",
          "Field Wallet credits normally appear after the match or cancellation is finalized. Original-method timing depends on the payment provider and bank. The app or support team will show whether a refund is pending, completed, or needs attention.",
        ],
      },
      {
        id: "review",
        title: "7. Questions, errors, and appeals",
        paragraphs: [
          "If you believe attendance, cancellation time, payment, or refund data is wrong, report it through Field support with the match and payment reference. Reliability appeals must be submitted within the window shown in the app; the current standard window is 48 hours.",
          "An approved refund continues processing while a related match-data dispute is reviewed. This policy does not limit any mandatory right available under Bahrain consumer law.",
        ],
      },
    ],
    contactHeading: "Need help with a refund?",
    contactBody: "Email hello@field.bh with your account phone number, match, and payment reference. Never email a full card number, PIN, CVV, or OTP.",
  },
  pricing: {
    eyebrow: "CLEAR PRICES",
    title: "Prices for Field services",
    description: "The current Season Zero prices below match Field's configured standard charges. Your checkout always shows the exact total before payment.",
    updatedLabel: "Price list updated",
    updatedValue: "11 August 2026",
    notice: "All prices are in Bahraini dinars (BHD). Applying to the waitlist is free and does not commit you to payment.",
    summary: [
      { label: "Solo match", value: "3.000 BHD", detail: "Per player, per match." },
      { label: "Clan match", value: "20.000 BHD", detail: "Per clan, per match. Each clan pays its own fee." },
      { label: "Field account and waitlist", value: "Free", detail: "No application, account, clan-creation, or ranking fee." },
      { label: "Match replay and highlights", value: "Included", detail: "No extra fee when recording is available for that match." },
    ],
    sections: [
      {
        id: "standard",
        title: "1. Standard match fees",
        paragraphs: [
          "A standard solo place costs 3.000 BHD. A standard clan fixture costs 20.000 BHD for each participating clan, so two clans pay 40.000 BHD in total.",
          "A specific match may be free, promotional, discounted, or use a different venue-specific price. Any different amount is shown on that match and at checkout before you commit.",
        ],
      },
      {
        id: "included",
        title: "2. What the match fee includes",
        paragraphs: [
          "The match fee covers the organized Field match shown in the booking: scheduling, match operations, referee or Field Host management where assigned, verified result handling, rating and history updates, and replay or highlights where recording is available.",
          "A recording is not guaranteed for every match. If a match is not identified as recorded, the fee does not include a recording service.",
        ],
      },
      {
        id: "deposit",
        title: "3. Conditional reliability deposit",
        paragraphs: ["The standard booking price does not include a reliability deposit unless the player or clan has reached the policy threshold. The current threshold is 2 active strikes and the deposit is 20% of the base fee."],
        bullets: [
          "Solo deposit when required: 0.600 BHD, making the standard checkout total 3.600 BHD.",
          "Clan deposit when required: 4.000 BHD, making that clan's standard checkout total 24.000 BHD.",
          "The deposit outcome follows the Return and Refund Policy and is itemized before payment.",
        ],
      },
      {
        id: "discounts",
        title: "4. Discounts and replacement places",
        paragraphs: ["Where Field offers an eligible last-minute replacement place, the current standard replacement discount is 50% of the base match fee. The offered price appears before booking and may not be available for every opening."],
      },
      {
        id: "payments",
        title: "5. Payment methods and extra charges",
        paragraphs: [
          "Field may offer Apple Pay, BenefitPay, Visa, and Mastercard depending on device, provider approval, and availability. Field does not add a separate surcharge merely because you choose one supported payment method.",
          "The final checkout total is the amount Field will request. Any applicable tax or other mandatory amount will be included or separately identified before payment; Field will not add an undisclosed fee afterward.",
        ],
      },
      {
        id: "venues",
        title: "6. Venue partnerships",
        paragraphs: ["Venue partnerships are business-to-business arrangements with no single public price. Scope, pitch hours, responsibilities, and fees are agreed in writing before either side is committed. Contact hello@field.bh for a proposal."],
      },
      {
        id: "changes",
        title: "7. Price changes",
        paragraphs: ["Field may change future prices as Season Zero develops. A change does not alter a paid confirmed booking. The match card and checkout are authoritative for the booking you are about to make."],
      },
    ],
    contactHeading: "Questions about a price?",
    contactBody: "Email hello@field.bh before paying if the match card and checkout do not agree. Include the match name and date, but do not send payment card details.",
  },
};
