"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/product/ProductCard";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Link from "next/link";
import { FiArrowRight, FiShield, FiTruck, FiRefreshCw } from "react-icons/fi";

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
  brand: string;
  specs: string;
  stock: number;
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products?limit=8&sort=newest");
        const data = await res.json();
        setProducts(data.products || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Temukan Smartphone
              <br />
              <span className="text-blue-200">Impian Anda</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Marketplace smartphone terpercaya dengan harga terbaik, garansi
              resmi, dan pengiriman cepat ke seluruh Indonesia.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/products"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                Lihat Produk <FiArrowRight />
              </Link>
              <Link
                href="/register"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Daftar Sekarang
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <FiShield className="text-blue-600 text-xl" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Garansi Resmi</h3>
                <p className="text-sm text-gray-500">
                  Semua produk bergaransi resmi
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4">
              <div className="bg-green-100 p-3 rounded-full">
                <FiTruck className="text-green-600 text-xl" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Gratis Ongkir</h3>
                <p className="text-sm text-gray-500">
                  Untuk pembelian di atas Rp 1 juta
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4">
              <div className="bg-purple-100 p-3 rounded-full">
                <FiRefreshCw className="text-purple-600 text-xl" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Return 7 Hari</h3>
                <p className="text-sm text-gray-500">
                  Garansi uang kembali 7 hari
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Produk Terbaru
              </h2>
              <p className="text-gray-500 mt-1">
                Smartphone terbaru dengan spesifikasi terbaik
              </p>
            </div>
            <Link
              href="/products"
              className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
            >
              Lihat Semua <FiArrowRight />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner size="lg" />
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-gray-500">
              <p className="text-lg">Belum ada produk tersedia</p>
              <p className="text-sm mt-2">Produk akan segera ditambahkan</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Siap Menemukan HP Baru?
          </h2>
          <p className="text-gray-400 mb-8">
            Daftar sekarang dan dapatkan penawaran eksklusif untuk member baru.
          </p>
          <Link
            href="/register"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-block"
          >
            Mulai Belanja
          </Link>
        </div>
      </section>
    </div>
  );
}
