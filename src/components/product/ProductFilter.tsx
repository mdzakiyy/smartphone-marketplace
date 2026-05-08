"use client";

import { useState } from "react";
import { FiFilter, FiX } from "react-icons/fi";

interface FilterProps {
  onFilter: (filters: {
    brand: string;
    minPrice: string;
    maxPrice: string;
    sort: string;
  }) => void;
  currentFilters: {
    brand: string;
    minPrice: string;
    maxPrice: string;
    sort: string;
  };
}

const BRANDS = [
  "Samsung",
  "Apple",
  "Xiaomi",
  "OPPO",
  "Vivo",
  "Realme",
  "Huawei",
  "OnePlus",
];

export default function ProductFilter({ onFilter, currentFilters }: FilterProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState(currentFilters);

  const handleChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters = { brand: "", minPrice: "", maxPrice: "", sort: "newest" };
    setFilters(defaultFilters);
    onFilter(defaultFilters);
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blue-600 md:hidden"
        >
          <FiFilter />
          Filter
        </button>

        <div className="hidden md:flex items-center gap-4 flex-wrap">
          <select
            value={filters.brand}
            onChange={(e) => handleChange("brand", e.target.value)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Semua Brand</option>
            {BRANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Harga min"
            value={filters.minPrice}
            onChange={(e) => handleChange("minPrice", e.target.value)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-2 w-32 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <input
            type="number"
            placeholder="Harga max"
            value={filters.maxPrice}
            onChange={(e) => handleChange("maxPrice", e.target.value)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-2 w-32 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <select
            value={filters.sort}
            onChange={(e) => handleChange("sort", e.target.value)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="newest">Terbaru</option>
            <option value="price_asc">Harga Terendah</option>
            <option value="price_desc">Harga Tertinggi</option>
            <option value="name">Nama A-Z</option>
          </select>

          <button
            onClick={resetFilters}
            className="text-sm text-gray-500 hover:text-red-500 flex items-center gap-1"
          >
            <FiX size={14} /> Reset
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="md:hidden bg-gray-50 rounded-lg p-4 space-y-3">
          <select
            value={filters.brand}
            onChange={(e) => handleChange("brand", e.target.value)}
            className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="">Semua Brand</option>
            {BRANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Harga min"
              value={filters.minPrice}
              onChange={(e) => handleChange("minPrice", e.target.value)}
              className="flex-1 text-sm border border-gray-300 rounded-lg px-3 py-2"
            />
            <input
              type="number"
              placeholder="Harga max"
              value={filters.maxPrice}
              onChange={(e) => handleChange("maxPrice", e.target.value)}
              className="flex-1 text-sm border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>

          <select
            value={filters.sort}
            onChange={(e) => handleChange("sort", e.target.value)}
            className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="newest">Terbaru</option>
            <option value="price_asc">Harga Terendah</option>
            <option value="price_desc">Harga Tertinggi</option>
            <option value="name">Nama A-Z</option>
          </select>

          <button
            onClick={resetFilters}
            className="w-full text-sm text-red-500 hover:text-red-600 py-2"
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  );
}
