import { notFound } from "next/navigation";
import Link from "next/link";
import { coverSrc } from "@/lib/img";
import { getAllPosts, getPostsByCategory } from "@/lib/posts";

import { categories as configuredCategories } from "@/lib/categories";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return configuredCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const cleanSlug = slug.toLowerCase();
  const matched = configuredCategories.find((c) => c.slug === cleanSlug);

  const titleName = matched ? matched.name : slug.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
  
  const description = matched
    ? matched.description
    : `Com Pors articles about ${titleName}.`;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.compors.com";
  const catUrl = `${siteUrl}/category/${slug}/`;

  return {
    title: {
      absolute: `${titleName} | Com Pors`,
    },
    description,
    alternates: {
      canonical: catUrl,
    },
    openGraph: {
      title: `${titleName} | Com Pors`,
      description,
      url: catUrl,
      type: "website",
      images: [
        {
          url: `${siteUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: `${titleName} - Com Pors`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${titleName} | Com Pors`,
      description,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const allPosts = getAllPosts();
  
  const posts = allPosts.filter(
    (p) => p.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") === slug
  );

  const matched = configuredCategories.find((c) => c.slug === slug.toLowerCase());
  if (!matched) notFound();
  const categoryTitle = matched ? matched.name : slug.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
  const categoryDesc = matched
    ? matched.description
    : `Com Pors articles about ${categoryTitle}.`;

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2 mb-2">
          {matched?.emoji && <span className="text-xl">{matched.emoji}</span>}
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">{categoryTitle}</h1>
        </div>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">{categoryDesc}</p>
      </div>

      {posts.length === 0 ? (
        <div className="p-8 sm:p-10 text-center bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            There are no articles in this section yet.
          </p>
          <div className="pt-2">
            <Link href="/blog/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-bold text-xs shadow-xs hover:bg-blue-700 transition">
              See all articles &rarr;
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div>
            <div className="section-line flex items-center justify-between mb-6">
              <h2 className="section-tag-box">Latest in {categoryTitle}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.slice(0, 3).map((post) => (
                <article
                  key={post.slug}
                  className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-blue-500 hover:shadow-lg transition flex flex-col group"
                >
                  <div className="h-48 relative overflow-hidden bg-slate-100">
                    <img
                      src={coverSrc(post.coverImage, 600)}
                      loading="lazy"
                      decoding="async"
                      alt={post.coverImageAlt || post.title}
                      width={400}
                      height={200}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <span className="text-[11px] font-bold uppercase text-blue-600 mb-2">
                      {post.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition line-clamp-2 leading-snug mb-2">
                      <Link href={`/${post.slug}/`}>{post.title}</Link>
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
                      <span className="font-semibold text-slate-800">{post.author.name}</span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {posts.length > 3 && (
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  More in {categoryTitle}
                </h3>
                <span className="text-xs font-semibold text-slate-500">
                  {posts.length - 3} more
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {posts.slice(3).map((post) => (
                  <article
                    key={post.slug}
                    className="p-5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-sm transition flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                        <span className="font-bold uppercase text-blue-600 text-[11px]">{post.category}</span>
                        <span>{post.date} &bull; {post.readTime}</span>
                      </div>
                      <h4 className="font-bold text-base text-slate-900 group-hover:text-blue-600 transition leading-snug mb-2">
                        <Link href={`/${post.slug}/`}>{post.title}</Link>
                      </h4>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-600 font-medium">{post.author.name}</span>
                      <Link href={`/${post.slug}/`} className="text-blue-600 font-bold group-hover:translate-x-0.5 transition-transform">
                        Read &rarr;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
