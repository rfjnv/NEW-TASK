export default function Hero() {
  return (
    <section className="section-padding">
      <div className="container-base grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-500">
            B2B поставки для полиграфии
          </p>
          <h1 className="text-3xl font-semibold text-ink-900 md:text-5xl">
            Расходные материалы для полиграфии в Узбекистане
          </h1>
          <p className="text-base text-ink-700 md:text-lg">
            Ламинационные плёнки, самоклеящиеся материалы и UV-составы для типографий и
            производств. Подбираем решения под технологию и тираж.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#contacts" className="button-primary">
              Запросить консультацию
            </a>
            <a href="/catalog" className="button-secondary">
              Посмотреть каталог
            </a>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-ink-600">
            <div>
              <p className="font-semibold text-ink-900">Фокус</p>
              <p>Типографии и производственные линии</p>
            </div>
            <div>
              <p className="font-semibold text-ink-900">Формат</p>
              <p>Подбор материалов под задачу</p>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-ink-100 bg-ink-50 p-8">
          <div className="space-y-4">
            <p className="text-sm font-semibold text-ink-700">Ключевые направления</p>
            <ul className="space-y-3 text-sm text-ink-600">
              <li className="rounded-2xl border border-ink-100 bg-white px-4 py-3">
                Ламинационные плёнки: матовые, глянцевые, soft-touch
              </li>
              <li className="rounded-2xl border border-ink-100 bg-white px-4 py-3">
                Самоклеящиеся материалы под разные типы нанесения
              </li>
              <li className="rounded-2xl border border-ink-100 bg-white px-4 py-3">
                Краски и UV-составы для стабильной печати
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
