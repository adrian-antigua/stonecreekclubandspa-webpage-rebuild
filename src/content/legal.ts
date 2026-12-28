/**
 * Privacy, Terms, Cookies and Accessibility: DRAFTS for Stone Creek Club & Spa and its
 * counsel to review. Statements about how this website works are facts about this build
 * (forms emailed to staff through Resend, Vercel hosting, embeds, consent-based analytics). Reviewed 2026-12-23
 * against the live HubSpot site, which had no privacy or cookie policy and loaded analytics, ad
 * and HubSpot tracking without asking; the rebuild loads only GA4, and only after consent.
 * Updated 2026-12-28 when the club chose to stop using HubSpot: forms now go to staff by email.
 * Business and legal decisions are left as [TBD: …] and
 * render highlighted, so nothing is published as the club's position until it says so.
 */
import { analytics } from "./analytics";
import { smsOptIn } from "./forms";
import { fullAddress, site } from "./site";

export type LegalBlock = string | { list: string[] };
export type LegalSection = { heading: string; id?: string; blocks: LegalBlock[] };
export type LegalDoc = {
  title: string;
  emphasis: string;
  /** Short line for search results and the page intro. */
  summary: string;
  updated: string;
  sections: LegalSection[];
};

const LAST_UPDATED = "December 28, 2026";
const legalName = "Stone Creek Club & Spa, LLC";
const contactLine = `${legalName}, ${fullAddress} · ${site.phones.main.display} · ${site.email}`;

export const draftNotice =
  "Draft for review by Stone Creek Club & Spa and its legal counsel. Highlighted items need the club’s input before launch.";

export const privacyPolicy: LegalDoc = {
  title: "Privacy",
  emphasis: "Policy.",
  summary: "What information this website collects, how it is used and shared, and the choices you have.",
  updated: LAST_UPDATED,
  sections: [
    {
      heading: "Who we are",
      blocks: [
        `This website is operated by ${legalName} (“Stone Creek,” “we,” “us”), ${fullAddress}. This policy covers stonecreekclubandspa.com. Your membership, spa bookings and other club services are also governed by the agreements you sign with us.`,
      ],
    },
    {
      heading: "Information you give us",
      blocks: [
        "We collect only what you choose to send through the forms on this site:",
        {
          list: [
            "Tour, membership and general inquiries: name, email, phone number, your interests and how you heard about us.",
            "Employment applications: contact details, address, work history, references, education, availability, desired salary, answers to eligibility questions (including age, U.S. citizenship and criminal history) and a résumé if you attach one.",
            "Email updates, only if you tick the optional box on a form.",
          ],
        },
        "Court reservations, Member Login, spa bookings and spa group inquiries happen on our providers’ own sites (Club Automation, Mindbody and Microsoft Forms), not through forms on this website.",
        "Please do not send health, payment or other sensitive information through website forms.",
      ],
    },
    {
      heading: "Information collected automatically",
      blocks: [
        analytics.enabled
          ? "If you accept analytics cookies in the banner, we use Google Analytics to measure how visitors use this website (for example pages viewed, time on page, device type and approximate location). Google Analytics is not loaded and sets no cookies unless you accept, and you can withdraw consent at any time under “Cookie settings”. We do not use advertising cookies. Your consent choice is stored in your browser."
          : "This website does not use analytics, advertising or tracking cookies.",
        "Like any website, our hosting provider, Vercel, records basic technical information (such as IP address, browser type and the pages requested) in server logs to deliver and protect the site. [TBD: log retention period.]",
        "Some pages include content from other companies. See our Cookie Policy for how those services work.",
      ],
    },
    {
      heading: "How we use information",
      blocks: [
        {
          list: [
            "To answer your inquiry and schedule tours, appointments and court time.",
            "To review employment applications and contact applicants.",
            "To send email updates if you asked for them. You can unsubscribe at any time.",
            "To send text messages if you agreed to receive them (see Text messages below).",
            "To operate, secure and improve the website, and to meet legal obligations.",
          ],
        },
      ],
    },
    {
      heading: "How we share information",
      blocks: [
        "We share information only with service providers that help us run the club and this website, and only for that purpose. For this website they are:",
        {
          list: [
            "Resend, which delivers the forms on this site to our staff by email.",
            "Perch, where we manage our events calendar. The Events page shows events and images from Perch; your browser doesn’t connect to Perch unless you follow a link to it.",
            "[TBD: club to name its email provider, where staff receive and keep form submissions.]",
            "Vercel, which hosts this website.",
            "Google, for Google Analytics if you accept analytics cookies, and for the embedded map and videos.",
            "Club Automation (Member Login and court reservations), Mindbody (spa booking and gift cards) and Microsoft Forms (spa group booking inquiries), on their own sites when you follow a link there.",
          ],
        },
        "[TBD: club to add any other providers that receive this information.] We may also disclose information when required by law or to protect our members, staff and property.",
        "[TBD: club to confirm] We do not sell your personal information and do not share it for targeted advertising.",
      ],
    },
    {
      heading: "Text messages",
      id: "text-messages",
      blocks: smsOptIn
        ? [
            "If you check the text-message box on a form, you agree that Stone Creek Club & Spa may send recurring automated text messages to the mobile number you gave, including replies to your request and club news and offers. Consent is not a condition of membership or any purchase. Message frequency varies, and message and data rates may apply.",
            "Reply STOP to any message to stop receiving texts, or HELP for help. You can also contact us below.",
            "We do not sell, rent or share your mobile number or your text-message consent with third parties or affiliates for their own marketing. We share it only with the messaging provider that sends texts for us. [TBD: name the SMS provider; counsel to confirm wording.]",
          ]
        : [
            "Forms on this website do not sign you up for text messages. If we offer text messages, we will ask for your consent separately and update this section first.",
          ],
    },
    {
      heading: "How long we keep it",
      blocks: ["[TBD: retention periods for inquiries, unsuccessful employment applications and email lists.]"],
    },
    {
      heading: "Security",
      blocks: [
        "The site is served over an encrypted (HTTPS) connection. No method of transmission or storage is completely secure, but we take reasonable steps to protect the information you send us. [TBD: describe internal access controls.]",
      ],
    },
    {
      heading: "Children",
      blocks: [
        "This website is intended for adults. Information about children’s programs, such as Pebble Creek childcare, is collected from parents and guardians. We do not knowingly collect personal information online from children under 13; if you believe a child has sent us information, contact us and we will delete it.",
      ],
    },
    {
      heading: "Your choices",
      blocks: [
        "You can ask us to see, correct or delete the personal information you sent through this website, or to stop sending you email, by contacting us below. [TBD: counsel to confirm any additional state privacy rights and response timelines that apply.]",
      ],
    },
    {
      heading: "Changes and contact",
      blocks: [
        "We will post any changes to this policy on this page and update the date above.",
        `Questions: ${contactLine}.`,
      ],
    },
  ],
};

