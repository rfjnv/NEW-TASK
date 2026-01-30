"use client";

import { useMemo, useState } from "react";
import catalogData from "@/data/catalog.json";

export type CatalogItem = {
  id: string;
  category: string;
  name: string;
  typePrint: string;
  thickness: number;
  width: number;
  length: number;
  coating: string;
};

const catalogItems = catalogData as CatalogItem[];

type Filters = {
  typePrint: string;
  thickness: string;
  width: string;
  length: string;
  coating: string;
};

const defaultFilters: Filters = {
  typePrint: "",
  thickness: "",
  width: "",
  length: "",
  coating: ""
};

const formatValue = (value: number, suffix: string) =>
  value > 0 ? `${value} ${suffix}` : "—";

const filterOptions = {
  typePrint: Array.from(new Set(catalogItems.map((item) => item.typePrint))).filter(Boolean),
  thickness: Array.from(new Set(catalogItems.map((item) => item.thickness)))
    .filter((value) => value > 0)
    .sort((a, b) => a - b),
  width: Array.from(new Set(catalogItems.map((item) => item.width)))
    .filter((value) => value > 0)
    .sort((a, b) => a - b),
  length: Array.from(new Set(catalogItems.map((item) => item.length)))
    .filter((value) => value > 0)
    .sort((a, b) => a - b),
  coating: Array.from(new Set(catalogItems.map((item) => item.coating))).filter(Boolean)
};

export default function CatalogClient({ category }: { category?: string }) {
  const [filters, setFilters] = useState<Filters>(defaultFilters);

  const filteredItems = useMemo(() => {
    return catalogItems.filter((item) => {
      if (category && item.category !== category) {
        return false;
      }
      if (filters.typePrint && item.typePrint !== filters.typePrint) {
        return false;
      }
      if (filters.thickness && item.thickness !== Number(filters.thickness)) {
        return false;
      }
      if (filters.width && item.width !== Number(filters.width)) {
        return false;
      }
      if (filters.length && item.length !== Number(filters.length)) {
        return false;
      }
      if (filters.coating && item.coating !== filters.coating) {
        return false;
      }
      return true;
    });
  }, [category, filters]);

  return (
    <div className="space-y-10">
      <div className="card grid gap-4 p-6 md:grid-cols-5">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase text-ink-500">Тип печати</label>
          <select
            className="w-full rounded-xl border border-ink-200 px-3 py-2 text-sm"
            value={filters.typePrint}
            onChange={(event) => setFilters({ ...filters, typePrint: event.target.value })}
          >
            <option value="">Все</option>
            {filterOptions.typePrint.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase text-ink-500">Толщина</label>
          <select
            className="w-full rounded-xl border border-ink-200 px-3 py-2 text-sm"
            value={filters.thickness}
            onChange={(event) => setFilters({ ...filters, thickness: event.target.value })}
          >
            <option value="">Все</option>
            {filterOptions.thickness.map((option) => (
              <option key={option} value={option}>
                {option} мкм
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase text-ink-500">Ширина</label>
          <select
            className="w-full rounded-xl border border-ink-200 px-3 py-2 text-sm"
            value={filters.width}
            onChange={(event) => setFilters({ ...filters, width: event.target.value })}
          >
            <option value="">Все</option>
            {filterOptions.width.map((option) => (
              <option key={option} value={option}>
                {option} мм
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase text-ink-500">Длина</label>
          <select
            className="w-full rounded-xl border border-ink-200 px-3 py-2 text-sm"
            value={filters.length}
            onChange={(event) => setFilters({ ...filters, length: event.target.value })}
          >
            <option value="">Все</option>
            {filterOptions.length.map((option) => (
              <option key={option} value={option}>
                {option} м
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase text-ink-500">Покрытие</label>
          <select
            className="w-full rounded-xl border border-ink-200 px-3 py-2 text-sm"
            value={filters.coating}
            onChange={(event) => setFilters({ ...filters, coating: event.target.value })}
          >
            <option value="">Все</option>
            {filterOptions.coating.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="rounded-xl border border-ink-200 px-3 py-2 text-sm font-semibold text-ink-700 md:col-span-5 md:justify-self-start"
          onClick={() => setFilters(defaultFilters)}
        >
          Сбросить фильтры
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {filteredItems.map((item) => (
          <div key={item.id} className="card flex h-full flex-col gap-4 p-6">
            <div className="flex h-32 items-center justify-center rounded-2xl bg-ink-50 text-xs text-ink-400">
              Фото продукта
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-ink-900">{item.name}</h3>
              <ul className="space-y-1 text-xs text-ink-600">
                <li>Тип печати: {item.typePrint}</li>
                <li>Толщина: {formatValue(item.thickness, "мкм")}</li>
                <li>Ширина: {formatValue(item.width, "мм")}</li>
                <li>Длина: {formatValue(item.length, "м")}</li>
                <li>Покрытие: {item.coating}</li>
              </ul>
              <p className="text-xs font-semibold uppercase text-ink-400">Цена: по запросу</p>
            </div>
            <a href="#contacts" className="button-secondary mt-auto">
              Запросить
            </a>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <p className="text-sm text-ink-600">
          По выбранным фильтрам нет результатов. Сбросьте фильтры или измените параметры.
        </p>
      )}
    </div>
  );
}
