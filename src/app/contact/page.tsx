import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { pageMeta, CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMeta(
  "/contact/",
  "Contact Com Pors",
  "Email Com Pors about a correction, a question on one of our guides, a copyright issue or anything else about the site."
);

export default function ContactPage() {
  return (
    <InfoPage title="Contact us" intro={<p>The quickest way to reach us is by email.</p>}>
      <section>
        <p className="text-lg">
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold">
            {CONTACT_EMAIL}
          </a>
        </p>
        <p>We read every message and usually reply within a few days.</p>
      </section>

      <section>
        <h2>What to include</h2>
        <ul>
          <li>
            <strong>Corrections:</strong> the page address, the sentence that is wrong, and a link to a source that
            shows the right information. We fix confirmed errors and note the change on the article.
          </li>
          <li>
            <strong>Questions about a guide:</strong> your device, operating system and what you already tried.
            We cannot offer one-to-one tech support, but good questions often become updates to the article.
          </li>
          <li>
            <strong>Copyright or legal notices:</strong> the page address and the material concerned. See our{" "}
            <Link href="/terms/">terms</Link>.
          </li>
        </ul>
      </section>

      <section>
        <h2>What we do not accept</h2>
        <p>
          We do not sell guest posts, sponsored articles or links, so please do not send those offers.
        </p>
      </section>
    </InfoPage>
  );
}