export const termsOfUse: LegalDoc = {
  title: "Terms of",
  emphasis: "Use.",
  summary: "The rules for using this website, including health, pricing and intellectual property notices.",
  updated: LAST_UPDATED,
  sections: [
    {
      heading: "Using this website",
      blocks: [
        `By using stonecreekclubandspa.com you agree to these terms. The site is operated by ${legalName}. If you do not agree, please do not use the site.`,
      ],
    },
    {
      heading: "Information on this site",
      blocks: [
        "Rates, enrollment fees, hours, class schedules, menus, instructors and programs are provided for general information and can change without notice. Please confirm details with the club, the Stone Creek Member App or your membership agreement before relying on them. Submitting a form is a request, not a confirmed booking, reservation or offer of employment.",
        "Membership is governed by your signed membership agreement, which controls if it conflicts with anything on this website.",
      ],
    },
    {
      heading: "Health and fitness",
      blocks: [
        "Content about exercise, classes, spa treatments and nutrition is general information, not medical advice. Consult your physician before beginning an exercise program or treatment, especially if you are pregnant or have a medical condition. Individual results vary.",
      ],
    },
    {
      heading: "Photos, logos and content",
      blocks: [
        "The text, photographs, video, logos and design of this site are owned by or licensed to Stone Creek Club & Spa and are protected by copyright and trademark law. You may view and share pages for personal, non-commercial use; you may not copy, modify or republish site content without our written permission.",
        "Other names and marks belong to their owners and are used for identification only, including Les Mills class names (BODYPUMP™, BODYCOMBAT™, BODYBALANCE™), Stages Cycling, PJ’s Coffee of New Orleans, and Top Workplaces / The Times-Picayune.",
        `If you believe content on this site infringes your rights, contact us at ${site.email} with details and we will review it promptly.`,
      ],
    },
    {
      heading: "Reviews and testimonials",
      blocks: [
        "Quotes from members and guests are their own words and experiences, shown with attribution. They are not a promise of any particular result. Photos shown beside quotes are of the club and are not necessarily of the person quoted.",
      ],
    },
    {
      heading: "Text messages",
      id: "text-messages",
      blocks: [
        smsOptIn
          ? "Text messages are sent only to people who opt in on a form. By opting in you agree to receive recurring automated texts from Stone Creek Club & Spa about your request and club news and offers. Consent is not a condition of membership or any purchase. Message frequency varies. Message and data rates may apply. Reply STOP to cancel and HELP for help. Carriers are not liable for delayed or undelivered messages. See our Privacy Policy for how we handle your number. [TBD: counsel to confirm.]"
          : "Forms on this website do not sign you up for marketing text messages. See our Privacy Policy.",
      ],
    },
    {
      heading: "Other websites",
      blocks: [
        "Links to Member Login and court reservations (Club Automation), spa booking (Mindbody), social media, maps and video services take you to sites we do not control. Their own terms and privacy policies apply.",
      ],
    },
    {
      heading: "Acceptable use",
      blocks: [
        "Do not misuse the site: no attempts to break in or disrupt it, no automated scraping of personal information, and no submissions that are false, unlawful or contain malicious code.",
      ],
    },
    {
      heading: "Disclaimers and liability",
      blocks: [
        "[TBD: counsel to provide disclaimer of warranties and limitation of liability language.]",
      ],
    },
    {
      heading: "Governing law and changes",
      blocks: [
        "[TBD: counsel to confirm governing law and venue.] We may update these terms by posting a new version on this page.",
        `Contact: ${contactLine}.`,
      ],
    },
  ],
};

