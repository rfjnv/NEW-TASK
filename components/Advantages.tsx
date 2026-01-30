const advantages = [
  "Фокус на B2B-типографии и производство",
  "Широкий ассортимент под реальные задачи",
  "Экспертиза в расходных материалах",
  "Личное участие руководства в переговорах"
];

export default function Advantages() {
  return (
    <section className="section-padding">
      <div className="container-base space-y-10">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-ink-900 md:text-4xl">
            Почему с нами удобно работать
          </h2>
          <p className="text-ink-600">
            Говорим на языке производства, быстро подбираем материалы и отвечаем за результат.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {advantages.map((item) => (
            <div key={item} className="card flex items-center gap-4 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-100 text-ink-800">
                ✓
              </span>
              <p className="text-sm font-medium text-ink-700">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
