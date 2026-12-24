import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { pageMeta, CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMeta(
  "/terms/",
  "Terms of Use | Com Pors",
  "The terms for using Com Pors: what our guides are and are not, copyright in our articles, outside links, and how to report a problem."
);

export default function TermsPage() {
  return (
    <InfoPage title="Terms of Use" updated="24 December 2026">
      <section>
        <h2>Using this site</h2>
        <p>
          By reading www.compors.com you agree to these terms. If you do not agree, please do not use the site.
        </p>
      </section>

      <section>
        <h2>Information, not professional advice</h2>
        <p>
          Our articles are general guides. Settings, prices and features change, and your device may behave
          differently. Back up your data before changing system, network or security settings. For security,
          legal, compliance or financial decisions, check the official documentation and talk to a qualified
          professional. We are not liable for loss or damage caused by relying on our articles.
        </p>
      </section>

      <section>
        <h2>Copyright</h2>
        <p>
          The text and original graphics on this site belong to Com Pors unless stated otherwise. You may quote
          short passages with a link back to the article. Please do not republish whole articles. Cover photos
          from Unsplash are used under the{" "}
          <a href="https://unsplash.com/license" rel="noopener">
            Unsplash License
          </a>{" "}
          and remain the work of their photographers. Product names and trademarks belong to their owners and
          are used only to identify the products discussed.
        </p>
      </section>

      <section>
        <h2>Outside links</h2>
        <p>
          We link to other websites for sources and further reading. We do not control them and are not
          responsible for their content.
        </p>
      </section>

      <section>
        <h2>Copyright complaints</h2>
        <p>
          If you believe something on this site infringes your copyright, email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the page address, a description of the
          work, and your contact details. We will review it and remove material that infringes.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          We may update these terms. The date at the top shows the latest version. Questions:{" "}
          <Link href="/contact/">contact us</Link>.
        </p>
      </section>
    </InfoPage>
  );
}
