// app/[locale]/page.tsx
import { getTranslations } from "next-intl/server";
import ProductCarousel from "./products/components/ProductCarousel";
import { getProducts } from "./products/data/products";
import { SupportedLocale } from "./products/data/product";
import Hero from "./home/Hero";
import { EventCarousel } from "./events/components/EventCarousel";
import BlogCarousel from "./blog/components/BlogCarousel";
import { MOCK_EVENTS } from "./events/data/events.mock";
import { getAllBlogs } from "./blog/data/blogs";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const currentLocale = locale as SupportedLocale;

  const [t, products] = await Promise.all([
    getTranslations({ locale: currentLocale, namespace: "Home" }),
    getProducts(currentLocale),
  ]);

  // Filtramos los productos para mantener solo los que tienen isWitcherios en true
  const witcheriosProducts = products.filter(
    (product) => product.isWitcherios === true,
  );

  const allBlogs = getAllBlogs();
  const recentPosts = allBlogs
    .filter((post) => post.cover === true)
    .map((post) => ({
      ...post,
      excerpt: post.excerpt || "",
      category: post.category || "General",
    }));

  return (
    <div className="w-full bg-surface-light">
      <Hero
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
        bookButtonText={t("hero.book")}
        shopButtonText={t("hero.shop")}
        ritualButtonText={t("hero.ritual")}
        description={t("hero.description")}
        leftPngSrc="/hero1.png"
        rightPngSrc="/LUNA.png"
      />

      {/* Sección Blog */}
      <section className="w-full bg-surface-light py-6">
        <div className="container mx-auto max-w-350">
          <BlogCarousel
            title={t("blogTitle")}
            posts={recentPosts}
            locale={locale}
          />
        </div>
      </section>

      {/* Sección Eventos y Productos con estética limpia unificada */}
      <section className="w-full bg-surface-light py-6 space-y-8">
        <div className="container mx-auto max-w-350 space-y-8">
          {/* Se pasa la lista filtrada de productos */}

          <ProductCarousel
            title={t("recommendedTitle")}
            products={witcheriosProducts}
          />

          <EventCarousel
            title={t("eventsTitle")}
            subtitle={t("eventsSubtitle")}
            events={MOCK_EVENTS}
          />
        </div>
      </section>
    </div>
  );
}
