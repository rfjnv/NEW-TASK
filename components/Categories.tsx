const categories = [
  {
    title: "Ламинационные плёнки",
    description:
      "Матовые, глянцевые, soft-touch и специальные плёнки для офсетной и цифровой печати.",
    href: "/catalog/lamination-films"
  },
  {
    title: "Самоклеящиеся материалы",
    description:
      "Бумажные и плёночные материалы под разные типы нанесения и условия эксплуатации.",
    href: "/catalog/self-adhesive"
  },
  {
    title: "Краски и UV",
    description: "Расходные материалы для устойчивой цветопередачи и защиты печати.",
    href: "/catalog/inks-uv"
  }
];

export default function Categories() {
  return (
    <section className="section-padding bg-ink-50/70">
      <div className="container-base space-y-10">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-ink-900 md:text-4xl">Категории</h2>
          <p className="text-ink-600">
            Сосредоточены на ключевых группах материалов для типографий и производств.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((category) => (
            <div key={category.title} className="card flex h-full flex-col gap-4 p-6">
              <div className="flex-1 space-y-2">
                <h3 className="text-lg font-semibold text-ink-900">{category.title}</h3>
                <p className="text-sm text-ink-600">{category.description}</p>
              </div>
              <a href={category.href} className="text-sm font-semibold text-ink-800">
                Перейти →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
