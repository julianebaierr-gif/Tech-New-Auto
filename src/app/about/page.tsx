import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { pageMeta, CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMeta(
  "/about/",
  "About Com Pors",
  "What Com Pors covers, who runs it, how articles are written and checked, and how to reach us with a question or a correction."
);

export default function AboutPage() {
  return (
    <InfoPage
      title="About Com Pors"
      intro={
        <p>
          Com Pors is a small, independent website that explains everyday technology in plain English: how your
          home network works, how to connect to a computer remotely and keep it safe, why a laptop slows down,
          what RAM and algorithms actually are, how AI tools work and where they fall short, and the IT basics a
          small business needs.
        </p>
      }
    >
      <section>
        <h2>Who writes it</h2>
        <p>
          The site is run by a small team and published under the name &ldquo;Com Pors Team&rdquo;. We do not
          use invented author personas or stock photos of people. If an article is ever written or reviewed by a
          named person, their real name will appear on it.
        </p>
      </section>

      <section>
        <h2>How articles are written</h2>
        <p>
          Some of our articles were first drafted with the help of AI writing tools. Before an article stays on
          the site it is edited, cut down to what is useful, and checked against primary sources such as the
          vendor&rsquo;s own documentation (Microsoft, Apple, Google, Intel), standards bodies (NIST, IEEE, IETF)
          and the tool makers&rsquo; published statements. Where a fact can change, such as a price or a
          feature, we say when it was checked and link to the source.
        </p>
        <p>
          We do not run our own test lab and we do not publish benchmark numbers we have not measured. When a
          figure appears in an article, it comes from a cited source.
        </p>
        <p>
          The full rules are on our <Link href="/editorial-policy/">editorial policy</Link> page.
        </p>
      </section>

      <section>
        <h2>Money and independence</h2>
        <p>
          Nobody pays us to cover a product, and articles contain no paid links. If we add advertising in the
          future, ads will be clearly separate from articles and the <Link href="/privacy-policy/">privacy
          policy</Link> will be updated first.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Found a mistake or have a question? Email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use the{" "}
          <Link href="/contact/">contact page</Link>.
        </p>
      </section>
    </InfoPage>
  );
}
