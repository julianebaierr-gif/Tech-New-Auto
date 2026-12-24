import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { pageMeta, CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMeta(
  "/editorial-policy/",
  "Editorial Policy | Com Pors",
  "How Com Pors chooses topics, uses AI writing tools, checks facts against primary sources, handles corrections and keeps articles up to date."
);

export default function EditorialPolicyPage() {
  return (
    <InfoPage
      title="Editorial Policy"
      updated="24 December 2026"
      intro={<p>These are the rules every article on Com Pors has to meet.</p>}
    >
      <section>
        <h2>What we write about</h2>
        <p>
          We cover questions people actually ask about their own technology: home networking, remote access,
          PC and Mac problems, computer hardware, security, AI tools, and the IT that small businesses and IT careers depend on.
          We would rather publish fewer, better articles than chase every search term.
        </p>
      </section>

      <section>
        <h2>Use of AI tools</h2>
        <p>
          In December 2026 every article on the site was rewritten, with the help of AI tools, and its facts checked against primary sources, replacing
          earlier drafts that had been produced largely with AI tools. AI writing tools may still be used to help draft articles. A draft is a starting point, not a finished
          article. Before publishing we edit the text, remove filler and anything we cannot support with a
          source, and check every technical claim. We do not publish AI output unedited and we do not use AI to
          invent quotes, reviews, test results or authors.
        </p>
      </section>

      <section>
        <h2>Sources and facts</h2>
        <ul>
          <li>Technical claims are checked against primary sources: vendor documentation, standards documents and official announcements.</li>
          <li>Numbers (prices, limits, speeds, dates) come from a cited source. We do not make up statistics.</li>
          <li>We do not claim hands-on testing unless we did the test, and we say how it was done.</li>
          <li>Where a fact is likely to change, we say so and link to the page that will stay current.</li>
        </ul>
      </section>

      <section>
        <h2>Bylines</h2>
        <p>
          Articles are published as &ldquo;Com Pors Team&rdquo;. We do not use invented names or stock photos
          to make articles look as if they were written by someone they were not.
        </p>
      </section>

      <section>
        <h2>Corrections and updates</h2>
        <p>
          If you find an error, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Confirmed errors
          are fixed, and articles show the date they were last updated. We remove or merge articles that are no
          longer accurate or useful rather than leaving them online.
        </p>
      </section>

      <section>
        <h2>Independence</h2>
        <p>
          We do not accept payment for coverage, sponsored posts or paid links. See{" "}
          <Link href="/about/">About</Link> for more on how the site is run.
        </p>
      </section>
    </InfoPage>
  );
}
