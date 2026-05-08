"use client";

import { useEffect, useState, use } from "react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useCartStore } from "@/context/CartStore";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import toast from "react-hot-toast";
import Link from "next/link";
import { FiShoppingCart, FiArrowLeft } from "react-icons/fi";

interface Product {
  _id: string;
  name: string;
  price: number;
  specs: string;
  description: string;
  image: string;
  stock: number;
  brand: string;
  category: string;
  createdAt: string;
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: session } = useSession();
  const addToCart = useCartStore((s) => s.addToCart);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = async () => {
    if (!session) {
      toast.error("Silakan login terlebih dahulu");
      return;
    }
    if (!product) return;
    await addToCart(product._id, quantity);
    toast.success("Ditambahkan ke keranjang");
  };

  if (loading) return <LoadingSpinner size="lg" />;

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Produk tidak ditemukan
        </h1>
        <Link href="/products" className="text-blue-600 mt-4 inline-block">
          Kembali ke produk
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6"
      >
        <FiArrowLeft /> Kembali
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <div className="relative aspect-square">
            <Image
              src={product.image || "/placeholder-phone.png"}
              alt={product.name}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        <div>
          <span className="text-sm text-blue-600 font-medium uppercase tracking-wide">
            {product.brand}
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
            {product.name}
          </h1>

          <p className="text-3xl font-bold text-blue-600 mt-4">
            {formatPrice(product.price)}
          </p>

          <div className="mt-4">
            <span
              className={`text-sm px-3 py-1 rounded-full ${
                product.stock > 0
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {product.stock > 0 ? `Stok: ${product.stock}` : "Stok Habis"}
            </span>
          </div>

          <div className="mt-6">
            <h3 className="font-semibold text-gray-900 mb-2">Spesifikasi</h3>
            <p className="text-gray-600 text-sm whitespace-pre-line">
              {product.specs}
            </p>
          </div>

          <div className="mt-6">
            <h3 className="font-semibold text-gray-900 mb-2">Deskripsi</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {product.description}
            </p>
          </div>

          {product.stock > 0 && (
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-50"
                >
                  -
                </button>
                <span className="px-4 py-2 font-medium">{quantity}</span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  className="px-3 py-2 text-gray-600 hover:bg-gray-50"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 flex items-center justify-center gap-2"
              >
                <FiShoppingCart /> Tambah ke Keranjang
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
