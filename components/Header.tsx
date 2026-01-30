import Link from "next/link";

const navItems = [
  { label: "Главная", href: "/" },
  { label: "Каталог", href: "/catalog" },
  { label: "Контакты", href: "#contacts" }
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="container-base flex items-center justify-between py-4">
        <Link href="/" className="text-lg font-semibold text-ink-900">
          Polygraph Business
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-ink-700 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ink-900">
              {item.label}
            </Link>
          ))}
        </nav>
        <a href="#contacts" className="button-primary">
          Связаться
        </a>
      </div>
    </header>
  );
}
