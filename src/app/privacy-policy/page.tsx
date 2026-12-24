import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { pageMeta, CONTACT_EMAIL } from "@/lib/site";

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
          have no accounts, no newsletter, no analytics and no ads, and we set no cookies of our own.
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
        <p>
          Com Pors does not set cookies and does not run analytics or tracking scripts. Our search box works
          inside your browser and does not send what you type to us.
        </p>
        <p>
          If we add analytics or advertising in the future (for example Google Analytics or Google AdSense), we
          will update this page before doing so. Those services use cookies, and the updated policy will say
          which ones and how to opt out.
        </p>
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
