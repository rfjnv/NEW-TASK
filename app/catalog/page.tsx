import CatalogClient from "@/components/CatalogClient";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function CatalogPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="section-padding">
        <div className="container-base space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold text-ink-900 md:text-4xl">
              Каталог материалов
            </h1>
            <p className="text-ink-600">
              Фильтруйте по ключевым параметрам и отправляйте запрос на подбор.
            </p>
          </div>
          <CatalogClient />
        </div>
      </main>
      <Footer />
    </div>
  );
}
