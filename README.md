# Polygraph Business — корпоративный сайт

## Запуск

```bash
npm install
npm run dev
```

Сайт будет доступен на `http://localhost:3000`.

## Структура

```
app/
  page.tsx                 # Главная
  catalog/
    page.tsx               # Каталог
    [category]/page.tsx    # Категории каталога
components/
  Header.tsx
  Hero.tsx
  Categories.tsx
  Advantages.tsx
  CatalogPreview.tsx
  CTA.tsx
  Footer.tsx
  CatalogClient.tsx        # Фильтрация каталога на клиенте
data/
  catalog.json             # Mock-данные каталога
styles/
  globals.css
```

## Особенности
- Каталог работает на mock JSON-данных с фильтрацией на клиенте.
- Роутинг по категориям готов для масштабирования.
- UI ориентирован на mobile-first и индустриальный минимализм.
