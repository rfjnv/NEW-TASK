import CatalogClient from "@/components/CatalogClient";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Link from "next/link";

const categoryMap: Record<string, string> = {
  "lamination-films": "Ламинационные плёнки",
  "self-adhesive": "Самоклеящиеся материалы",
  "inks-uv": "Краски и UV"
};

export default function CategoryPage({
  params
}: {
  params: { category: string };
}) {
  const title = categoryMap[params.category] ?? "Каталог";

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="section-padding">
        <div className="container-base space-y-6">
          <div className="space-y-2">
            <Link href="/catalog" className="text-xs font-semibold uppercase text-ink-500">
              ← Назад в каталог
            </Link>
            <h1 className="text-3xl font-semibold text-ink-900 md:text-4xl">{title}</h1>
            <p className="text-ink-600">
              Подбор материалов по параметрам. Цена и наличие — по запросу.
            </p>
          </div>
          <CatalogClient category={params.category} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