export const cookiePolicy: LegalDoc = {
  title: "Cookie",
  emphasis: "Policy.",
  summary: analytics.enabled
    ? "With your consent, this site uses Google Analytics cookies. Here is what they do, and what the embedded video and map services do."
    : "This site sets no cookies of its own. Here is what the embedded video and map services do.",
  updated: LAST_UPDATED,
  sections: [
    {
      heading: "Our own cookies",
      blocks: [
        ...(analytics.enabled
          ? [
              "We use Google Analytics only if you choose “Accept” in the cookie banner. It then sets first-party cookies named _ga and _ga_<ID> that distinguish visitors and sessions; they last up to two years. If you choose “Decline”, Google Analytics is not loaded and these cookies are not set.",
              "Your choice is stored in your browser’s local storage (not a cookie) so we don’t ask again. Change it any time with “Cookie settings” at the bottom of every page; withdrawing consent deletes the analytics cookies on this site.",
              "We do not use advertising or social-media tracking cookies.",
            ]
          : [
              "This website does not set any cookies of its own and does not use analytics, advertising or social-media tracking. Because of that, we do not show a cookie banner.",
            ]),
      ],
    },
    {
      heading: "Embedded services",
      blocks: [
        {
          list: [
            "Videos are embedded with YouTube’s privacy-enhanced mode (youtube-nocookie.com). YouTube does not store cookies for a video until you choose to play it. Once you press play, Google’s privacy policy applies.",
            "The map on the About and Contact pages is provided by Google Maps, which may set cookies when the map loads. Google’s privacy policy applies.",
            "The forms on this site, including the employment application, are sent from our own server and set no cookies.",
          ],
        },
      ],
    },
    {
      heading: "Sites we link to",
      blocks: [
        "Member Login and court reservations (Club Automation), spa booking (Mindbody), event RSVPs and calendars (Perch, Microsoft Forms, Google Calendar), Instagram, Facebook and LinkedIn are separate websites with their own cookie practices, which apply once you follow a link there.",
      ],
    },
    {
      heading: "Managing cookies",
      blocks: [
        "You can block or delete cookies in your browser settings. Blocking cookies may stop embedded videos or the map from working.",
      ],
    },
    {
      heading: "If this changes",
      blocks: [
        "If we add other analytics or advertising tools, we will update this policy first and ask for your consent where required.",
      ],
    },
  ],
};

export const accessibilityStatement: LegalDoc = {
  title: "Accessibility",
  emphasis: "Statement.",
  summary: "Our commitment to an accessible website, what we test for, known limitations and how to reach us.",
  updated: LAST_UPDATED,
  sections: [
    {
      heading: "Our commitment",
      blocks: [
        "Stone Creek Club & Spa wants everyone to be able to use this website, including people who rely on screen readers, keyboard navigation, captions, magnification or other assistive technology. [TBD: club to approve this commitment.]",
      ],
    },
    {
      heading: "Standard",
      blocks: [
        "We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA, which includes WCAG 2.1 Level AA.",
      ],
    },
    {
      heading: "What we have done",
      blocks: [
        {
          list: [
            "Descriptive text alternatives for images, and labels for every form field.",
            "Full keyboard access, a skip-to-content link and visible focus outlines.",
            "Color contrast checked against AA, including text over photographs and video.",
            "A pause control on background video, and reduced motion for visitors who request it in their device settings.",
            "Layouts that reflow to small screens and 400% zoom without sideways scrolling.",
            "Automated testing with axe-core plus manual keyboard testing, last performed December 2026.",
          ],
        },
      ],
    },
    {
      heading: "Known limitations",
      blocks: [
        {
          list: [
            "Some videos currently rely on YouTube’s automatic captions, which may contain errors. [TBD: publish corrected captions.]",
            "Member Login (Club Automation), spa booking (Mindbody), Google Maps and YouTube are provided by other companies; we do not control their accessibility.",
          ],
        },
      ],
    },
    {
      heading: "Feedback and assistance",
      blocks: [
        `If anything on this site is difficult to use, please tell us and we will help you get the information or service another way. Call ${site.phones.main.display}, email ${site.email}, or visit us at ${fullAddress}. [TBD: target response time.]`,
      ],
    },
  ],
};
