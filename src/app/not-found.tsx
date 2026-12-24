import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: { absolute: "Page not found | Com Pors" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const latest = getAllPosts().slice(0, 6);
  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-3xl font-black text-slate-900 tracking-tight">Page not found</h1>
      <p className="mt-3 text-slate-600">
        This page does not exist or has moved. Try the <Link href="/blog/" className="text-blue-700 underline">list of all articles</Link>{" "}
        or one of the latest guides below.
      </p>
      <ul className="mt-6 space-y-2 list-disc pl-6">
        {latest.map((p) => (
          <li key={p.slug}>
            <Link href={`/${p.slug}/`} className="text-blue-700 underline">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
