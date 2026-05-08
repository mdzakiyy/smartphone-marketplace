"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import ProductFilter from "@/components/product/ProductFilter";
import Pagination from "@/components/ui/Pagination";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
  brand: string;
  specs: string;
  stock: number;
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    brand: "",
    minPrice: "",
    maxPrice: "",
    sort: "newest",
  });

  const prevDepsRef = useRef({ filters, searchQuery });
  useEffect(() => {
    const depsChanged =
      prevDepsRef.current.filters !== filters ||
      prevDepsRef.current.searchQuery !== searchQuery;
    prevDepsRef.current = { filters, searchQuery };
    const targetPage = depsChanged ? 1 : page;
    if (depsChanged && page !== 1) {
      setPage(1);
    }
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: targetPage.toString(),
          limit: "12",
          sort: filters.sort,
        });
        if (searchQuery) params.set("search", searchQuery);
        if (filters.brand) params.set("brand", filters.brand);
        if (filters.minPrice) params.set("minPrice", filters.minPrice);
        if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);

        const res = await fetch(`/api/products?${params}`);
        const data = await res.json();
        if (!cancelled) {
          setProducts(data.products || []);
          setTotalPages(data.pagination?.pages || 1);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [filters, searchQuery, page]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          {searchQuery ? `Hasil pencarian: "${searchQuery}"` : "Semua Produk"}
        </h1>
        <p className="text-gray-500 mt-1">
          Temukan smartphone terbaik untuk Anda
        </p>
      </div>

      <ProductFilter
        onFilter={(f) => {
          setFilters(f);
          setPage(1);
        }}
        currentFilters={filters}
      />

      {loading ? (
        <LoadingSpinner size="lg" />
      ) : products.length > 0 ? (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          <Pagination
            page={page}
            pages={totalPages}
            onPageChange={setPage}
          />
        </>
      ) : (
        <div className="text-center py-16 text-gray-500">
          <p className="text-lg">Tidak ada produk ditemukan</p>
          <p className="text-sm mt-2">Coba ubah filter pencarian Anda</p>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<LoadingSpinner size="lg" />}>
      <ProductsContent />
    </Suspense>
  );
}
