import Link from "next/link";
import { coverSrc } from "@/lib/img";
import { getAllPosts } from "@/lib/posts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.compors.com/",
  },
  openGraph: {
    url: "https://www.compors.com/",
    title: "Com Pors | Tech Guides for Networking, PCs and Security",
    description: "Independent tech journalism reporting on emerging AI models, software architecture, semiconductors, cybersecurity, and future computing.",
    type: "website",
    images: [
      {
        url: "https://www.compors.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Com Pors",
      },
    ],
  },
};

export default function HomePage() {
  const posts = getAllPosts();
  const leadPost = posts[0];
  const sideArticles = posts.slice(1, 7);

  // Group by category for magazine sections
  const aiPosts = posts.filter(p => p.category.toLowerCase().includes("ai") || p.category.toLowerCase().includes("artificial") || p.category.toLowerCase().includes("agent")).slice(0, 3);
  const webPosts = posts.filter(p => p.category.toLowerCase().includes("web") || p.category.toLowerCase().includes("software")).slice(0, 3);
  const hardwarePosts = posts.filter(p => p.category.toLowerCase().includes("hardware") || p.category.toLowerCase().includes("quantum") || p.category.toLowerCase().includes("semiconductor")).slice(0, 3);
  const generalPosts = posts.slice(4, 10);

  return (
    <div className="space-y-12">

      {/* 1. LATEST STORIES (Pattern A: Big Lead Feature + Side Stories) */}
      <section>
        <div className="section-line flex items-center justify-between">
          <h1 className="section-tag-box">Latest articles</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Big Lead Article */}
          {leadPost && (
            <article className="lg:col-span-7 bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition duration-300 flex flex-col group">
              <div className="h-72 sm:h-96 relative overflow-hidden bg-slate-100 aspect-16/9">
                <img
                  src={coverSrc(leadPost.coverImage, 800)}
                  srcSet={`${coverSrc(leadPost.coverImage, 480)} 480w, ${coverSrc(leadPost.coverImage, 800)} 800w`}
                  sizes="(max-width: 1024px) 100vw, 800px"
                  alt={leadPost.coverImageAlt || leadPost.title}
                  width={800}
                  height={450}
                  // @ts-ignore
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
                  {leadPost.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 group-hover:text-blue-600 transition leading-snug mb-3">
                  <Link href={`/${leadPost.slug}/`}>{leadPost.title}</Link>
                </h2>
                {(() => {
                  const content = leadPost.content || "";
                  const pMatch = content.match(/<p>([\s\S]*?)<\/p>/);
                  const rawText = pMatch
                    ? pMatch[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
                    : content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
                  const sentences = rawText.split(/\.\s+/);
                  let leadSnippet = "";
                  if (sentences.length >= 2) {
                    leadSnippet = `${sentences[0]}. ${sentences[1].replace(/\.+$/, "")}.`;
                  } else if (sentences.length === 1 && sentences[0]) {
                    leadSnippet = `${sentences[0].replace(/\.+$/, "")}.`;
                  } else {
                    leadSnippet = leadPost.excerpt;
                  }

                  return (
                    <div className="space-y-3 mb-6">
                      <p className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed">
                        {leadPost.excerpt}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed border-l-2 border-blue-500 pl-3">
                        {leadSnippet}
                      </p>
                    </div>
                  );
                })()}
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100 text-xs text-slate-600">
                  <span>By <strong className="text-slate-900 font-semibold">{leadPost.author.name}</strong></span>
                  <span className="font-medium text-slate-600">{leadPost.date}</span>
                </div>
              </div>
            </article>
          )}

          {/* Mini Side List */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {sideArticles.map((post) => (
              <article
                key={post.slug}
                className="bg-white p-3.5 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition flex items-center gap-4 group"
              >
                <div className="w-24 h-20 shrink-0 rounded-lg overflow-hidden bg-slate-100">
                  <img
                    src={coverSrc(post.coverImage, 200)}
                    loading="lazy"
                    decoding="async"
                    alt={post.coverImageAlt || post.title}
                    width={96}
                    height={80}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-bold uppercase text-blue-600 block mb-1">
                    {post.category}
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-600 transition line-clamp-2 leading-snug mb-1">
                    <Link href={`/${post.slug}/`}>{post.title}</Link>
                  </h3>
                  <span className="text-[11px] font-medium text-slate-600">{post.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ARTIFICIAL INTELLIGENCE & AGENTS */}
      <section>
        <div className="section-line flex items-center justify-between">
          <span className="section-tag-box">Artificial Intelligence &amp; Computing</span>
          <Link href="/category/artificial-intelligence/" className="text-xs font-bold text-blue-600 hover:underline">
            More AI articles &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {(() => {
            const list = aiPosts.length > 0 ? aiPosts : generalPosts.slice(0, 3);
            const featured = list[0];
            const secondary = list.slice(1);
            return (
              <>
                {featured && (
                  <article className="md:col-span-6 bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-500 hover:shadow-lg transition flex flex-col group">
                    <div className="h-52 relative overflow-hidden bg-slate-100">
                      <img
                        src={coverSrc(featured.coverImage, 600)}
                        loading="lazy"
                        decoding="async"
                        alt={featured.coverImageAlt || featured.title}
                        width={600}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <span className="absolute top-3 left-3 text-[11px] font-bold uppercase px-2.5 py-1 rounded bg-white/95 text-blue-700 shadow-xs">
                        {featured.category}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition line-clamp-2 leading-snug mb-2">
                        <Link href={`/${featured.slug}/`}>{featured.title}</Link>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4 flex-1">
                        {featured.excerpt}
                      </p>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span>{featured.author.name}</span>
                        <span>{featured.date}</span>
                      </div>
                    </div>
                  </article>
                )}
                <div className="md:col-span-6 flex flex-col gap-4 justify-between">
                  {secondary.map((post) => (
                    <article
                      key={post.slug}
                      className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition flex flex-col justify-between flex-1 group"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                          <span className="font-bold uppercase text-blue-600 text-[11px]">{post.category}</span>
                          <span>{post.date}</span>
                        </div>
                        <h4 className="font-bold text-base text-slate-900 group-hover:text-blue-600 transition leading-snug mb-2">
                          <Link href={`/${post.slug}/`}>{post.title}</Link>
                        </h4>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 mt-2">
                        <span>{post.author.name}</span>
                        <Link href={`/${post.slug}/`} className="text-blue-600 font-bold hover:underline">
                          Read &rarr;
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            );
          })()}
        </div>
      </section>

      {/* 3. SOFTWARE ARCHITECTURE & CLOUD */}
      <section>
        <div className="section-line flex items-center justify-between">
          <span className="section-tag-box">Software Engineering &amp; Distributed Systems</span>
          <Link href="/category/software-engineering/" className="text-xs font-bold text-blue-600 hover:underline">
            More software articles &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {(() => {
            const list = webPosts.length > 0 ? webPosts : generalPosts.slice(3, 6);
            const featured = list[0];
            const secondary = list.slice(1);
            return (
              <>
                {featured && (
                  <article className="md:col-span-6 bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-500 hover:shadow-lg transition flex flex-col group">
                    <div className="h-52 relative overflow-hidden bg-slate-100">
                      <img
                        src={coverSrc(featured.coverImage, 600)}
                        loading="lazy"
                        decoding="async"
                        alt={featured.coverImageAlt || featured.title}
                        width={600}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <span className="absolute top-3 left-3 text-[11px] font-bold uppercase px-2.5 py-1 rounded bg-white/95 text-blue-700 shadow-xs">
                        {featured.category}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition line-clamp-2 leading-snug mb-2">
                        <Link href={`/${featured.slug}/`}>{featured.title}</Link>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4 flex-1">
                        {featured.excerpt}
                      </p>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span>{featured.author.name}</span>
                        <span>{featured.date}</span>
                      </div>
                    </div>
                  </article>
                )}
                <div className="md:col-span-6 flex flex-col gap-4 justify-between">
                  {secondary.map((post) => (
                    <article
                      key={post.slug}
                      className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition flex flex-col justify-between flex-1 group"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                          <span className="font-bold uppercase text-blue-600 text-[11px]">{post.category}</span>
                          <span>{post.date}</span>
                        </div>
                        <h4 className="font-bold text-base text-slate-900 group-hover:text-blue-600 transition leading-snug mb-2">
                          <Link href={`/${post.slug}/`}>{post.title}</Link>
                        </h4>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 mt-2">
                        <span>{post.author.name}</span>
                        <Link href={`/${post.slug}/`} className="text-blue-600 font-bold hover:underline">
                          Read &rarr;
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            );
          })()}
        </div>
      </section>

      {/* 4. HARDWARE, CHIPS & QUANTUM */}
      <section>
        <div className="section-line flex items-center justify-between">
          <span className="section-tag-box">Hardware, Semiconductors &amp; Silicon</span>
          <Link href="/category/hardware-semiconductors/" className="text-xs font-bold text-blue-600 hover:underline">
            More hardware articles &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {(() => {
            const list = hardwarePosts.length > 0 ? hardwarePosts : generalPosts.slice(0, 3);
            const featured = list[0];
            const secondary = list.slice(1);
            return (
              <>
                {featured && (
                  <article className="md:col-span-6 bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-500 hover:shadow-lg transition flex flex-col group">
                    <div className="h-52 relative overflow-hidden bg-slate-100">
                      <img
                        src={coverSrc(featured.coverImage, 600)}
                        loading="lazy"
                        decoding="async"
                        alt={featured.coverImageAlt || featured.title}
                        width={600}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <span className="absolute top-3 left-3 text-[11px] font-bold uppercase px-2.5 py-1 rounded bg-white/95 text-blue-700 shadow-xs">
                        {featured.category}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition line-clamp-2 leading-snug mb-2">
                        <Link href={`/${featured.slug}/`}>{featured.title}</Link>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4 flex-1">
                        {featured.excerpt}
                      </p>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span>{featured.author.name}</span>
                        <span>{featured.date}</span>
                      </div>
                    </div>
                  </article>
                )}
                <div className="md:col-span-6 flex flex-col gap-4 justify-between">
                  {secondary.map((post) => (
                    <article
                      key={post.slug}
                      className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition flex flex-col justify-between flex-1 group"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                          <span className="font-bold uppercase text-blue-600 text-[11px]">{post.category}</span>
                          <span>{post.date}</span>
                        </div>
                        <h4 className="font-bold text-base text-slate-900 group-hover:text-blue-600 transition leading-snug mb-2">
                          <Link href={`/${post.slug}/`}>{post.title}</Link>
                        </h4>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 mt-2">
                        <span>{post.author.name}</span>
                        <Link href={`/${post.slug}/`} className="text-blue-600 font-bold hover:underline">
                          Read &rarr;
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            );
          })()}
        </div>
      </section>

    </div>
  );
}
