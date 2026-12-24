import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { pageMeta, CONTACT_EMAIL, GA_MEASUREMENT_ID, ADSENSE_CLIENT } from "@/lib/site";

export const metadata = pageMeta(
  "/privacy-policy/",
  "Privacy Policy | Com Pors",
  "What data Com Pors and its hosting provider collect when you visit, which third parties load content on our pages, and how to contact us."
);

export default function PrivacyPolicyPage() {
  return (
    <InfoPage
      title="Privacy Policy"
      updated="24 December 2026"
      intro={
        <p>
          This page explains what happens to your data when you read www.compors.com. The short version: we
          have no accounts and no newsletter, and the cookies section below lists every third-party service that may set cookies.
        </p>
      }
    >
      <section>
        <h2>Hosting and server logs</h2>
        <p>
          The site is hosted by Vercel Inc. When your browser requests a page, Vercel&rsquo;s servers
          automatically process technical data such as your IP address, browser type, the page requested, the
          referring page and the time of the request. Vercel uses this to deliver the site, keep it secure and
          stop abuse. We do not use these logs to identify readers. Vercel&rsquo;s own handling of this data is
          described in the{" "}
          <a href="https://vercel.com/legal/privacy-policy" rel="noopener">
            Vercel privacy policy
          </a>
          .
        </p>
      </section>

      <section>
        <h2>Third-party content on our pages</h2>
        <p>
          Many article cover photos are loaded directly from Unsplash (images.unsplash.com). When a page shows
          one of these photos, your browser connects to Unsplash, which receives your IP address and browser
          details as part of that request. See the{" "}
          <a href="https://unsplash.com/privacy" rel="noopener">
            Unsplash privacy policy
          </a>
          .
        </p>
        <p>Articles also link to outside websites. Their privacy practices are their own.</p>
      </section>

      <section>
        <h2>Cookies and analytics</h2>
        {GA_MEASUREMENT_ID ? (
          <p>
            We use Google Analytics to count visits and see which articles are read, so we know what to improve.
            Google Analytics sets cookies (such as <code>_ga</code>) and collects information like the pages you
            view, how long you stay, your approximate location, device and browser. IP addresses are not stored by
            Google Analytics 4. We do not use it to identify you. You can opt out with Google&rsquo;s{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">browser add-on</a>. See{" "}
            <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">
              how Google uses data from sites that use its services
            </a>
            .
          </p>
        ) : (
          <p>Com Pors does not run analytics or tracking scripts.</p>
        )}
        <p>Our search box works inside your browser and does not send what you type to us.</p>
      </section>

      <section>
        <h2>Advertising</h2>
        {ADSENSE_CLIENT ? (
          <>
            <p>
              We show adverts through Google AdSense. Third-party vendors, including Google, use cookies to serve ads
              based on your previous visits to this and other websites. Google&rsquo;s advertising cookies enable it
              and its partners to serve ads to you based on your visits to this site and/or other sites on the
              internet.
            </p>
            <p>
              You can opt out of personalised advertising in Google&rsquo;s{" "}
              <a href="https://adssettings.google.com/" rel="noopener">Ads Settings</a>, or opt out of some
              third-party vendors&rsquo; use of cookies for personalised advertising at{" "}
              <a href="https://www.aboutads.info/choices/" rel="noopener">www.aboutads.info</a>. Visitors in the
              EEA, UK and Switzerland are asked for consent, through Google&rsquo;s consent message, before
              personalised ads are shown to them.
            </p>
          </>
        ) : (
          <p>
            The site currently shows no adverts. If we add advertising (for example Google AdSense), this section will
            be updated first to explain the cookies involved and how to opt out.
          </p>
        )}
      </section>

      <section>
        <h2>Email</h2>
        <p>
          If you email us, we keep your message and email address only for as long as we need them to reply and
          to keep a record of corrections. We do not add you to any mailing list or share your address.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>
          Depending on where you live (for example under the GDPR in the EU and UK or the CCPA in California),
          you may have the right to ask what personal data we hold about you, to have it corrected or deleted,
          and to object to its use. Because we collect so little, in practice this usually means emails you have
          sent us. Contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>

      <section>
        <h2>Children</h2>
        <p>The site is not aimed at children under 13 and we do not knowingly collect data from them.</p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          When this policy changes, the date at the top changes too. See also our{" "}
          <Link href="/terms/">terms of use</Link>.
        </p>
      </section>
    </InfoPage>
  );
}
