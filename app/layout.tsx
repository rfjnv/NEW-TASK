import "../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Polygraph Business — расходные материалы для полиграфии",
  description:
    "Поставки ламинационных плёнок, самоклеящихся материалов и UV-составов для типографий и производств в Узбекистане."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
