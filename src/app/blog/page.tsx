import Link from "next/link";
import { coverSrc } from "@/lib/img";
import { getAllPosts } from "@/lib/posts";
import { ArrowRight, Calendar, Clock, BookOpen } from "lucide-react";

export const metadata = {
  title: {
    absolute: "All Articles | Com Pors",
  },
  description: "Every Com Pors article in one list: home networking, remote desktop, PC and Mac fixes, security basics, AI detectors and computer hardware.",
  alternates: {
    canonical: "https://www.compors.com/blog/",
  },
  openGraph: {
    title: "All Articles | Com Pors",
    description: "Every Com Pors article in one list: home networking, remote desktop, PC and Mac fixes, security basics, AI detectors and computer hardware.",
    url: "https://www.compors.com/blog/",
    type: "website",
    images: [
      {
        url: "https://www.compors.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "All Articles | Com Pors",
      },
    ],
  },
};

export default function BlogListPage() {
  const posts = getAllPosts();
  const featuredPosts = posts.slice(0, 6);
  const archivePosts = posts.slice(6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      <div className="border-b border-slate-200 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
              Archive
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              All Articles
            </h1>
          </div>
          <p className="max-w-md text-sm text-slate-500 leading-relaxed">
            Everything we have published, newest first.
          </p>
        </div>

      </div>

      {/* Featured Technical Dispatches */}
      <section className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Most recent
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-blue-400 hover:shadow-xl transition duration-300"
            >
              <div className="h-52 relative overflow-hidden bg-slate-100">
                <img
                  src={coverSrc(post.coverImage, 600)}
                  loading="lazy"
                  decoding="async"
                  alt={post.coverImageAlt || post.title}
                  width={600}
                  height={350}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="absolute top-3 left-3 text-xs font-bold uppercase px-2.5 py-1 rounded bg-white/90 text-blue-700 backdrop-blur-md shadow-xs">
                  {post.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                  <span>{post.date}</span>
                  <span>&bull;</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-bold text-xl text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-3">
                  <Link href={`/${post.slug}/`}>{post.title}</Link>
                </h3>
                <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed mb-6 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
                  <span className="text-slate-700 font-semibold">{post.author.name}</span>
                  <Link
                    href={`/${post.slug}/`}
                    className="text-blue-600 font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1"
                  >
                    Read &rarr;
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Comprehensive Historical Engineering Archive Index */}
      {archivePosts.length > 0 && (
        <section className="border-t border-slate-200 pt-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1">
                Older articles
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Earlier articles
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              {posts.length} articles in total
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {archivePosts.map((post) => (
              <article
                key={post.slug}
                className="p-5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-sm transition flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-bold uppercase text-blue-600 text-[11px]">{post.category}</span>
                    <span>{post.date} &bull; {post.readTime}</span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 group-hover:text-blue-600 transition leading-snug mb-2">
                    <Link href={`/${post.slug}/`}>{post.title}</Link>
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                    {post.excerpt}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-medium">{post.author.name}</span>
                  <Link
                    href={`/${post.slug}/`}
                    className="text-blue-600 font-bold group-hover:translate-x-0.5 transition-transform"
                  >
                    Read &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
