export default function CTA() {
  return (
    <section className="section-padding">
      <div className="container-base">
        <div className="rounded-3xl border border-ink-100 bg-ink-50 p-8 md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-ink-900 md:text-3xl">
                Нужно подобрать материал под задачу?
              </h2>
              <p className="text-ink-600">
                Опишите задачу — мы предложим оптимальный вариант и параметры.
              </p>
            </div>
            <a href="#contacts" className="button-primary">
              Запросить консультацию
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
