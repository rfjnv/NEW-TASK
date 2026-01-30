export default function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-white">
      <div className="container-base flex flex-col gap-4 py-10 text-sm text-ink-600 md:flex-row md:items-center md:justify-between">
        <p>Polygraph Business — расходные материалы для полиграфии.</p>
        <div className="flex gap-4">
          <a href="/" className="hover:text-ink-900">
            Главная
          </a>
          <a href="/catalog" className="hover:text-ink-900">
            Каталог
          </a>
          <a href="#contacts" className="hover:text-ink-900">
            Контакты
          </a>
        </div>
      </div>
    </footer>
  );
}
