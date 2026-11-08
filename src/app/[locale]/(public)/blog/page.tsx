import { getTranslations } from "next-intl/server";
import BlogCard from "./components/BlogCard";
import { getAllBlogs } from "./data/blogs";
import type { BlogPost } from "./data/blog";
import { SparkleIcon } from "lucide-react";

type Props = {
  params: Promise<{ locale: string }>;
};

function formatDate(dateString: string, locale: string) {
  return new Date(dateString).toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Blog" });

  const allPosts = getAllBlogs();
  const posts: BlogPost[] = allPosts.filter(
    (post) => post.status === "published",
  );

  return (
    <section className="py-8 md:py-12 bg-surface-light min-h-screen font-sans">
      <div className="container mx-auto px-4 max-w-7xl">
        <header className="text-center mb-12 md:mb-16 max-w-2xl mx-auto">
          <div className="flex max-w-2xl flex-row items-center justify-center gap-2">
            <SparkleIcon className="w-3.5 h-3.5 text-forest-600 fill-forest-600 shrink-0" />
            <h1 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-forest-600">
              {t("title")}
            </h1>
            <SparkleIcon className="w-3.5 h-3.5 text-forest-600 fill-forest-600 shrink-0" />
          </div>

          <p className="mt-4 text-primary-500 font-sans font-semibold text-base md:text-lg">
            {t("subtitle")}
          </p>
        </header>

        {posts.length === 0 ? (
          <div className="text-center py-16 bg-surface-light rounded-2xl border border-border shadow-xs">
            <p className="text-primary font-sans">{t("empty")}</p>
          </div>
        ) : (
          /* Se establecen 2 columnas en móviles (grid-cols-2) con espaciado ajustado */
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 justify-items-center items-start">
            {posts.map((post, index) => {
              const rawCategory = Array.isArray(post.category)
                ? post.category[0]
                : post.category || "General";

              const categoryLabel = t.has(`categories.${rawCategory}`)
                ? t(`categories.${rawCategory}`)
                : rawCategory;

              const formattedPost = {
                id: post.id,
                slug: post.slug,
                title: post.title,
                excerpt: post.excerpt || "",
                coverImage: post.coverImage,
                category: categoryLabel,
                publishedAt: formatDate(post.publishedAt, locale),
              };

              return (
                <div key={post.id} className="w-full max-w-72">
                  <BlogCard
                    post={formattedPost}
                    index={index}
                    locale={locale}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
