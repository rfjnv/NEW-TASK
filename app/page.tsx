import Advantages from "@/components/Advantages";
import CTA from "@/components/CTA";
import CatalogPreview from "@/components/CatalogPreview";
import Categories from "@/components/Categories";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Categories />
        <Advantages />
        <CatalogPreview />
        <CTA />
        <section id="contacts" className="section-padding bg-ink-50/70">
          <div className="container-base grid gap-10 md:grid-cols-[1fr_1.1fr]">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-ink-900 md:text-4xl">
                Связаться с нами
              </h2>
              <p className="text-ink-600">
                Ответим быстро, поможем с выбором и характеристиками материалов.
              </p>
              <div className="space-y-2 text-sm text-ink-700">
                <p>
                  <span className="font-semibold text-ink-900">Телефон:</span> +998 (90)
                  000-00-00
                </p>
                <p>
                  <span className="font-semibold text-ink-900">Telegram:</span> @polygraph
                </p>
                <p>
                  <span className="font-semibold text-ink-900">WhatsApp:</span> +998 (90)
                  000-00-00
                </p>
              </div>
            </div>
            <form className="card space-y-4 p-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-ink-500">Имя</label>
                <input
                  type="text"
                  placeholder="Как к вам обращаться"
                  className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-ink-500">
                  Контакт (телефон или мессенджер)
                </label>
                <input
                  type="text"
                  placeholder="Номер или ник"
                  className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm"
                />
              </div>
              <button type="submit" className="button-primary w-full">
                Отправить запрос
              </button>
              <p className="text-xs text-ink-500">
                Нажимая кнопку, вы соглашаетесь на обработку контактных данных.
              </p>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
