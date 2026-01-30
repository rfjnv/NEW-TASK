const previewItems = [
  {
    title: "Матовые и глянцевые плёнки",
    meta: "офсет / цифровая · 25–30 мкм"
  },
  {
    title: "Самоклеящиеся материалы",
    meta: "бумажные и плёночные основы"
  },
  {
    title: "UV-составы и краски",
    meta: "для стабильной печати"
  }
];

export default function CatalogPreview() {
  return (
    <section className="section-padding bg-ink-900 text-white">
      <div className="container-base grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold md:text-4xl">Каталог материалов</h2>
          <p className="text-white/70">
            3 категории, фильтры по ключевым параметрам, запрос в один клик.
          </p>
          <a href="/catalog" className="button-secondary border-white/30 text-white">
            Перейти в каталог
          </a>
        </div>
        <div className="grid gap-4">
          {previewItems.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <p className="text-base font-semibold">{item.title}</p>
              <p className="text-sm text-white/70">{item.meta}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
