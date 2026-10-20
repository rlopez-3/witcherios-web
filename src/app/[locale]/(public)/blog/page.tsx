import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Card, CardHeader, CardTitle, CardContent } from "./components/Card";
import type { Blog } from "./data/blog";
import { mockBlogs } from "./data/blog.mock";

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

function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.replace(/<[^>]*>/g, "").split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Blog" });

  const posts: Blog[] = mockBlogs.filter((post) => post.status === "published");

  return (
    <section className="py-8 md:py-12 bg-background min-h-screen">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Encabezado Principal */}
        <header className="text-center mb-12 md:mb-16 max-w-2xl mx-auto">
          <h1 className="mt-2 font-heading font-bold text-4xl md:text-5xl text-foreground">
            {t("title")}
          </h1>
          <p className="mt-4 text-foreground-muted font-sans text-base md:text-lg">
            {t("subtitle")}
          </p>
        </header>

        {posts.length === 0 ? (
          <div className="text-center py-16 bg-surface rounded-2xl border border-border shadow-xs">
            <p className="text-foreground-muted font-sans">{t("empty")}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => {
              const categories = Array.isArray(post.category)
                ? post.category
                : [post.category];
              const readingTime = calculateReadingTime(post.content);

              return (
                <article key={post.id} className="h-full">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-xl"
                  >
                    <Card className="py-0 gap-0 overflow-hidden border border-border shadow-sm hover:shadow-md hover:border-primary-500 transition-all duration-300 bg-surface h-full flex flex-col group-hover:-translate-y-1">
                      {/* Portada de Imagen */}
                      <div className="relative h-52 w-full overflow-hidden bg-surface-dark">
                        {post.coverImage ? (
                          <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-foreground-muted font-brand">
                            {t("noImage")}
                          </div>
                        )}

                        {/* Badges de Categoría */}
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[85%] z-10">
                          {categories.map((cat, i) => (
                            <span
                              key={i}
                              className="bg-surface-dark/90 backdrop-blur-md text-gold border border-border/50 px-2.5 py-1 rounded-full shadow-xs text-[11px] font-semibold tracking-wider uppercase"
                            >
                              {t.has(`categories.${cat}`)
                                ? t(`categories.${cat}`)
                                : cat}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Encabezado y Meta Info */}
                      <CardHeader className="pt-5 px-6 pb-2">
                        <div className="flex items-center gap-2 text-xs text-foreground-muted mb-2 font-sans">
                          <time dateTime={post.createdAt}>
                            {formatDate(post.createdAt, locale)}
                          </time>
                          <span>•</span>
                          <span>
                            {t("readingTime", { minutes: readingTime })}
                          </span>
                        </div>
                        <CardTitle className="font-heading tracking-wider font-bold text-2xl text-foreground leading-snug line-clamp-2 group-hover:text-gold transition-colors">
                          {post.title}
                        </CardTitle>
                      </CardHeader>

                      {/* Contenido / Resumen */}
                      <CardContent className="grow flex flex-col justify-between px-6 pb-6 pt-2">
                        <p className="text-foreground-muted font-sans line-clamp-3 text-sm leading-relaxed mb-6">
                          {post.excerpt}
                        </p>

                        {/* Call To Action */}
                        <div className="mt-auto pt-4 border-t border-border-subtle text-primary-600 font-semibold text-sm flex items-center justify-between group-hover:text-gold transition-colors">
                          <span>{t("readFullArticle")}</span>
                          <span className="text-base transition-transform duration-300 group-hover:translate-x-1.5">
                            →
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
